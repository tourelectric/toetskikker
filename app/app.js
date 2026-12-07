{
// geen inzoomen met twee vingers of dubbel tikken, nergens in de app (iPad en iPhone negeren de viewport-regel)
['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});
document.addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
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
const COLORS=['#17964A','#FF5A36','#FFC531','#2B7DE9','#9C5BD9','#E8559A'];
const TOETS=new Date(2027,0,26);

/* ---------- kikker ---------- */
function frog(c='#17964A',s=90,mood='blij',acc=''){return window.Kikker?Kikker.svg(c,s,mood,acc):''}
const fly=()=>`<svg class="flyic" viewBox="0 0 28 28" aria-hidden="true"><ellipse cx="8.6" cy="9" rx="7" ry="4.4" transform="rotate(-25 8.6 9)" fill="#E9F8FF" stroke="#0E2A33" stroke-width="1.5"/><ellipse cx="19.4" cy="9" rx="7" ry="4.4" transform="rotate(25 19.4 9)" fill="#E9F8FF" stroke="#0E2A33" stroke-width="1.5"/><ellipse cx="14" cy="17.5" rx="5" ry="7" fill="#12343F" stroke="#0E2A33" stroke-width="1.2"/><path d="M11.4 15.5h5.2M11.2 19h5.6" stroke="#2FC468" stroke-width="1.3" stroke-linecap="round"/><circle cx="14" cy="10.6" r="3.5" fill="#12343F" stroke="#0E2A33" stroke-width="1.2"/><circle cx="12.5" cy="10" r="1.25" fill="#FFC531"/><circle cx="15.5" cy="10" r="1.25" fill="#FFC531"/></svg>`;
const vl=n=>n===1?'vliegje':'vliegjes';
const star=(f=true)=>`<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2 6.1 20.4l1.3-6.5L2.5 9.3l6.6-.8z" fill="${f?'#FFC531':'none'}" stroke="${f?'#E0A300':'currentColor'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const ICON={
 uitleg:`<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#E1F1F4"/><path d="M24 13a8 8 0 0 0-5 14.2V31h10v-3.8A8 8 0 0 0 24 13zM20 35h8" stroke="#0B4A57" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 proef:`<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#FFF1D0"/><circle cx="24" cy="26" r="11" stroke="#D99A00" stroke-width="3.5" fill="none"/><path d="M24 20v6l4 3M21 12h6" stroke="#D99A00" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`,
 tafels:`<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#E3F4EA"/><path d="M16 16l16 16M32 16L16 32" stroke="#17964A" stroke-width="4" stroke-linecap="round"/></svg>`,
 brugklas:`<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#EDE4FA"/><path d="M10 22l14-7 14 7-14 7z" stroke="#7B4FC9" stroke-width="3.2" fill="none" stroke-linejoin="round"/><path d="M16 25v6c4 3 12 3 16 0v-6" stroke="#7B4FC9" stroke-width="3.2" fill="none"/></svg>`,
 zomer:`<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#FFE8C7"/><circle cx="24" cy="24" r="7" fill="#FFC531"/><path d="M24 9v4M24 35v4M9 24h4M35 24h4M13.4 13.4l2.8 2.8M31.8 31.8l2.8 2.8M13.4 34.6l2.8-2.8M31.8 16.2l2.8-2.8" stroke="#E0A300" stroke-width="3" stroke-linecap="round"/></svg>`,
 rekenen:`<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#E3F4EA"/><path d="M19 22h22M30 11v22M19 42l10 0M36 38l8 8M44 38l-8 8" stroke="#17964A" stroke-width="5" stroke-linecap="round"/></svg>`,
 taal:`<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#FFF1D0"/><path d="M16 42l9-24 9 24M19.5 34h11" stroke="#D99A00" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M38 30h7M38 38h7" stroke="#D99A00" stroke-width="5" stroke-linecap="round"/></svg>`,
 lezen:`<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#FFE2D9"/><path d="M30 18c-5-3-11-3-15-2v24c4-1 10-1 15 2 5-3 11-3 15-2V16c-4-1-10-1-15 2zM30 18v24" stroke="#FF5A36" stroke-width="4.5" stroke-linejoin="round" fill="none"/></svg>`};
const SUBNAME={rekenen:'Rekenen',taal:'Taal',lezen:'Lezen'};

/* ---------- geluid ---------- */
let AC;
let MASTER=null;function dst(c){if(!MASTER||MASTER.context!==c){MASTER=c.createGain();MASTER.connect(c.destination)}MASTER.gain.value=volF();return MASTER}
function volF(){return S.settings.vol==='zacht'?.4:1}
function volApply(){try{if(MASTER)MASTER.gain.value=volF()}catch(e){}if(audEl)audEl.volume=Math.min(1,.9*volF())}
function tone(f,d=.12,t=0,type='sine',v=.08){if(!S.settings.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+t+d);o.connect(g).connect(dst(AC));o.start(AC.currentTime+t);o.stop(AC.currentTime+t+d+.02)}catch(e){}}
function acx(){if(!S.settings.sound)return null;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
// zachte toon met korte aanzet, klinkt minder als een piep
function note(f,d,t=0,type='triangle',v=.07,f2){const c=acx();if(!c)return;const o=c.createOscillator(),g=c.createGain(),n=c.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(dst(c));o.start(n);o.stop(n+d+.03)}
function noise(d,t=0,v=.12,fq=900,q=.8,fq2){const c=acx();if(!c)return;const len=Math.floor(c.sampleRate*d),b=c.createBuffer(1,len,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<len;i++)x[i]=(Math.random()*2-1)*(1-i/len);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),n=c.currentTime+t;s.buffer=b;f.type='bandpass';f.frequency.setValueAtTime(fq,n);if(fq2)f.frequency.exponentialRampToValueAtTime(fq2,n+d);f.Q.value=q;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(f).connect(g).connect(dst(c));s.start(n)}
const pluck=(f,t=0,v=.06,d=.32)=>{note(f,d,t,'sine',v);note(f*4,d*.25,t,'sine',v*.35);note(f*2.01,d*.5,t,'triangle',v*.3)};
const bell=(f,t=0,v=.05,d=.5)=>{note(f,d,t,'sine',v);note(f*2.76,d*.5,t,'sine',v*.4);note(f*5.4,d*.25,t,'sine',v*.2)};
/* rustige muziek: zachte akkoorden en plukjes, standaard uit */
const MUSIC=(()=>{let tm=null,i=0;const CH=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]],BASS=[130.8,110,87.3,98];
  const stop=()=>{clearInterval(tm);tm=null};
  const step=()=>{if(document.hidden||!S.settings.sound||!S.settings.music){stop();return}const bar=Math.floor(i/8)%4,ch=CH[bar],k=i%8;if(k===0)note(BASS[bar],3,0,'sine',.035);if(k%2===0||Math.random()<.25)pluck(ch[(k>>1)%3]*(k>5?2:1),0,.026,.55);if(Math.random()<.12)bell(ch[Math.floor(Math.random()*3)]*2,.1,.018,.9);i++};
  const start=()=>{if(tm||!S.settings.music||!S.settings.sound)return;tm=setInterval(step,430)};
  return{sync(){S.settings.music&&S.settings.sound?start():stop()}}})();
document.addEventListener('pointerdown',()=>MUSIC.sync(),{once:true});document.addEventListener('visibilitychange',()=>MUSIC.sync());
const rpick=a=>a[Math.floor(Math.random()*a.length)];
const SFX={
  goed:()=>rpick([
    ()=>{pluck(523,0);pluck(659,.07);pluck(784,.14)},
    ()=>{bell(880,0);bell(1319,.09,.04)},
    ()=>{note(500,.12,0,'sine',.06,1100);pluck(1568,.1,.04);pluck(2093,.16,.03)},
    ()=>{pluck(659,0);pluck(988,.08);pluck(1319,.16,.05)}
  ])(),
  fout:()=>rpick([
    ()=>{note(330,.18,0,'triangle',.06,240);note(220,.26,.14,'triangle',.05,160)},
    ()=>{note(260,.3,0,'sine',.07,150);noise(.1,0,.03,300,1)},
    ()=>{note(300,.12,0,'triangle',.05,220);note(280,.12,.13,'triangle',.05,190);note(210,.22,.26,'triangle',.05,150)}
  ])(),
  tik:()=>{noise(.03,0,.05,2400,2)},
  plons:()=>{noise(.4,0,.16,1600,1.1,260);note(620,.16,.02,'sine',.05,150);for(let i=0;i<3;i++)note(700+Math.random()*500,.07,.12+i*.07,'sine',.025,1400)},
  kwaak:()=>{try{if(kwBuf){const c=acx(),s=c.createBufferSource(),g=c.createGain();s.buffer=kwBuf;s.playbackRate.value=.92+Math.random()*.18;g.gain.value=.7*volF();s.connect(g).connect(c.destination);s.start();return}}catch(e){}SFX.kwaakSyn()},
  kwaakSyn:()=>{const k=Math.random();if(k<.5){note(190,.09,0,'sawtooth',.035,140);note(150,.13,.1,'sawtooth',.035,105);noise(.08,0,.03,700,3)}else{note(140,.07,0,'square',.025,200);note(210,.08,.09,'sawtooth',.03,150);note(120,.16,.2,'sawtooth',.03,90);noise(.1,.18,.025,500,2)}},
  munt:()=>{note(1319,.07,0,'square',.025);note(1760,.16,.06,'square',.025)},
  level:()=>{[523,659,784,1047].forEach((f,i)=>pluck(f,i*.09,.06,.3));bell(1568,.4,.045,.7)},
  combo:n=>{const sc=[0,2,4,7,9,12,14,16];const b=523*Math.pow(2,(sc[Math.min(n,7)])/12);pluck(b,0,.06);pluck(b*1.5,.06,.05);if(n>=5)bell(b*2,.12,.03)},
  whoosh:()=>noise(.25,0,.06,400,.7,2200),
  pop:()=>{note(900,.06,0,'sine',.05,1400)},
  boing:()=>{note(260,.22,0,'sine',.07,720);note(520,.2,.02,'triangle',.02,1100)},
  landing:()=>{note(140,.12,0,'sine',.08,70);noise(.06,0,.04,500,1)},
  struikel:()=>{note(220,.3,0,'sawtooth',.04,90);noise(.14,0,.05,260,1);note(160,.2,.18,'triangle',.04,80)},
  zoem:()=>{const c=acx();if(!c)return;const o=c.createOscillator(),l=c.createOscillator(),lg=c.createGain(),g=c.createGain(),n=c.currentTime;o.type='sawtooth';o.frequency.value=170+Math.random()*60;l.frequency.value=26;lg.gain.value=.012;l.connect(lg).connect(g.gain);g.gain.setValueAtTime(.018,n);g.gain.exponentialRampToValueAtTime(.0001,n+.35);o.connect(g).connect(dst(c));o.start(n);l.start(n);o.stop(n+.36);l.stop(n+.36)},
  slurp:()=>{noise(.12,0,.07,800,2,3200);note(300,.08,.1,'sine',.06,900);pluck(1200,.16,.04,.2)},
  vonk:()=>{for(let i=0;i<4;i++)pluck(1400+Math.random()*1800,i*.045,.025,.18)},
  fanfare:r=>{if(!r){SFX.level();return}
    const up=(a,t0,g,v)=>a.forEach((f,i)=>pluck(f,t0+i*g,v,.4));
    if(r===1){up([523,659,784,1047,1319],0,.08,.06);bell(1568,.45,.05,.9);noise(.5,.05,.03,3000,1.5,6000)}
    else if(r===2){noise(.5,0,.07,300,.8,2400);up([392,494,587,784,988,1175,1568],.15,.075,.065);bell(1568,.8,.06,1.1);bell(2093,.95,.04,1.1);[523,659,784].forEach(f=>bell(f,.8,.04,1.3));for(let i=0;i<5;i++)pluck(1800+Math.random()*1800,1+i*.07,.03,.2)}
    else{note(98,.9,0,'sine',.09,196);noise(.9,0,.09,200,.8,3200);up([262,330,392,523,659,784,1047,1319,1568],.3,.09,.07);[523,659,784,1047].forEach(f=>bell(f,1.2,.05,1.8));bell(2093,1.3,.05,1.8);for(let i=0;i<8;i++)pluck(1500+Math.random()*2200,1.4+i*.08,.03,.22);note(130,.5,1.2,'sine',.08,65)}},
  klok:()=>{bell(660,0,.05,.6)},
  ho:()=>{note(392,.14,0,'triangle',.05);note(330,.2,.12,'triangle',.05)}
};
let combo=0,kwBuf=null,kwLoad=false,kwN=0;
// eigen kwaak (sfx/kwaak.mp3): bij elke 3e goede antwoord in één keer, zachter bij volume zacht
function kwaakSample(){const c=acx();if(!c)return;
  if(kwBuf){try{const s=c.createBufferSource(),g=c.createGain();s.buffer=kwBuf;g.gain.value=.7*volF();s.connect(g).connect(c.destination);s.start(c.currentTime+.18)}catch(e){}return}
  if(!kwLoad){kwLoad=true;fetch('../sfx/kwaak.mp3').then(r=>r.arrayBuffer()).then(b=>c.decodeAudioData(b)).then(d=>{kwBuf=d}).catch(()=>{kwLoad=false})}
  SFX.kwaakSyn()}
const sGood=()=>{combo++;combo>=3?SFX.combo(combo):SFX.goed()};
const sBad=()=>{combo=0;SFX.fout()};
const sTap=()=>SFX.tik();
// tik op de kikker: echte kwaak (sample), elke keer een iets andere toonhoogte; synth alleen als het sample nog niet geladen is
function loadKw(){const c=acx();if(!c||kwBuf||kwLoad)return;kwLoad=true;fetch('../sfx/kwaak.mp3').then(r=>r.arrayBuffer()).then(b=>c.decodeAudioData(b)).then(d=>{kwBuf=d}).catch(()=>{kwLoad=false})}
function kwaakTap(){const c=acx();if(!c)return;
  if(!kwBuf){loadKw();SFX.kwaakSyn();return}
  try{const s=c.createBufferSource(),g=c.createGain();s.buffer=kwBuf;s.playbackRate.value=.9+Math.random()*.24;g.gain.value=.85*volF();s.connect(g).connect(c.destination);s.start()}catch(e){SFX.kwaakSyn()}}
document.addEventListener('pointerdown',loadKw,{once:true});
if(window.Kikker)Kikker.onKwaak=()=>kwaakTap();
const fkAnim=(sel,ok,d=0)=>setTimeout(()=>{const f=document.querySelector(sel+' .fk');if(f&&window.Kikker)ok?Kikker.hop(f):Kikker.wobble(f)},d);
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* ---------- vragen ---------- */
function opts(ans,cands,fmt=x=>x){const out=[];const seen=new Set([fmt(ans)]);for(const c of shuf(cands)){const f=fmt(c);if(c>0&&!seen.has(f)&&out.length<3){seen.add(f);out.push(f)}}let k=1;while(out.length<3){const f=fmt(ans+k*(k%2?1:-1)*(Math.abs(ans)>20?5:1));if(!seen.has(f)&&ans+k>0){seen.add(f);out.push(f)}k++}return{a:fmt(ans),o:shuf([fmt(ans),...out])}}
const GEN={
 procenten(){if(LV>=3&&Math.random()<.5){if(Math.random()<.5){const base=pick([40,60,80,120,160,200,240]);const p=pick([10,20,25,30,40]);const kort=base*p/100,a=base-kort;const r=opts(a,[kort,base+kort,a+10,base-p],eur);return{mis:{[eur(kort)]:'Dat is de korting. Die moet je nog van de prijs afhalen.',[eur(base+kort)]:'Bij korting gaat het bedrag van de prijs af, niet erbij.'},q:`Een jas kost ${eur(base)}. Je krijgt ${p}% korting. Wat betaal je?`,a:r.a,o:r.o,u:`${p}% van ${eur(base)} is ${eur(kort)}. Dat gaat van de prijs af: ${eur(base)} - ${eur(kort)} = ${r.a}.`}}const t=pick([[12,48,25],[15,60,25],[9,36,25],[6,30,20],[8,40,20],[18,24,75],[30,40,75],[7,70,10],[12,20,60],[27,90,30]]);const r=opts(t[2],[t[0],100-t[2],t[2]*2,t[2]/2,t[1]-t[0]],x=>x+'%');return{q:`Van de ${t[1]} kinderen komen er ${t[0]} met de fiets. Hoeveel procent is dat?`,a:r.a,o:r.o,u:`Maak er een breuk van: ${t[0]}/${t[1]}. Vereenvoudig en reken om naar honderd. Dat is ${r.a}.`}}const base=pick([40,60,80,120,160,200,240,300,360,400,480]);const p=pick(LV<=1?[10,50,25]:LV==2?[10,20,25,50,75]:[5,15,30,35,40,60,75]);const a=base*p/100;const it=pick([['Een fiets kost',' Je krijgt '+p+'% korting. Hoeveel euro korting is dat?'],['Een spel kost',' Het wordt '+p+'% duurder. Hoeveel euro gaat de prijs omhoog?'],['Een jas kost',' In de uitverkoop krijg je '+p+'% korting. Hoeveel korting krijg je?']]);const r=opts(a,[a*2,a/2,base-a,p,a+10,base*p/10],eur);return{mis:{[eur(base-a)]:'Dat is wat er overblijft van de prijs. Gevraagd wordt alleen het bedrag van de '+p+'%.',[eur(p)]:'Je vulde het percentage zelf in. Reken uit hoeveel euro '+p+'% van de prijs is.',[eur(base*p/10)]:'Je deelde door 10. Voor 1% deel je door 100.'},q:it[0]+' '+eur(base)+'.'+it[1],a:r.a,o:r.o,u:`${p}% is ${p} van de 100. Eerst 1%: ${eur(base)} gedeeld door 100 = ${eur(base/100)}. Keer ${p} = ${r.a}.`}},
 breuken(){const g=(x,y)=>y?g(y,x%y):x;
  if(LV>=2&&Math.random()<.35){const S=[['1/2','1/4','3/4','2/6'],['1/3','1/6','1/2','2/9'],['1/4','1/8','3/8','2/12'],['1/2','1/8','5/8','2/10'],['1/5','3/10','1/2','4/15'],['2/3','1/6','5/6','3/9'],['1/2','1/6','2/3','2/8'],['3/4','1/8','7/8','4/12']];const t=pick(S);const d2=+t[1].split('/')[1];const o=uniq4(t[2],[t[3],'1/'+d2,'2/'+d2,'1 hele']);return{mis:{[t[3]]:'Je telde boven en onder allebei op. Maak eerst de noemers gelijk.'},q:`Hoeveel is ${t[0]} + ${t[1]}?`,a:t[2],o:shuf(o),u:`Maak de noemers gelijk: ${t[0]} schrijf je in ${d2}den. Tel daarna de tellers op. Het antwoord is ${t[2]}.`}}
  const d=pick(LV<=1?[2,4,5]:LV==2?[3,4,5,6,8]:[6,7,8,9,12]);let n=rnd(1,d-1);while(g(n,d)>1)n=rnd(1,d-1);const k=rnd(3,12);const b=d*k;const a=n*k;const r=opts(a,[k,b-a,a+k,n*d,b/n|0]);const bq=pick([`Hoeveel is ${n}/${d} van ${b}?`,`Hoeveel is ${n}/${d} van ${b}?`,`In een zaal zitten ${b} mensen. ${n}/${d} deel is kind. Hoeveel kinderen zijn dat?`,`Een boek heeft ${b} bladzijden. Je hebt ${n}/${d} deel gelezen. Hoeveel bladzijden zijn dat?`,`Van de ${b} knikkers is ${n}/${d} deel blauw. Hoeveel blauwe knikkers zijn er?`,`Een fietstocht is ${b} km. Je hebt ${n}/${d} deel gereden. Hoeveel km is dat?`,`Een zak bevat ${b} snoepjes. Je deelt ${n}/${d} deel uit. Hoeveel snoepjes deel je uit?`]);return{mis:{[String(k)]:`Dat is 1/${d} deel. Je moet nog keer ${n}.`,[String(b-a)]:'Dat is het deel dat overblijft. Gevraagd wordt het andere deel.',[String(n*d)]:`Je vermenigvuldigde de getallen van de breuk. Deel eerst door ${d}.`},q:bq,a:String(r.a),o:r.o.map(String),u:`Eerst 1/${d}: ${b} : ${d} = ${k}. Dan keer ${n}: ${k} × ${n} = ${a}.`}},
 kommagetallen(){
  if(LV>=2&&Math.random()<(LV>=3?.6:.35)){const y=rnd(11,69)/10,x=Math.round((y+rnd(105,395)/100)*100)/100;const a=Math.round((x-y)*100)/100;const r=opts(a,[a+1,a-.1,a+.1,x+y,a+.9],nl);const kq=pick([`${nl(x)} - ${nl(y)} = ?`,`${nl(x)} - ${nl(y)} = ?`,`Een lint is ${nl(x)} meter lang. Je knipt er ${nl(y)} meter af. Hoeveel meter blijft er over?`,`In een kan zit ${nl(x)} liter sap. Je schenkt ${nl(y)} liter uit. Hoeveel liter zit er nog in?`,`Een wandeling is ${nl(x)} km. Je hebt al ${nl(y)} km gelopen. Hoeveel km moet je nog?`]);return{q:kq,a:r.a,o:r.o,u:`Zet de komma's onder elkaar en vul aan met een 0: ${nl(x)} - ${nl(y)}. Reken van rechts naar links. Dat is ${r.a}.`}}
  const x=LV<=1?rnd(11,89)/10:rnd(100,899)/100,y=rnd(11,99)/10;const a=x+y;const r=opts(a,[x+y/10,a+1,a-.1,a+.1,x+y*10/100+1],nl);const kq=pick([`${nl(x)} + ${nl(y)} = ?`,`${nl(x)} + ${nl(y)} = ?`,`Je fietst ${nl(x)} km naar school en daarna ${nl(y)} km naar de sportclub. Hoeveel km is dat samen?`,`Een plank van ${nl(x)} meter en een plank van ${nl(y)} meter liggen achter elkaar. Hoeveel meter is dat samen?`,`Een pak weegt ${nl(x)} kg en een ander pak ${nl(y)} kg. Hoeveel kg wegen ze samen?`]);return{mis:{[nl(x+y/10)]:'De komma\'s stonden niet onder elkaar. Tienden horen onder tienden.'},q:kq,a:r.a,o:r.o,u:`Zet de komma's onder elkaar: ${nl(x)} + ${nl(y)}. Tel van rechts naar links. Dat is ${r.a}.`}},
 verhoudingen(){const p=LV<=1?pick([2,3,4,5]):LV==2?pick([2,4,5]):pick([3,4,6]);const q=LV<=1?p*pick([2,3]):LV==2?pick([3,6,8,10].filter(v=>v!==p)):pick([5,7,9]);const per=LV>=3?pick([25,75,125,150]):pick([50,75,100,150]);const g=p*per;const a=q*per;const F=pick([['gram',`Voor ${p} personen heb je ${g} gram ${pick(['pasta','meel','rijst'])} nodig. Hoeveel heb je nodig voor ${q} personen?`],['ml',`Voor ${p} glazen limonade is ${g} ml siroop nodig. Hoeveel siroop is er nodig voor ${q} glazen?`],['gram',`${p} dezelfde pakjes wegen samen ${g} gram. Hoeveel wegen ${q} van die pakjes?`],['liter',`In ${p} minuten stroomt er ${g} liter water in een zwembad. Hoeveel liter is dat in ${q} minuten?`],['bladzijden',`Een printer drukt in ${p} minuten ${g} bladzijden af. Hoeveel bladzijden zijn dat in ${q} minuten?`],['gram',`Voor ${p} taarten is ${g} gram bloem nodig. Hoeveel bloem is er nodig voor ${q} taarten?`],['meter',`Een slak kruipt in ${p} uur ${g} meter. Hoe ver komt hij in ${q} uur?`]]);const r=opts(a,[g+q,g*q,a+per,g+(q-p)*10]);return{mis:{[(g+q)+' '+F[0]]:'Bij een verhouding reken je met keer en delen, niet met optellen.',[(g+(q-p)*10)+' '+F[0]]:'Bij een verhouding reken je met keer en delen, niet met optellen.',[(g*q)+' '+F[0]]:'Je vermenigvuldigde meteen. Reken eerst uit hoeveel er bij 1 hoort.'},q:F[1],a:r.a+' '+F[0],o:r.o.map(v=>v+' '+F[0]),u:`Reken eerst uit hoeveel er bij 1 hoort: ${g} : ${p} = ${per}. Doe dat keer ${q}: ${per} × ${q} = ${a}.`}},
 meten(){const C=[['km','m',1000,()=>rnd(12,95)/10],['kg','gram',1000,()=>rnd(11,59)/10],['liter','ml',1000,()=>rnd(2,19)/4],['m','cm',100,()=>rnd(11,89)/10]];if(LV>=3)C.push(['cm','mm',10,()=>rnd(11,99)/10],['km','m',1000,()=>rnd(105,995)/100]);const c=pick(C);
  if(LV>=2&&Math.random()<(LV>=3?.5:.35)){const v=c[3]();const klein=Math.round(v*c[2]);const r=opts(v,[v*10,v/10,v*100,klein],nl);return{q:`${klein.toLocaleString('nl-NL')} ${c[1]} = ... ${c[0]}`,a:r.a+' '+c[0],o:r.o.map(x=>x+' '+c[0]),u:`1 ${c[0]} = ${c[2]} ${c[1]}. Van klein naar groot deel je: ${klein.toLocaleString('nl-NL')} : ${c[2]} = ${r.a} ${c[0]}.`}}
  const v=LV<=1?Math.max(1,Math.round(c[3]())):c[3]();const a=Math.round(v*c[2]);const r=opts(a,[v*10,v*100,v*10000,a/10,a*10],nl);return{q:`${nl(v)} ${c[0]} = ... ${c[1]}`,a:r.a+' '+c[1],o:r.o.map(x=>x+' '+c[1]),u:`1 ${c[0]} = ${c[2]} ${c[1]}. Dus ${nl(v)} × ${c[2]} = ${r.a} ${c[1]}.`}},
 tijd(){const f=t=>String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(t%60).padStart(2,'0');const mk=(tot,c)=>{const set=new Set([f(tot)]);const o=[];for(const x of shuf(c)){if(!set.has(f(x))&&o.length<3){set.add(f(x));o.push(f(x))}}return shuf([f(tot),...o])};
  if(LV>=3&&Math.random()<.5){const s0=rnd(8,15)*60+pick([12,24,36,48,52]);const dur=rnd(1,3)*60+pick([9,17,27,38,43]);const e=s0+dur;const d=m=>Math.floor(m/60)+' uur en '+(m%60)+' minuten';const o=uniq4(d(dur),[d(dur+60),d(dur-60),d(dur+10),d(dur+40),d(dur-10)]);return{q:`De trein vertrekt om ${f(s0)} en komt aan om ${f(e)}. Hoe lang duurt de reis?`,a:d(dur),o:shuf(o),u:`Tel eerst door naar het hele uur, dan de hele uren, dan de rest. Van ${f(s0)} tot ${f(e)} is ${d(dur)}.`}}
  const h=rnd(13,19);const dh=rnd(1,2);let m=pick([5,15,20,35,40,45,50]),dm=pick([10,25,35,40,50]);if(LV<=1){m=pick([5,10,15,20,30]);dm=pick([10,15,20,25])}const tot=h*60+m+dh*60+dm;const hs=f(h*60+m);const tq=pick([`De film begint om ${hs} en duurt ${dh} uur en ${dm} minuten. Hoe laat is de film afgelopen?`,`De training begint om ${hs} en duurt ${dh} uur en ${dm} minuten. Hoe laat ben je klaar?`,`De bus vertrekt om ${hs}. De rit duurt ${dh} uur en ${dm} minuten. Hoe laat komt de bus aan?`,`Het is ${hs}. Over ${dh} uur en ${dm} minuten komt oma. Hoe laat is het dan?`,`Het concert begint om ${hs} en duurt ${dh} uur en ${dm} minuten. Hoe laat is het afgelopen?`,`Je begint om ${hs} met wandelen en loopt ${dh} uur en ${dm} minuten. Hoe laat ben je terug?`]);return{q:tq,a:f(tot),o:mk(tot,[tot+60,tot-60,tot+10,tot-10,tot-40]),u:`Tel eerst de hele uren erbij: ${f((h+dh)*60+m)}. Dan nog ${dm} minuten erbij. Kom je over het hele uur heen? Dan gaat het uur 1 omhoog. Zo kom je op ${f(tot)}.`}},
 geld(){const n=rnd(2,4);const pr=pick([2.95,3.45,4.95,1.85,3.75]);const pay=n*pr<10?10:20;const a=pay-n*pr;const it=pick(['boeken','schriften','ijsjes','stripboeken']);const r=opts(a,[a+1,a-1,n*pr,a+.1,pay-pr],eur);const eq=pick([`Je koopt ${n} ${it} van ${eur(pr)}. Je betaalt met ${eur(pay)}. Hoeveel krijg je terug?`,`Je hebt ${eur(pay)} in je portemonnee. Je koopt ${n} ${it} van ${eur(pr)} per stuk. Hoeveel houd je over?`,`${n} ${it} kosten ${eur(pr)} per stuk. Oma geeft je ${eur(pay)} mee. Hoeveel breng je terug?`]);return{mis:{[eur(n*pr)]:'Dat is wat je moet betalen. Trek dat nog af van het bedrag dat je hebt.',[eur(pay-pr)]:`Je rekende met één stuk. Het zijn er ${n}.`},q:eq,a:r.a,o:r.o,u:`${n} × ${eur(pr)} = ${eur(n*pr)}. Dan ${eur(pay)} min ${eur(n*pr)} = ${r.a}.`}},
 delen(){const per=pick(LV<=1?[6,8,10,12]:LV==2?[24,28,32]:[28,32,36,45]);const n=LV<=1?rnd(3,9):rnd(6,14);const tot=per*n-rnd(1,per-2);const a=Math.ceil(tot/per);const r=opts(a,[a-1,a+1,a+2,Math.floor(tot/10)]);const wat=LV<=1?['busje','busjes']:['bus','bussen'];const vq=pick([`Er gaan ${tot} kinderen op schoolreis. In één ${wat[0]} passen ${per} kinderen. Hoeveel ${wat[1]} zijn er minstens nodig?`,`Er liggen ${tot} eieren. In één doos passen ${per} eieren. Hoeveel dozen heb je minstens nodig?`,`In de gymzaal moeten ${tot} stoelen komen, in rijen van ${per}. Hoeveel rijen heb je minstens nodig?`,`Er wachten ${tot} mensen op de pont. Er mogen ${per} mensen per keer mee. Hoe vaak moet de pont minstens varen?`,`Een bakker heeft ${tot} broodjes. Op één plaat passen ${per} broodjes. Hoeveel platen heeft hij minstens nodig?`,`Je hebt ${tot} foto's. Op één bladzijde van het album passen er ${per}. Hoeveel bladzijden heb je minstens nodig?`]);return{mis:{[String(a-1)]:'De rest moet ook een plek krijgen. Daar is er nog één extra voor nodig.'},q:vq,a:String(r.a),o:r.o.map(String),u:`${tot} : ${per} = ${Math.floor(tot/per)} met een rest van ${tot%per}. Die rest van ${tot%per} moet ook een plek krijgen, dus er komt 1 bij: ${a}.`}}
};
const SKILLNAME={procenten:'Procenten',breuken:'Breuken',kommagetallen:'Kommagetallen',verhoudingen:'Verhoudingen',meten:'Meten en omrekenen',tijd:'Tijd',geld:'Geld rekenen',delen:'Delen met rest',werkwoorden:'Werkwoordspelling',spelling:'Spelling',leestekens:'Leestekens',hoofdgedachte:'Hoofdgedachte',verwijswoord:'Verwijswoorden',woordbetekenis:'Woordbetekenis',feitmening:'Feit of mening',gemiddelde:'Gemiddelde',oppervlakte:'Oppervlakte en omtrek',schaal:'Schaal',breukkomma:'Breuk, kommagetal en procent',afronden:'Afronden',negatief:'Negatieve getallen',inhoud:'Inhoud',tabel:'Tabellen',vermenigvuldigen:'Vermenigvuldigen',klok:'Klokkijken',grafiek:'Grafieken',spiegel:'Spiegelen',blokken:'Blokkenbouwsels',vooraanzicht:'Aanzichten',kaart:'Kaartlezen',getallenlijn:'Getallenlijn',ordenen:'Getallen ordenen',woordenschat:'Woordenschat',grammatica:'Grammatica',tekstdoel:'Doel van de tekst',conclusie:'Conclusie trekken',volgorde:'Volgorde'};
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
  ['hoofdgedachte','Waar gaat deze tekst vooral over?',['Kraaien zijn slim en bedenken handige trucs','Verkeerslichten in Japan springen vaak op rood','Hoe je noten kraakt','Waarom auto\'s gevaarlijk zijn'],'De tekst laat steeds zien hoe slim kraaien zijn. Dat is de hoofdgedachte.'],
  ['verwijswoord','"Dan pakken ze rustig de stukjes." Wie zijn "ze"?',['De kraaien','De auto\'s','De onderzoekers','De mensen'],'Kijk terug in de tekst: de kraaien wachten en pakken de stukjes.']]},
 {t:'Een nieuwe speeltuin',p:'In onze wijk komt een nieuwe speeltuin. De gemeente heeft de kinderen gevraagd wat ze willen. Er komt een klimrek, een kabelbaan en een groot zandveld. Volgens mij wordt het de leukste speeltuin van de stad. De speeltuin gaat in mei open.',q:[
  ['feitmening','Welke zin is een mening?',['Volgens mij wordt het de leukste speeltuin van de stad.','Er komt een klimrek.','De speeltuin gaat in mei open.','De gemeente heeft alle kinderen gevraagd wat ze graag willen.'],'"Volgens mij" laat zien dat het iemands mening is. Dat kun je niet controleren.'],
  ['woordbetekenis','Wat betekent "wijk" in deze tekst?',['Een deel van een stad','Een soort speeltoestel','Een boerderij','Een school'],'Een wijk is een stukje van een stad of dorp waar mensen wonen.']]},
 {t:'Plastic soep',p:'In de oceaan drijft heel veel plastic. Dat noemen we plastic soep. Vissen en vogels denken soms dat het eten is. Daar worden ze ziek van. Daarom ruimen vrijwilligers stranden op. Ook kun je zelf helpen door minder plastic te gebruiken.',q:[
  ['verwijswoord','"Daar worden ze ziek van." Waar verwijst "daar" naar?',['Het plastic eten','De oceaan','De vrijwilligers op het strand','Het strand'],'De dieren eten plastic. Daar worden ze ziek van.'],
  ['hoofdgedachte','Wat is de hoofdgedachte?',['Plastic in zee is slecht voor dieren en we kunnen helpen','Vogels eten graag vis','Stranden zijn mooi in de zomer','Vrijwilligers ruimen elke week het hele strand helemaal op'],'De tekst legt het probleem uit en wat we eraan kunnen doen.']]},
 {t:'De uitvinding van de fiets',p:'De eerste fiets had geen trappers. Je moest jezelf vooruit duwen met je voeten. Dat ding heette een loopfiets. Later kwamen er trappers aan het voorwiel. Pas veel later kwam de ketting. Nu heeft Nederland meer fietsen dan inwoners.',q:[
  ['woordbetekenis','Wat is een "loopfiets"?',['Een fiets zonder trappers die je met je voeten duwt','Een fiets met een ketting','Een fiets waar je naast loopt en die je aan het stuur duwt','Een elektrische fiets'],'In de tekst staat dat je jezelf vooruit moest duwen met je voeten.'],
  ['feitmening','Welke zin is een feit?',['De eerste fiets had geen trappers.','Fietsen is het leukste wat er is.','Loopfietsen zijn lelijk.','Iedereen zou elke dag moeten fietsen.'],'Een feit kun je controleren. De andere zinnen zijn meningen.']]}
];
/* ---------- extra oefenstof (eigen teksten, laten nakijken door leerkracht groep 8) ---------- */
Object.assign(GEN,{
 gemiddelde(){const n=pick([3,4,5]);let v;do{v=Array.from({length:n},()=>rnd(4,10))}while(v.reduce((a,b)=>a+b,0)%n);const s=v.reduce((a,b)=>a+b,0),a=s/n;const who=pick(['Lisa','Daan','Noor','Sem','Fatima','Milan']);const r=opts(a,[s,a+1,a-1,Math.max(...v),s/(n+1)|0]);const gq=pick([`${who} haalt deze cijfers: ${v.join(', ')}. Wat is het gemiddelde?`,`${who} scoort in ${n} wedstrijden zoveel punten: ${v.join(', ')}. Hoeveel is dat gemiddeld per wedstrijd?`,`De temperatuur was op ${n} dagen: ${v.join(', ')} graden. Wat was de gemiddelde temperatuur?`,`${who} leest op ${n} avonden zoveel bladzijden: ${v.join(', ')}. Hoeveel is dat gemiddeld per avond?`]);return{mis:{[String(s)]:'Dat is alles bij elkaar opgeteld. Deel nog door het aantal getallen.',[String(Math.max(...v))]:'Dat is het hoogste getal. Het gemiddelde ligt daar meestal onder.'},q:gq,a:String(r.a),o:r.o.map(String),u:`Tel alles op: ${v.join(' + ')} = ${s}. Deel door het aantal getallen (${n}): ${s} : ${n} = ${a}.`}},
 oppervlakte(){const l=LV<=1?rnd(3,9):rnd(4,15),b=LV<=1?rnd(2,6):rnd(3,12);if(LV>=3&&Math.random()<.4){const A=l*b;const r=opts(b,[l,A-l,b+2,2*(l+b)],x=>x+' m');return{q:`Een rechthoekig terras is ${A} m² groot. Het is ${l} meter lang. Hoe breed is het?`,a:r.a,o:r.o,u:`Oppervlakte = lengte × breedte. Dus breedte = ${A} : ${l} = ${b} meter.`}}const kind=pick(['opp','omtrek']);const ob=pick([['Een tuin','een tuin','een hek'],['Een schoolplein','een schoolplein','een hek'],['Een kamer','een kamer','een plint'],['Een zwembad','een zwembad','een rand van tegels'],['Een zandbak','een zandbak','een houten rand']]);if(kind==='opp'){const a=l*b;const r=opts(a,[2*(l+b),l+b,a+l,a-b],x=>x+' m²');return{mis:{[2*(l+b)+' m²']:'Dat is de omtrek. Voor de oppervlakte doe je lengte keer breedte.',[(l+b)+' m²']:'Je telde lengte en breedte op. Voor de oppervlakte doe je keer.'},q:`${ob[0]} is ${l} meter lang en ${b} meter breed. Hoe groot is de oppervlakte?`,a:r.a,o:r.o,u:`Oppervlakte = lengte × breedte = ${l} × ${b} = ${a} m².`}}const a=2*(l+b);const r=opts(a,[l*b,l+b,a+2,a-l],x=>x+' m');return{mis:{[(l*b)+' m']:'Dat is de oppervlakte. Voor de rand tel je alle vier de zijden op.',[(l+b)+' m']:'Je telde maar twee zijden. Een rechthoek heeft er vier.'},q:`Om ${ob[1]} van ${l} bij ${b} meter komt ${ob[2]}. Hoeveel meter is daarvoor nodig?`,a:r.a,o:r.o,u:`Omtrek = alle zijden bij elkaar: ${l} + ${b} + ${l} + ${b} = ${a} meter.`}},
 schaal(){const s=pick(LV<=2?[[100,'1 cm is 1 meter'],[500,'1 cm is 5 meter'],[1000,'1 cm is 10 meter']]:[[25000,'1 cm is 250 meter'],[50000,'1 cm is 500 meter'],[100000,'1 cm is 1 km']]);const cm=rnd(3,12);const m=cm*s[0]/100;const a=m>=1000?m/1000:m;const unit=m>=1000?'km':'m';const r=opts(a,[a*10,a/10,cm,a+1],x=>nl(x)+' '+unit);const S_=s[0].toLocaleString('nl-NL');const sq=pick([`Op een kaart met schaal 1 : ${S_} is een weg ${cm} cm lang. Hoe lang is de weg echt?`,`Op een plattegrond met schaal 1 : ${S_} ligt het zwembad ${cm} cm van de school. Hoe ver is dat in het echt?`,`Een kaart heeft schaal 1 : ${S_}. Je meet ${cm} cm tussen twee bruggen. Hoe ver liggen ze in het echt uit elkaar?`,`Op een tekening met schaal 1 : ${S_} is een pad ${cm} cm lang. Hoe lang is het pad in het echt?`]);return{q:sq,a:r.a,o:r.o,u:`Schaal 1 : ${s[0].toLocaleString('nl-NL')} betekent: ${s[1]}. Dus ${cm} × ${s[1].split(' is ')[1]} = ${r.a}.`}},
 breukkomma(){const k3=x=>(Math.round(x*1000)/1000).toLocaleString('nl-NL',{maximumFractionDigits:3});const f=pick(LV<=1?[[1,2,.5],[1,4,.25],[3,4,.75],[1,10,.1],[1,5,.2]]:LV==2?[[1,2,.5],[1,4,.25],[3,4,.75],[1,5,.2],[2,5,.4],[3,5,.6],[1,10,.1],[7,10,.7]]:[[2,5,.4],[3,5,.6],[4,5,.8],[7,10,.7],[1,8,.125],[3,8,.375],[1,20,.05],[3,20,.15]]);const w=pick(['komma','procent']);if(w==='komma'){const r=opts(f[2],[f[0]+f[1]/10,f[0]/10,f[1]/100,f[2]*10],k3);return{q:`Welk kommagetal is gelijk aan ${f[0]}/${f[1]}?`,a:r.a,o:r.o,u:`${f[0]}/${f[1]} betekent ${f[0]} gedeeld door ${f[1]} = ${r.a}.`}}const p=Math.round(f[2]*1000)/10;const r=opts(p,[f[0]*10,f[1],p/10,100-p],x=>nl(x)+'%');return{q:`Hoeveel procent is ${f[0]}/${f[1]}?`,a:r.a,o:r.o,u:`Maak er eerst een kommagetal van: ${k3(f[2])}. Keer 100 = ${r.a}.`}},
 afronden(){if(LV>=3&&Math.random()<.5){let n=rnd(1000,9999);while(n%10===5||n%100===50)n=rnd(1000,9999);const x=n/100;const heel=Math.random()<.5;const a=heel?Math.round(x):Math.round(x*10)/10;const r=opts(a,heel?[Math.floor(x)===a?a+1:Math.floor(x),a+10,a-1]:[Math.floor(x*10)/10===a?Math.round((a+.1)*10)/10:Math.floor(x*10)/10,Math.round(x),a+1],nl);return{q:`Rond ${nl(x)} af op ${heel?'een heel getal':'één cijfer achter de komma'}.`,a:r.a,o:r.o,u:`Kijk naar het cijfer rechts van de plek waarop je afrondt. Is dat 5 of meer, dan rond je naar boven af. Zo kom je op ${r.a}.`}}const n=LV<=1?rnd(1000,9999):rnd(10000,99999);const t=pick([[10,'tientallen'],[100,'honderdtallen'],[1000,'duizendtallen']]);const a=Math.round(n/t[0])*t[0];const r=opts(a,[Math.floor(n/t[0])*t[0]===a?a+t[0]:Math.floor(n/t[0])*t[0],a+t[0]*10,a-t[0]*10,n],x=>x.toLocaleString('nl-NL'));return{q:`Rond ${n.toLocaleString('nl-NL')} af op ${t[1]}.`,a:r.a,o:r.o,u:`Kijk naar het cijfer rechts van de ${t[1]}. Is dat 5 of meer, dan rond je naar boven af. Anders naar beneden. Zo kom je op ${r.a}.`}},
 negatief(){const s=-rnd(2,9);let d=rnd(4,14);if(s+d===0)d++;const a=s+d;const f=x=>x+' °C';const set=[...new Set([a,d-s,s-d,d,a+2,a-2].map(f))].filter(x=>x!==f(a));const nq=pick([`'s Nachts is het ${s} °C. Overdag wordt het ${d} graden warmer. Hoe warm is het dan?`,`Om 6 uur is het ${s} °C. Om 12 uur is het ${d} graden warmer. Hoe warm is het om 12 uur?`,`In de bergen is het ${s} °C. In het dal is het ${d} graden warmer. Hoe warm is het in het dal?`,`De thermometer wijst ${s} °C aan. Daarna stijgt de temperatuur ${d} graden. Wat wijst hij nu aan?`]);return{q:nq,a:f(a),o:shuf([f(a),...shuf(set).slice(0,3)]),u:`Begin bij ${s} en tel ${d} op. Eerst ${-s} stappen naar 0, dan nog ${d+s} verder: ${a} °C.`}},
 inhoud(){const l=pick([10,20,25,30,40,50]),b=pick([10,20,30,40]),h=pick([10,15,20,30]);const cm3=l*b*h;const a=cm3/1000;const r=opts(a,[cm3/100,cm3,a*10,l+b+h],x=>nl(x)+' liter');const ding=pick([['Een aquarium','water'],['Een plantenbak','aarde'],['Een koelbox','ijs'],['Een emmer in de vorm van een balk','water'],['Een voerbak','voer']]);return{q:`${ding[0]} is ${l} cm lang, ${b} cm breed en ${h} cm hoog. Hoeveel liter ${ding[1]} past erin?`,a:r.a,o:r.o,u:`Inhoud = ${l} × ${b} × ${h} = ${cm3.toLocaleString('nl-NL')} cm³. 1 liter = 1000 cm³, dus ${r.a}.`}},
 tabel(){const TW=pick([['Een snackbar verkoopt ijsjes','ijsjes','verkocht'],['De bibliotheek leent boeken uit','boeken','uitgeleend'],['Een fietsenmaker plakt banden','banden','geplakt'],['Een bakker bakt taarten','taarten','gebakken'],['Een school telt de kinderen die fietsen','kinderen','geteld']]);const d=['ma','di','wo','do','vr'];const v=d.map(()=>rnd(12,60));const ask=pick(['meest','verschil','totaal']);const tbl=d.map((x,i)=>x+' '+v[i]).join(' · ');if(ask==='meest'){const i=v.indexOf(Math.max(...v));return{q:`${TW[0]}: ${tbl}. Op welke dag zijn de meeste ${TW[1]} ${TW[2]}?`,a:d[i],o:shuf([d[i],...shuf(d.filter(x=>x!==d[i])).slice(0,3)]),u:`Zoek het grootste getal: ${Math.max(...v)}. Dat is op ${d[i]}.`}}if(ask==='verschil'){const a=Math.abs(v[0]-v[4]);const r=opts(a,[v[0]+v[4],a+10,a-2,v[0]]);return{q:`${TW[0]}: ${tbl}. Hoeveel ${TW[1]} verschil is er tussen maandag en vrijdag?`,a:String(r.a),o:r.o.map(String),u:`Grootste min kleinste: ${Math.max(v[0],v[4])} - ${Math.min(v[0],v[4])} = ${a}.`}}const a=v.reduce((x,y)=>x+y,0);const r=opts(a,[a-v[0],a+10,a-10,v[4]*5]);return{q:`${TW[0]}: ${tbl}. Hoeveel ${TW[1]} zijn er in totaal ${TW[2]}?`,a:String(r.a),o:r.o.map(String),u:`Tel alle dagen op: ${v.join(' + ')} = ${a}.`}},
 vermenigvuldigen(){const a1=pick(LV<=1?[0.5,1.5,2.5]:LV==2?[0.2,0.4,0.5,1.5,2.5,0.25,0.75]:[0.25,0.75,1.25,0.6,0.8,3.5]),b1=pick([12,16,20,24,30,40]);const a=a1*b1;const r=opts(a,[a*10,a/10,a1+b1,a+1],nl);const mq=pick([`${nl(a1)} × ${b1} = ?`,`${nl(a1)} × ${b1} = ?`,`Een flesje bevat ${nl(a1)} liter. Hoeveel liter zit er in ${b1} flesjes?`,`Eén stap is ${nl(a1)} meter. Hoeveel meter kom je met ${b1} stappen?`,`Een zakje weegt ${nl(a1)} kg. Hoeveel kg wegen ${b1} zakjes?`]);return{q:mq,a:r.a,o:r.o,u:`Reken eerst zonder komma, of denk in delen. ${nl(a1)} × ${b1} = ${r.a}.`}}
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

if(location.hash==='#selftest')setTimeout(()=>{window.__go=s=>start(s);window.__texts=staticTexts},0);
if(location.hash==='#selftest')window.__selftest=()=>{const bad=[];for(const k in GEN)for(let i=0;i<400;i++){const q=GEN[k]();if(q.kind){if(/NaN|undefined|Infinity/.test(JSON.stringify(q)))bad.push([k,q.q]);continue}if(q.o.length!==4||!q.o.includes(q.a)||new Set(q.o).size!==4||/NaN|undefined|Infinity/.test(JSON.stringify(q)))bad.push([k,q.q,q.a,q.o])}TAAL.forEach(t=>{if(new Set(t[2]).size!==4)bad.push(['taal',t[1],t[2]])});for(let i=0;i<3000;i++){const t=taalItem();if(!t||new Set(t[2]).size!==4||/undefined|NaN/.test(JSON.stringify(t)))bad.push(['tgen',JSON.stringify(t)])}for(let i=0;i<200;i++){const t=tikWoordQ();if(!t.words.includes(t.a))bad.push(['tik',t.zin])}LEZEN.forEach(l=>l.q.forEach(t=>{if(new Set(t[2]).size!==4)bad.push(['lezen',t[1]])}));return {bad:bad.slice(0,12),n:bad.length,gen:Object.keys(GEN).length,taal:TAAL.length,lezen:LEZEN.length,leesvragen:LEZEN.reduce((a,l)=>a+l.q.length,0)}};
function bankQ(item,skill){const [s,q,o,u]=item;return{skill:s||skill,q,a:o[0],o:shuf(o.filter((v,i,arr)=>arr.indexOf(v)===i)),u}}
/* ---------- inhoud uit content.js ---------- */
const TKC=window.TK_CONTENT||{uitleg:{},taal:[],lezen:[],engels:[],plannen:[]};
TAAL.push(...TKC.taal);LEZEN.push(...TKC.lezen);
/* ---------- taalgeneratoren: duizenden varianten in plaats van een vaste lijst ---------- */
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const uniq4=(a,others)=>{const out=[a];for(const o of shuf(others)){if(o&&!out.includes(o))out.push(o);if(out.length===4)break}return out};
// zwakke werkwoorden: [hele werkwoord, stam]
const WW=[['fietsen','fiets'],['werken','werk'],['maken','maak'],['spelen','speel'],['leren','leer'],['wonen','woon'],['bakken','bak'],['koken','kook'],['lachen','lach'],['praten','praat'],['zetten','zet'],['wachten','wacht'],['antwoorden','antwoord'],['landen','land'],['reizen','reis'],['leven','leef'],['verhuizen','verhuis'],['geloven','geloof'],['verven','verf'],['dansen','dans'],['missen','mis'],['poetsen','poets'],['stoppen','stop'],['hopen','hoop'],['pakken','pak'],['rennen','ren'],['bellen','bel'],['voetballen','voetbal'],['schaatsen','schaats'],['tekenen','teken'],['luisteren','luister'],['plakken','plak'],['knippen','knip'],['blaffen','blaf'],['huilen','huil'],['horen','hoor'],['rusten','rust'],['vertellen','vertel'],['beloven','beloof'],['verbranden','verbrand'],['gebruiken','gebruik'],['herhalen','herhaal'],['ontdekken','ontdek'],['bestellen','bestel'],['betalen','betaal'],['repareren','repareer'],['trainen','train'],['leggen','leg'],['zagen','zaag'],['plagen','plaag'],['noemen','noem'],['scoren','scoor'],['juichen','juich'],['verzamelen','verzamel'],['oefenen','oefen'],['proberen','probeer'],['verdienen','verdien'],['verwachten','verwacht'],['bereiken','bereik'],['bouwen','bouw'],['trouwen','trouw'],['hoesten','hoest'],['typen','typ'],['kloppen','klop'],['branden','brand'],['wassen','was'],['fotograferen','fotografeer'],['zwaaien','zwaai'],['schudden','schud'],['redden','red']];
const KOF=['t','k','f','s','p','x'];
const isKof=inf=>{const b=inf.replace(/en$/,'');return b.endsWith('ch')||KOF.includes(b.slice(-1))};
const PREF=['be','ge','her','ver','ont','er'];
const NOGE=new Set(['vertellen','beloven','verbranden','gebruiken','herhalen','ontdekken','bestellen','betalen','verzamelen','verdienen','verwachten','bereiken','verhuizen','geloven']);
const hasPref=inf=>NOGE.has(inf);
const SUBJ=['Mijn broer','Onze juf','De buurman','Mijn opa','Sanne','Het meisje','Mijn tante','De trainer','Ahmed','Onze buurvrouw'];
const SUBJ_MV=['Wij','Mijn ouders','De kinderen','Jullie','Mijn vrienden'];
function wwVorm(){
  const [inf,st]=pick(WW);const kof=isKof(inf);const suf=kof?'te':'de';const wrong=kof?'de':'te';
  const pref=hasPref(inf);const endTD=/[td]$/.test(st);
  const deel=(pref?'':'ge')+st+(endTD?'':(kof?'t':'d'));
  const hij=st.endsWith('t')?st:st+'t';
  const kind=pick(LV<=1?['hij','inv','jij','hij']:LV==2?['hij','hij','inv','jij','vt','vtmv','vd','vd']:['vt','vtmv','vd','vd','inv']);
  const S=pick(SUBJ),M=pick(SUBJ_MV);
  if(kind==='hij'){const o=uniq4(hij,(st.endsWith('d')?[st,st.slice(0,-1)+'t',st.slice(0,-1)+'tt']:st.endsWith('t')?[st+'t',st.slice(0,-1)+'d',st+'dt']:[st,st+'d',st+'dt']).filter(x=>x!==hij));return['werkwoorden',`${S} ... elke week. (${inf})`,o,`${S} = hij of zij. Je schrijft de stam + t: ${st} + t = ${hij}.${st.endsWith('t')?' De stam eindigt al op een t, dus je schrijft maar één t.':''}`]}
  if(kind==='inv'){const o=uniq4(cap(st),[cap(st+'t'),cap(st+'d'),cap(st+'dt')].filter(x=>x!==cap(st)));return['werkwoorden',`... jij morgen ook? (${inf})`,o,`Staat jij achter het werkwoord? Dan komt er geen t achter: ${st} jij.`]}
  if(kind==='jij'){const o=uniq4(hij,(st.endsWith('d')?[st,st.slice(0,-1)+'t',st+'d']:st.endsWith('t')?[st+'t',st.slice(0,-1)+'d',st+'dt']:[st,st+'d',st+'dt']).filter(x=>x!==hij));return['werkwoorden',`Jij ... dat heel goed. (${inf})`,o,`Jij staat vóór het werkwoord, dus stam + t: ${hij}.`]}
  if(kind==='vt'){const a=st+suf;const o=uniq4(a,[st+wrong,st+'t',st+'d',st+suf+'n']);return['werkwoorden',`${S} ... gisteren. (${inf})`,o,`Verleden tijd. Kijk naar de letter voor -en in ${inf}. ${kof?'Die zit in \'t kofschip, dus -te.':'Die zit niet in \'t kofschip, dus -de.'} Dat wordt ${a}.`]}
  if(kind==='vtmv'){const a=st+suf+'n';const o=uniq4(a,[st+wrong+'n',st+suf,st+wrong,st+suf+'nd']);return['werkwoorden',`${M} ... vorige week. (${inf})`,o,`Verleden tijd, meer personen: ${st} + ${suf}n = ${a}.`]}
  const alt=deel.replace(/[td]$/,m=>m==='t'?'d':'t');
  const o=uniq4(deel,[alt,deel.endsWith('d')||deel.endsWith('t')?deel.replace(/[td]$/,'')+'dt':deel+'t',(pref?'ge':'')+deel,deel+'e']);
  return['werkwoorden',`${S} heeft het al ... (${inf})`,o,`Voltooid deelwoord. Maak het werkwoord eerst in de verleden tijd: ${st+suf}. ${kof?'Met een t, dus het eindigt op een t.':'Met een d, dus het eindigt op een d.'}${endTD?' De stam eindigt al op '+st.slice(-1)+', dus er komt niets bij.':''}${pref?' Er staat al '+PREF.find(p=>inf.startsWith(p))+'- voor, dus geen ge-.':''} Zo schrijf je: ${deel}.`];
}
// spelling: lastige woorden, foute varianten worden met regels gemaakt
const SPW=['vakantie','politie','cadeau','ambulance','eigenlijk','typisch','horloge','bibliotheek','enthousiast','chauffeur','restaurant','nieuwsgierig','gezellig','huiswerk','trein','fietsband','vrijdag','reis','geheim','pauze','computer','centrum','cijfer','circus','citroen','chocolade','machine','douche','journalist','garage','bureau','niveau','plateau','theater','thee','apotheek','familie','geschiedenis','muziek','fysiek','psycholoog','ritme','gymles','systeem','typen','baby','hobby','jury','pyjama','tijdschrift','wijk','eiland','meisje','feest','ijsje','kouwelijk','auto','pauw','vrouw','oud','koud','gauw','blauw','saus','dauw','prinses','informatie','traditie','situatie','positie','advertentie','stad','hond','paard','brood','wereld','tand','avond','zand','vriend','kinderen','sinterklaas','december','examen','chips','sjaal','ingewikkeld','verschrikkelijk','gelukkig','vreselijk','langzaam','ziekenhuis','tandarts','zwembad','rugzak','spannend','misschien','belangrijk','verjaardag','afscheid','schaduw','kampioen','camping','kassa','kolonie','kwartier','kwaliteit','onmiddellijk','natuurlijk','tegelijk','helemaal','meestal','iedereen','ieder','echter','behalve'];
SPW.push(...["aardappel", "aardbeien", "aardbeving", "agenda", "ananas", "avondeten", "avontuur", "badkamer", "bakkerij", "bakstenen", "balkon", "batterij", "bewolkt", "bezoeker", "bijzonder", "bioscoop", "blauwe", "bliksem", "boekenkast", "boerderij", "bosbes", "boter", "bouwen", "brandweer", "breuk", "broccoli", "burgemeester", "camera", "centimeter", "champignon", "cirkel", "dauwdruppel", "dekbed", "diagram", "dierentuin", "diploma", "directeur", "draak", "driehoek", "druiven", "duinen", "ei", "eigenaar", "eindelijk", "ervaring", "excursie", "fantasie", "framboos", "gebouw", "geheimzinnig", "gemeente", "gemiddelde", "gevaarlijk", "gordijn", "grafiek", "groenten", "gymzaal", "ham", "handdoek", "heldin", "herfst", "houten", "ijsberg", "ijzer", "inhoud", "internet", "jaloers", "juffrouw", "kaarsen", "kaas", "kachel", "kantine", "kapitein", "kasteel", "kelder", "kersen", "keuken", "kilogram", "kilometer", "klasgenoot", "komkommer", "koningin", "kroon", "kruidenier", "kussen", "lasagne", "leerling", "legende", "limonade", "liniaal", "lunch", "mandarijn", "meester", "melk", "meloen", "millimeter", "mist", "mobiel", "mogelijk", "mouw", "nauwelijks", "oceaan", "oktober", "omtrek", "ontbijt", "onweer", "oppervlakte", "overstroming", "pannenkoek", "paprika", "patat", "peer", "piraat", "pizza", "potlood", "procent", "rapport", "rechthoek", "regenboog", "reizen", "rekenmachine", "ridder", "rijbewijs", "rooster", "schaar", "schat", "schilderij", "schip", "schoolplein", "schrijven", "schurk", "september", "sinaasappel", "slaapkamer", "slagerij", "slagroom", "sneeuw", "sneeuwpop", "spaghetti", "speelkwartier", "speeltuin", "spiegel", "spinazie", "spreekbeurt", "sprookje", "stekker", "storm", "strand", "supermarkt", "tandenborstel", "tekenfilm", "telefoon", "televisie", "temperatuur", "tentoonstelling", "thermometer", "tijdelijk", "toetje", "tomaat", "touw", "trappen", "troon", "tweeling", "verbeelding", "verbeteren", "verhaal", "verlegen", "verschil", "vertrouwen", "verwarming", "vierkant", "vijver", "vleermuis", "voorstelling", "vorst", "vriendelijk", "vrolijk", "vrouwen", "vulkaan", "werkelijk", "werkstuk", "windstil", "woonkamer", "woordenboek", "worst", "yoghurt", "zeilboot", "zolder", "zonnig"]);
SPW.push(...["aanbieding", "aanraking", "aardbei", "advocaat", "afspraak", "allergie", "analyse", "appartement", "architect", "atlas", "attractie", "bagage", "ballon", "bankier", "barbecue", "bedrijf", "beleefd", "belofte", "bewijs", "boodschap", "bromfiets", "bureaublad", "cabine", "cactus", "calamiteit", "capaciteit", "carnaval", "chaos", "chirurg", "collega", "compliment", "concert", "conducteur", "conditie", "controle", "correct", "creatief", "criminaliteit", "cultuur", "dankbaar", "decoratie", "dialoog", "discussie", "documentaire", "dolfijn", "dromerig", "echtpaar", "ecologie", "eenzaam", "elektrisch", "energie", "engel", "evenement", "expeditie", "experiment", "fabriek", "fantastisch", "festival", "fornuis", "fotograaf", "fractie", "frequentie", "gebaar", "gebeurtenis", "gedicht", "gehoorzaam", "gewoonte", "glimlach", "goudvis", "groente", "handtekening", "harmonica", "herinnering", "hockey", "horizon", "hotel", "humor", "idee", "illusie", "industrie", "ingenieur", "inspectie", "instrument", "intelligent", "interview", "jaloezie", "jeugd", "journaal", "kalender", "kameleon", "kandidaat", "karakter", "klavier", "knuffel", "koffer", "kolom", "komedie", "kompas", "kostuum", "kraampje", "kristal", "kudde", "kunstwerk", "laboratorium", "landschap", "lawaai", "leeuwerik", "lichaam", "literatuur", "logica", "loterij", "luchthaven", "machtig", "magazijn", "manier", "marathon", "materiaal", "medaille", "mechanisch", "melodie", "microfoon", "militair", "minuut", "mysterie", "mythe", "nationaal", "natuurkunde", "nauwkeurig", "noodzakelijk", "nummer", "observatie", "olifant", "onderwerp", "ongeluk", "opdracht", "operatie", "orkest", "paleis", "panorama", "parachute", "passagier", "patroon", "periode", "perfect", "piramide", "planeet", "politiek", "portret", "praktisch", "presentatie", "probleem", "procedure", "project", "publiek", "puzzel", "quiz", "radiator", "reactie", "recept", "record", "reservering", "resultaat", "revolutie", "robot", "routine", "salaris", "satelliet", "scenario", "seconde", "signaal", "silhouet", "skelet", "sneeuwstorm", "solliciteren", "speciaal", "spektakel", "sponsor", "stadion", "statistiek", "stoplicht", "strategie", "structuur", "studio", "superieur", "symbool", "talent", "technisch", "tevreden", "toernooi", "tornado", "tradities", "trampoline", "transport", "tunnel", "uitnodiging", "uniform", "variatie", "vegetarisch", "verantwoordelijk", "verbaasd", "vergadering", "verrassing", "vijand", "virus", "vitamine", "waarschuwing", "weekeinde", "winkelcentrum", "zebrapad", "zeldzaam", "zwaartekracht"]);
const SPREAL=new Set(['gouw','plato','saar','sat','schar','gips','tant','tee','rijs','douw','sous','kou','ski','tie','advokaat','beleeft']);
const SPRULES=[[/ij/,'ei'],[/ei/,'ij'],[/au/,'ou'],[/ou/,'au'],[/tie$/,'sie'],[/tie$/,'tsie'],[/c(?=[aou])/,'k'],[/c(?=[ei])/,'s'],[/ch/,'g'],[/g/,'ch'],[/y/,'ie'],[/y/,'i'],[/eau/,'o'],[/th/,'t'],[/sj/,'sh'],[/d$/,'t'],[/t$/,'d'],[/([bdfgklmnprst])\1/,'$1'],[/([aeiou])([bdfgklmnprst])([aeiou])/,'$1$2$2$3'],[/ie/,'i'],[/oe/,'ou'],[/ui/,'uy'],[/ee/,'e'],[/aa/,'a'],[/uw/,'w'],[/qu/,'kw'],[/kw/,'qu'],[/lijk$/,'luk'],[/ig$/,'ich'],[/isch$/,'ies'],[/sch/,'s']];
function spellingQ(){
  for(let tries=0;tries<20;tries++){
    const w=pick(SPW);const v=[];for(const [re,to] of shuf(SPRULES)){if(re.test(w)){const x=w.replace(re,to);if(x!==w&&!v.includes(x)&&!SPREAL.has(x)&&!SPW.includes(x))v.push(x)}if(v.length>=5)break}
    if(v.length<3)continue;
    const o=uniq4(w,v);if(o.length<4)continue;
    return['spelling','Welk woord is goed geschreven?',o,`Het goede woord is ${w}. Lees het nog eens langzaam en let op de lastige letters.`];
  }
  return null;
}
const MEERV=[['auto','auto\'s','autos','autoos'],['foto','foto\'s','fotos','fotoos'],['baby','baby\'s','babys','babies'],['menu','menu\'s','menus','menuus'],['ski','ski\'s','skis','skies'],['pyjama','pyjama\'s','pyjamas','pyjamaas'],['opa','opa\'s','opas','opaas'],['radio','radio\'s','radios','radioos'],['hobby','hobby\'s','hobbys','hobbies'],['paraplu','paraplu\'s','paraplus','parapluus']];
const VERKL=[['boom','boompje','boomtje','boompie'],['koning','koninkje','koningje','koningetje'],['ding','dingetje','dingje','dinkje'],['raam','raampje','raamtje','raamje'],['bloem','bloemetje','bloemje','bloemtje'],['ster','sterretje','stertje','sterrtje'],['bal','balletje','baltje','balletie'],['tafel','tafeltje','tafelje','tafelletje'],['pop','popje','poppje','poptje'],['vis','visje','vissie','vistje']];
function vormQ(){const r0=vormQ0();return r0[2].length>=4?r0:vormQ0()}
  function vormQ0(){if(Math.random()<.5){const [w,a,...f]=pick(MEERV);return['spelling',`Wat is het meervoud van ${w}?`,uniq4(a,f.concat([w+'\'en',w+'s\''])),`Eindigt een woord op een a, i, o, u of y die je lang uitspreekt? Dan schrijf je een apostrof: ${a}.`]}const [w,a,...f]=pick(VERKL);return['spelling',`Wat is het verkleinwoord van ${w}?`,uniq4(a,f.concat([w+'je',w+'tje',w+'etje',w+'pje',w+'kje'])),`Het verkleinwoord van ${w} is ${a}.`]}
// woordenschat: [woord, betekenis]
const WS=[['aarzelen','twijfelen'],['noodzakelijk','echt nodig'],['voorzichtig','met zorg en oplettend'],['tijdelijk','voor een korte tijd'],['gemiddeld','niet veel en niet weinig'],['verbaasd','verrast door iets onverwachts'],['ijverig','hard werkend'],['nauwkeurig','heel precies'],['onzeker','niet zeker van jezelf'],['vrijwillig','omdat je het zelf wilt'],['verplicht','iets wat moet'],['beroemd','door heel veel mensen gekend'],['zeldzaam','iets wat je bijna nooit ziet'],['eerlijk','zonder te liegen'],['bezorgd','ongerust over iets'],['tevreden','blij met wat je hebt'],['geduldig','rustig kunnen wachten'],['koppig','niet van mening willen veranderen'],['verlegen','een beetje bang om op te vallen'],['opvallend','iets wat je snel ziet'],['ondiep','met weinig water eronder'],['gevaarlijk','met kans op een ongeluk'],['vermoeid','moe'],['dapper','moedig'],['somber','een beetje verdrietig'],['grappig','om te lachen'],['jaloers','iets willen wat een ander heeft'],['onzin','iets wat niet waar of niet logisch is'],['de oorzaak','waardoor iets gebeurt'],['het gevolg','wat er gebeurt door iets anders'],['de mening','wat iemand vindt'],['het feit','iets wat echt waar is'],['de hoofdstad','de belangrijkste stad van een land'],['de grens','de lijn tussen twee landen'],['het product','iets wat gemaakt is om te verkopen'],['de oplossing','het antwoord op een probleem'],['de regel','een afspraak waar je je aan houdt'],['de uitvinding','iets nieuws wat iemand heeft bedacht'],['de bewoner','iemand die ergens woont'],['het voorstel','een idee dat je aan anderen geeft'],['de afspraak','iets wat je samen hebt besloten'],['het verschil','waarin twee dingen niet gelijk zijn'],['de voorraad','wat je nog over hebt om te gebruiken'],['de toeschouwer','iemand die kijkt naar een wedstrijd of show'],['de buurt','de straten om je huis heen'],['het onderzoek','goed uitzoeken hoe iets zit'],['de omgeving','alles wat om je heen is'],['de overwinning','het winnen van een wedstrijd'],['het gebouw','een huis, school of kantoor'],['de vergadering','een overleg met een groep mensen'],['vergelijken','kijken waarin dingen gelijk of anders zijn'],['beweren','zeggen dat iets zo is'],['vermijden','ergens uit de buurt blijven'],['bevestigen','zeggen dat iets klopt'],['verzinnen','iets bedenken wat niet echt is'],['overleggen','samen praten om een besluit te nemen'],['herkennen','weten wie of wat het is omdat je het al eens zag'],['verspillen','iets weggooien of gebruiken zonder dat het nodig is'],['beschermen','zorgen dat er niets ergs gebeurt'],['vervangen','iets anders in de plaats zetten'],['bewaren','iets houden voor later'],['verbieden','zeggen dat iets niet mag'],['toestaan','zeggen dat iets wel mag'],['ontsnappen','wegkomen terwijl dat niet mocht'],['schatten','ongeveer uitrekenen of raden'],['verklaren','uitleggen waarom iets zo is'],['uitstellen','iets later doen dan gepland'],['opruimen','alles weer op zijn plek leggen'],['mopperen','klagen op een zeurende manier'],['fluisteren','heel zacht praten']];
const UITDR=[['met de deur in huis vallen','meteen zeggen waar het om gaat'],['de knoop doorhakken','een besluit nemen'],['een oogje in het zeil houden','opletten'],['iemand in de maling nemen','iemand voor de gek houden'],['de kat uit de boom kijken','eerst afwachten wat er gebeurt'],['tussen de regels door lezen','begrijpen wat er niet letterlijk staat'],['door de mand vallen','betrapt worden op een leugen'],['zijn hand overspelen','te veel willen en daardoor alles verliezen'],['een appeltje te schillen hebben','nog iets uit te praten hebben'],['iets onder de knie hebben','iets goed kunnen'],['op hoge poten','boos en veeleisend'],['uit de lucht vallen','van niets weten'],['de kogel is door de kerk','het besluit is genomen'],['een gat in de lucht springen','heel blij zijn'],['voor spek en bonen meedoen','meedoen zonder dat het telt'],['iemand de les lezen','iemand flink toespreken'],['het hoofd koel houden','rustig blijven'],['iets aan de grote klok hangen','iets aan iedereen vertellen'],['hij is zo gek als een deur','hij doet heel raar'],['twee vliegen in één klap slaan','twee dingen tegelijk bereiken']];
WS.push(...[["aanzienlijk", "flink, behoorlijk groot"], ["beweren", "zeggen dat iets zo is"], ["bezitten", "iets hebben dat van jou is"], ["breekbaar", "gemakkelijk stuk te maken"], ["dapper", "niet bang"], ["dringend", "heel snel nodig"], ["drukte", "veel mensen en beweging"], ["enorm", "heel erg groot"], ["fel", "heel sterk"], ["gebruikelijk", "wat meestal gebeurt"], ["gewoonte", "iets wat je vaak doet"], ["gezond", "goed voor je lichaam"], ["handig", "makkelijk in het gebruik"], ["heerlijk", "erg lekker of fijn"], ["hoffelijk", "beleefd en netjes"], ["inspannend", "veel moeite kostend"], ["jaloers", "boos omdat een ander iets heeft"], ["kalm", "rustig"], ["kostbaar", "veel waard"], ["kwetsbaar", "gemakkelijk te raken of te kwetsen"], ["luidruchtig", "veel lawaai makend"], ["mager", "erg dun"], ["mysterieus", "vol geheimen"], ["nuttig", "bruikbaar"], ["omstandigheid", "de situatie waarin je zit"], ["onmisbaar", "je kunt niet zonder"], ["onschuldig", "zonder schuld"], ["ontdekken", "iets nieuws vinden"], ["opluchting", "blij gevoel dat iets voorbij is"], ["overleggen", "samen praten over een besluit"], ["plechtig", "serieus en feestelijk"], ["schaars", "weinig te krijgen"], ["schuchter", "verlegen"], ["sprakeloos", "geen woorden meer hebben"], ["stoer", "flink en stoutmoedig"], ["tevergeefs", "zonder resultaat"], ["trots", "blij over wat je hebt gedaan"], ["uitstekend", "heel erg goed"], ["uitzonderlijk", "bijzonder, niet gewoon"], ["vermoeid", "moe"], ["verrassing", "iets wat je niet verwacht"], ["verwachten", "denken dat iets gaat gebeuren"], ["volhouden", "niet opgeven"], ["voorspellen", "zeggen wat er gaat gebeuren"], ["waardevol", "veel waard"], ["weigeren", "nee zeggen"], ["wijs", "verstandig"], ["zelfstandig", "dingen alleen kunnen"], ["zorgzaam", "goed voor anderen zorgen"], ["zuinig", "niet te veel gebruiken"], ["aandachtig", "goed opletten"], ["afwezig", "er niet zijn"], ["aanwezig", "er wel zijn"], ["bedoelen", "willen zeggen"], ["bedreigen", "dreigen met iets ergs"], ["beloven", "zeggen dat je iets zeker gaat doen"], ["bewonderen", "iets heel mooi of knap vinden"], ["controleren", "nakijken of het klopt"], ["dromerig", "met je gedachten ergens anders"], ["eenzaam", "alleen en verdrietig"], ["gastvrij", "vriendelijk voor bezoekers"], ["gehoorzaam", "doen wat gezegd wordt"], ["gespannen", "nerveus voor iets wat komt"], ["hulpvaardig", "graag helpen"], ["kieskeurig", "niet alles lekker vinden"], ["lastig", "moeilijk of vervelend"], ["opmerkzaam", "veel zien"], ["ruzie", "boos op elkaar zijn"], ["spaarzaam", "weinig uitgeven"], ["stipt", "precies op tijd"], ["talrijk", "in grote aantallen"], ["teleurgesteld", "verdrietig omdat het anders ging dan je hoopte"], ["verzamelen", "bij elkaar brengen"], ["aanmoedigen", "iemand hoop en moed geven"], ["uitnodigen", "vragen of iemand komt"], ["ontbreken", "er niet bij zijn"], ["verbergen", "zorgen dat niemand het ziet"], ["vermijden", "er bewust uit de buurt blijven"], ["vergelijken", "kijken wat hetzelfde en anders is"], ["beschrijven", "vertellen hoe iets eruitziet"], ["verdwijnen", "weg gaan en niet meer te zien zijn"], ["onderzoeken", "goed uitzoeken hoe iets zit"], ["oplossen", "een antwoord vinden op een probleem"]].filter(p=>!WS.some(w=>w[0]===p[0])));
  const SYN=[["mooi", "prachtig"], ["groot", "enorm"], ["snel", "vlug"], ["boos", "kwaad"], ["blij", "vrolijk"], ["raar", "vreemd"], ["moe", "vermoeid"], ["stil", "rustig"], ["bang", "angstig"], ["slim", "verstandig"], ["beginnen", "starten"], ["stoppen", "ophouden"], ["kijken", "bekijken"], ["praten", "spreken"], ["rennen", "hardlopen"], ["huilen", "wenen"], ["kopen", "aanschaffen"], ["helpen", "bijstaan"], ["vragen", "informeren"], ["gooien", "werpen"], ["pakken", "grijpen"], ["lopen", "wandelen"], ["eten", "nuttigen"], ["huis", "woning"], ["auto", "wagen"], ["kind", "jongere"], ["baan", "werk"], ["fout", "vergissing"], ["probleem", "moeilijkheid"], ["feest", "partij"], ["zeggen", "vertellen"], ["plotseling", "opeens"], ["vaak", "regelmatig"], ["soms", "af en toe"], ["altijd", "steeds"], ["bijna", "nagenoeg"], ["direct", "meteen"], ["waarschijnlijk", "vermoedelijk"], ["moeilijk", "lastig"], ["makkelijk", "eenvoudig"], ["dik", "zwaar"], ["dun", "mager"], ["netjes", "keurig"], ["vies", "smerig"], ["lawaai", "herrie"], ["kleren", "kleding"], ["geld", "centen"], ["vriend", "maat"], ["dapper", "moedig"], ["ruzie", "twist"]],TEG=[["groot", "klein"], ["dik", "dun"], ["warm", "koud"], ["snel", "langzaam"], ["hoog", "laag"], ["licht", "donker"], ["rijk", "arm"], ["sterk", "zwak"], ["hard", "zacht"], ["nat", "droog"], ["vol", "leeg"], ["vroeg", "laat"], ["dichtbij", "ver"], ["begin", "einde"], ["vriend", "vijand"], ["winnen", "verliezen"], ["vragen", "antwoorden"], ["makkelijk", "moeilijk"], ["jong", "oud"], ["schoon", "vuil"], ["nieuw", "oud"], ["binnen", "buiten"], ["open", "dicht"], ["blij", "verdrietig"], ["lang", "kort"], ["breed", "smal"], ["diep", "ondiep"], ["zwaar", "licht"], ["aanwezig", "afwezig"], ["alles", "niets"], ["altijd", "nooit"], ["meer", "minder"], ["eerst", "laatst"], ["boven", "onder"], ["voor", "achter"], ["links", "rechts"], ["gelijk", "ongelijk"], ["waar", "onwaar"], ["mogelijk", "onmogelijk"], ["bekend", "onbekend"], ["eerlijk", "oneerlijk"], ["gezond", "ziek"], ["dapper", "laf"], ["vrolijk", "somber"], ["zuinig", "verkwistend"]];
  const synQ=()=>{const [w,s]=pick(SYN);const f=shuf(SYN.filter(x=>x[1]!==s&&x[0]!==w)).slice(0,3).map(x=>x[1]);const t=Math.random()<.5;return t?['woordenschat',`Welk woord betekent ongeveer hetzelfde als "${w}"?`,[s,...f],`"${cap(w)}" en "${s}" betekenen ongeveer hetzelfde.`]:['woordenschat',`Welk woord past het best bij "${s}"?`,[w,...shuf(SYN.filter(x=>x[0]!==w&&x[1]!==s)).slice(0,3).map(x=>x[0])],`"${cap(s)}" en "${w}" betekenen ongeveer hetzelfde.`]};
  const tegQ=()=>{const [w,t]=pick(TEG);const flip=Math.random()<.5,a=flip?w:t,b=flip?t:w;const f=shuf([...new Set(TEG.flat())].filter(x=>x!==a&&x!==b&&!TEG.some(p=>p.includes(a)&&p.includes(x)))).slice(0,3);return['woordenschat',`Wat is het tegenovergestelde van "${b}"?`,[a,...f],`Het tegenovergestelde van "${b}" is "${a}".`]};
  function woordQ(){
  if(LV>1&&Math.random()<.3){const [u,b]=pick(UITDR);const f=[...new Set(shuf(UITDR.filter(x=>x[1]!==b)).map(x=>x[1]))].slice(0,3);return['woordenschat',`Wat betekent "${u}"?`,[b,...f],`"${cap(u)}" betekent: ${b}.`]}
  const [w,b]=pick(WS);const f=[...new Set(shuf(WS.filter(x=>x[1]!==b)).map(x=>x[1]))].slice(0,3);
  return['woordenschat',`Wat betekent "${w}"?`,[b,...f],`"${cap(w)}" betekent: ${b}.`];
}
// grammatica: zinnen uit losse delen
const GO=[['de juf','De juf'],['mijn zus','Mijn zus'],['mijn broer','Mijn broer'],['de bakker','De bakker'],['Tim','Tim'],['het kleine meisje','Het kleine meisje'],['mijn oude opa','Mijn oude opa'],['de nieuwe buurman','De nieuwe buurman']];
const GV=[['leest','een spannend boek','spannend'],['eet','een rode appel','rode'],['bouwt','een grote hut','grote'],['koopt','nieuwe schoenen','nieuwe'],['schrijft','een lange brief','lange'],['maakt','een mooie tekening','mooie'],['zoekt','de verloren sleutels','verloren'],['verft','het houten hek','houten'],['wast','de vieze auto','vieze']];
const GB=['in de tuin','na school','op zaterdag','in de keuken','met een vriend','elke ochtend'];
function grammaticaQ(){
  const [o,O]=pick(GO);const [pv,lv,adj]=pick(GV);const b=pick(GB);const inv=Math.random()<.4;
  const zin=inv?`${cap(b)} ${pv} ${o} ${lv}.`:`${O} ${pv} ${b} ${lv}.`;
  const parts=[pv,O.replace(/^./,c=>inv?c.toLowerCase():c),lv,b];const oo=inv?o:O;
  const k=pick(['pv','pv','ond','lv','bn']);
  if(k==='pv')return['grammatica',`Wat is de persoonsvorm in: "${zin}"`,[pv,oo,lv,b],`Maak er een vraag van: ${cap(pv)} ${o} ${lv}? Het woord dat dan vooraan staat, is de persoonsvorm: ${pv}.`];
  if(k==='ond')return['grammatica',`Wat is het onderwerp in: "${zin}"`,[oo,pv,lv,b],`Wie of wat ${pv} er? ${cap(o)}. Dat is het onderwerp.`];
  if(k==='lv')return['grammatica',`Wat is het lijdend voorwerp in: "${zin}"`,[lv,oo,pv,b],`Vraag: wie of wat ${pv} ${o}? ${cap(lv)}. Dat is het lijdend voorwerp.`];
  const zn=lv.split(' ').pop();return['grammatica',`Welk woord is een bijvoeglijk naamwoord in: "${zin}"`,[adj,pv,zn,b.split(' ').pop()],`Een bijvoeglijk naamwoord zegt iets over een zelfstandig naamwoord. ${cap(adj)} zegt iets over ${zn}.`];
}
// leestekens
const LN=['Lisa','Daan','Noor','Milan','Fatima','Sem'],LS=['Utrecht','Maastricht','Groningen','Antwerpen','Parijs','Berlijn'],LD=['maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'],LM=['januari','maart','mei','juli','oktober'];
const LO=[['appels','peren','bananen'],['een jas','een muts','handschoenen'],['brood','kaas','melk'],['een pen','een liniaal','een gum'],['de tent','de slaapzak','een zaklamp']];
function leestekenQ(){
  const k=pick(['hl','hl','som','zei','vraag']);const n=pick(LN),s=pick(LS),d=pick(LD),m=pick(LM);
  if(k==='hl'){const day=rnd(2,28);const a=`Op ${d} ${day} ${m} gaat ${n} naar ${s}.`;return['leestekens','Welke zin is goed geschreven?',[a,`Op ${cap(d)} ${day} ${cap(m)} gaat ${n} naar ${s}.`,`Op ${d} ${day} ${m} gaat ${n} naar ${s.toLowerCase()}.`,`op ${d} ${day} ${m} gaat ${n.toLowerCase()} naar ${s}.`],'Namen van mensen en plaatsen krijgen een hoofdletter. Dagen en maanden niet. En een zin begint met een hoofdletter.']}
  if(k==='som'){const [x,y,z]=pick(LO);return['leestekens','Welke zin is goed?',[`Ik neem ${x}, ${y} en ${z} mee.`,`Ik neem ${x}, ${y}, en ${z} mee.`,`Ik neem ${x} ${y} en ${z} mee.`,`Ik neem, ${x}, ${y} en ${z} mee.`],'Bij een opsomming zet je komma\'s tussen de dingen. Voor "en" komt geen komma.']}
  if(k==='zei'){const zin=pick(['Ga je mee naar buiten?','Ik heb honger.','Waar is mijn tas?','Wat een mooie dag!']);const z2=zin.toLowerCase();return['leestekens','Welke zin is goed?',[`${n} zei: "${zin}"`,`${n} zei "${z2}"`,`${n} zei: ${zin}`,`${n} zei, "${zin.slice(0,-1)}"`],'Na "zei" komt een dubbele punt. Wat iemand zegt, zet je tussen aanhalingstekens en begint met een hoofdletter.']}
  const q=pick([['Hoe laat begint de film','?'],['Wat een spannende wedstrijd','!'],['Morgen gaan we naar opa','.'],['Heb jij mijn gum gezien','?'],['Pas op, de vloer is glad','!']]);const a=q[0]+q[1];const f=['?','!','.'].filter(x=>x!==q[1]).map(x=>q[0]+x);return['leestekens','Welk leesteken hoort aan het eind?',[a,...f,q[0].toLowerCase()+q[1]],q[1]==='?'?'Het is een vraag, dus een vraagteken.':q[1]==='!'?'Het is een uitroep of waarschuwing, dus een uitroepteken.':'Het is een gewone mededeling, dus een punt.']}
const TGEN={werkwoorden:wwVorm,spelling:()=>Math.random()<.25?vormQ():spellingQ(),woordenschat:()=>{const r=Math.random();return r<.25?synQ():r<.5?tegQ():woordQ()},grammatica:grammaticaQ,leestekens:leestekenQ};
function taalItem(skill){const pp=typeof P==='function'?P():null;if(!skill&&pp){const fc=focusOf(pp,TAALSK);if(fc.length)skill=pick(fc)}const sk=skill||pick(['werkwoorden','werkwoorden','spelling','spelling','woordenschat','grammatica','leestekens']);const g6=!!(pp&&pp.groep<=6);if(!g6&&TGEN[sk]&&Math.random()<.7){LV=pp?skLv(pp,sk):2;const t=TGEN[sk]();LV=2;if(t&&new Set(t[2]).size===4)return t}let pool=TAAL.filter(x=>!skill||x[0]===skill);if(g6){const q6=pool.filter(x=>x[5]==='g6');if(q6.length)pool=q6}else pool=pool.filter(x=>x[5]!=='g6');const P0=pool.length?pool:TAAL;return lvPick(P0,lvKeyT,pp?skLv(pp,sk):2)}

const UITLEG=TKC.uitleg;
for(const k in UITLEG){if(!SKILLNAME[k])SKILLNAME[k]=UITLEG[k].titel;if(!TIPS[k])TIPS[k]=UITLEG[k].ouder}
Object.assign(SUBNAME,{thema:'Maandthema',tafels:'Tafels',brugklas:'Brugklas',zomer:'Zomer',proef:'Proeftoets',instap:'Instaptoets'});
/* ---------- nieuwe vraagsoorten: plaatjes en doe-vragen ---------- */
const INK='#0E2A33',POND='#0B4A57',LILY='#17964A',SUN='#FFC531',CORAL='#FF5A36';
const svgWrap=(w,h,inner,cls='qimg')=>`<svg class="${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-hidden="true">${inner}</svg>`;
function clockSvg(h,m){const a=(m/60)*360,b=((h%12)/12)*360+m/2;let t='';for(let i=0;i<12;i++){const r=i*30*Math.PI/180;t+=`<line x1="${60+44*Math.sin(r)}" y1="${60-44*Math.cos(r)}" x2="${60+50*Math.sin(r)}" y2="${60-50*Math.cos(r)}" stroke="${INK}" stroke-width="${i%3?2:4}" stroke-linecap="round"/>`}
  return svgWrap(120,120,`<circle cx="60" cy="60" r="56" fill="#fff" stroke="${POND}" stroke-width="5"/>${t}<line x1="60" y1="60" x2="${60+26*Math.sin(b*Math.PI/180)}" y2="${60-26*Math.cos(b*Math.PI/180)}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><line x1="60" y1="60" x2="${60+40*Math.sin(a*Math.PI/180)}" y2="${60-40*Math.cos(a*Math.PI/180)}" stroke="${CORAL}" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="${INK}"/>`,'qimg clock')}
const tt=(h,m)=>String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');
function gridSvg(cells,n,size=22,color=LILY,mirror=null){let s='';for(let y=0;y<n;y++)for(let x=0;x<n;x++){const on=cells.some(c=>c[0]===x&&c[1]===y);s+=`<rect x="${x*size+2}" y="${y*size+2}" width="${size-2}" height="${size-2}" rx="3" fill="${on?color:'#F3EEE2'}"/>`}if(mirror==='v')s+=`<line x1="${n*size+3}" y1="0" x2="${n*size+3}" y2="${n*size+4}" stroke="${CORAL}" stroke-width="3" stroke-dasharray="5 4"/>`;return s}
Object.assign(GEN,{
 klok(){const pm=Math.random()<.5;const h=pm?rnd(1,9):rnd(7,10),m=pick([0,5,10,15,20,25,30,35,40,45,50,55]);const add=pick([0,0,15,25,40,50]);let tm=h*60+m+add;const H=Math.floor(tm/60)%12||12,M=tm%60;
const f=(hh,mm)=>tt(pm?(hh%12)+12:hh,mm);const a=f(H,M);
   const c=[f(H,(M+30)%60),f((M/5)||12,(H*5)%60),f(H%12+1,M),f(H,(M+5)%60),f(H===1?12:H-1,M)].filter(x=>x!==a);
   const q=add?`Kijk naar de klok. Het is ${pm?(h>=6?"'s avonds":"'s middags"):"'s ochtends"}. Hoe laat is het over ${add} minuten?`:`Kijk naar de klok. Het is ${pm?(h>=6?"'s avonds":"'s middags"):"'s ochtends"}. Hoe laat is het?`;
   const cs=new Set(c);while(cs.size<3){const x=f(rnd(1,12),pick([0,10,15,20,30,40,45,50]));if(x!==a)cs.add(x)}
   return{q,a,o:shuf([a,...shuf([...cs]).slice(0,3)]),u:`De korte wijzer wijst de uren aan, de lange wijzer de minuten.${add?' Tel er dan '+add+' minuten bij op.':''} Het is ${a}.`,svg:clockSvg(h,m),alt:`Een klok met wijzers. De korte wijzer staat ${m?'tussen de '+(h%12||12)+' en de '+((h%12)+1):'op de '+(h%12||12)}. De lange wijzer staat op de ${m/5||12}.`}},
 grafiek(){const lab=pick([['ma','di','wo','do','vr'],['groep 4','groep 5','groep 6','groep 7','groep 8'],['jan','feb','mrt','apr','mei']]);const v=lab.map(()=>rnd(2,12)*5);const ttl=pick(['Verkochte ijsjes','Kinderen op de fiets','Geleende boeken']);
   const mx=Math.max(...v);let bars='';v.forEach((x,i)=>{const h=x/60*110;bars+=`<rect x="${30+i*44}" y="${130-h}" width="30" height="${h}" rx="4" fill="${i%2?POND:LILY}"/><text x="${45+i*44}" y="146" font-size="11" text-anchor="middle" fill="${INK}">${lab[i]}</text>`});
   let axis='';for(let y=0;y<=60;y+=20){const yy=130-y/60*110;axis+=`<line x1="24" y1="${yy}" x2="250" y2="${yy}" stroke="#E7E1D3"/><text x="18" y="${yy+4}" font-size="10" text-anchor="end" fill="${INK}">${y}</text>`}
   const alt=`Een staafgrafiek: ${ttl}. ${lab.map((l,i)=>l+' '+v[i]).join(', ')}.`;    const svg=svgWrap(260,152,`<text x="130" y="12" font-size="12" font-weight="700" text-anchor="middle" fill="${INK}">${ttl}</text>${axis}${bars}`,'qimg chart');
   const k=pick(['max','diff','som']);
   if(k==='max'){const i=v.indexOf(mx);const a=lab[i];return{q:'Bij welke staaf is het aantal het hoogst?',a,o:shuf([a,...shuf(lab.filter(x=>x!==a)).slice(0,3)]),u:`De hoogste staaf hoort bij ${a}: ${mx}.`,svg,alt}}
   let i=rnd(0,4),j=(i+rnd(1,4))%5;if(k==='diff'){const a=Math.abs(v[i]-v[j]);const r=opts(a,[a+5,a+10,Math.max(5,a-5),v[i]+v[j]]);return{q:`Hoeveel is het verschil tussen ${lab[i]} en ${lab[j]}?`,a:String(r.a),o:r.o.map(String),u:`${lab[i]} is ${v[i]}, ${lab[j]} is ${v[j]}. Het verschil is ${a}.`,svg,alt}}
   const s=v.reduce((p,c)=>p+c,0);const r=opts(s,[s+10,s-10,s+5,mx*5]);return{q:'Hoeveel is het bij elkaar opgeteld?',a:String(r.a),o:r.o.map(String),u:`Tel alle staven op: ${v.join(' + ')} = ${s}.`,svg,alt}},
 spiegel(){const n=4;let cells;do{cells=[];const k=rnd(4,6);while(cells.length<k){const c=[rnd(0,n-1),rnd(0,n-1)];if(!cells.some(d=>d[0]===c[0]&&d[1]===c[1]))cells.push(c)}}while(JSON.stringify(cells.map(c=>[n-1-c[0],c[1]]).sort())===JSON.stringify(cells.slice().sort()));
   const mir=cells.map(c=>[n-1-c[0],c[1]]),flip=cells.map(c=>[c[0],n-1-c[1]]),rot=cells.map(c=>[n-1-c[1],c[0]]);
   const S=c=>svgWrap(92,92,gridSvg(c,n),'optimg');const key=c=>c.map(x=>x.join('')).sort().join('|');
   const uniq=[];[[mir,'A'],[cells,'B'],[flip,'C'],[rot,'D']].forEach(([c,k])=>{if(!uniq.some(u=>key(u[0])===key(c)))uniq.push([c,k])});if(uniq.length<4)return GEN.spiegel();
   const order=shuf(uniq);return{q:'Spiegel de figuur in de stippellijn. Welke figuur krijg je?',a:'A',o:order.map(x=>x[1]),oh:order.map(x=>S(x[0])),u:'Bij spiegelen klap je de figuur om over de lijn. Wat links dicht bij de lijn zit, komt rechts dicht bij de lijn.',svg:svgWrap(100,92,gridSvg(cells,n,22,LILY,'v')),alt:`Een rooster van ${n} bij ${n} vakjes met rechts een stippellijn. Gekleurd zijn: ${cells.slice().sort((a,b)=>a[1]-b[1]||a[0]-b[0]).map(c=>'rij '+(c[1]+1)+' vakje '+(c[0]+1)).join(', ')}.`}},
 blokken(){const w=rnd(2,3),d=rnd(2,3);const g=[];let s=0;for(let y=0;y<d;y++){const row=[];for(let x=0;x<w;x++){const v=rnd(0,3);row.push(v);s+=v}g.push(row)}if(s<3)return GEN.blokken();
   let cells='';g.forEach((row,y)=>row.forEach((v,x)=>{cells+=`<rect x="${x*40+2}" y="${y*40+2}" width="38" height="38" rx="4" fill="${v?'#E3F4EA':'#F3EEE2'}" stroke="${LILY}" stroke-width="2"/><text x="${x*40+21}" y="${y*40+28}" font-size="18" font-weight="800" text-anchor="middle" fill="${INK}">${v}</text>`}));
   const r=opts(s,[s+1,s-1,s+2,w*d]);return{q:'Dit is een bovenaanzicht van een blokkenbouwsel. Het getal zegt hoeveel blokjes er op elkaar staan. Hoeveel blokjes zijn het samen?',a:String(r.a),o:r.o.map(String),u:`Tel alle getallen op: ${g.flat().join(' + ')} = ${s}.`,svg:svgWrap(w*40+4,d*40+4,cells),alt:`Een plattegrond van een blokkenbouwsel. In elk vakje staat hoeveel blokken er op elkaar staan. ${g.map((r,i)=>'Rij '+(i+1)+': '+r.join(', ')).join('. ')}.`}},
 vooraanzicht(){const w=3,d=2;const g=[[rnd(0,3),rnd(1,3),rnd(0,3)],[rnd(0,3),rnd(0,3),rnd(1,3)]];
   let cells='';g.forEach((row,y)=>row.forEach((v,x)=>{cells+=`<rect x="${x*40+2}" y="${y*40+2}" width="38" height="38" rx="4" fill="${v?'#E3F4EA':'#F3EEE2'}" stroke="${LILY}" stroke-width="2"/><text x="${x*40+21}" y="${y*40+28}" font-size="18" font-weight="800" text-anchor="middle" fill="${INK}">${v}</text>`}));
   cells+=`<text x="62" y="102" font-size="11" text-anchor="middle" fill="${INK}">voorkant</text><path d="M62 106 l-6 8 h12z" fill="${CORAL}"/>`;
   const front=[0,1,2].map(x=>Math.max(g[0][x],g[1][x]));const col=h=>{let s='';h.forEach((v,x)=>{for(let k=0;k<v;k++)s+=`<rect x="${x*22+2}" y="${68-(k+1)*22}" width="20" height="20" rx="3" fill="${POND}"/>`});return svgWrap(70,70,s,'optimg')};
   const variants=[[front,'A'],[g[0],'B'],[g[1],'C'],[front.slice().reverse(),'D'],[front.map(v=>Math.min(3,v+1)),'E']];const uniq=[];variants.forEach(([h,k])=>{if(!uniq.some(u=>u[0].join()===h.join()))uniq.push([h,k])});if(uniq.length<4)return GEN.vooraanzicht();
   const order=shuf(uniq.slice(0,4));return{q:'Dit is het bovenaanzicht van een blokkenbouwsel. Hoe ziet het eruit als je van voren kijkt?',a:'A',o:order.map(x=>x[1]),oh:order.map(x=>col(x[0])),u:'Van voren zie je per kolom de hoogste stapel. Kijk dus per kolom welk getal het grootst is.',svg:svgWrap(124,118,cells),alt:`Een plattegrond van een blokkenbouwsel, van boven gezien. ${g.map((r,i)=>'Rij '+(i+1)+': '+r.join(', ')).join('. ')}. Je kijkt van voren, tegen de onderste rij aan.`}},
 kaart(){const P=[['de kerk','⛪'],['de school','🏫'],['de molen','🌬️'],['het station','🚉'],['het zwembad','🏊'],['de bakker','🥖']];const L='ABCDE';const pts=shuf(P).slice(0,4).map(p=>({p,x:rnd(0,4),y:rnd(0,3)}));const seen=new Set();for(const t of pts){while(seen.has(t.x+','+t.y)){t.x=rnd(0,4);t.y=rnd(0,3)}seen.add(t.x+','+t.y)}
   let s='';for(let x=0;x<5;x++)s+=`<text x="${34+x*40}" y="12" font-size="12" font-weight="800" text-anchor="middle" fill="${INK}">${L[x]}</text>`;for(let y=0;y<4;y++)s+=`<text x="7" y="${38+y*36}" font-size="12" font-weight="800" fill="${INK}">${y+1}</text>`;
   for(let y=0;y<4;y++)for(let x=0;x<5;x++)s+=`<rect x="${14+x*40}" y="${18+y*36}" width="40" height="36" fill="#EAF6EF" stroke="#BFDCC9"/>`;
   pts.forEach(t=>s+=`<text x="${34+t.x*40}" y="${44+t.y*36}" font-size="20" text-anchor="middle">${t.p[1]}</text>`);
   const t=pick(pts);const a=L[t.x]+(t.y+1);const c=new Set();while(c.size<3){const v=L[rnd(0,4)]+rnd(1,4);if(v!==a)c.add(v)}c.delete(a);const alt=(t.y+1)+L[t.x];
   return{q:`Op de kaart staan vakken met een letter en een cijfer. In welk vak staat ${t.p[0]}?`,a,o:shuf([a,...[...c].slice(0,3)]),u:`Zoek eerst de kolom (letter) en dan de rij (cijfer). ${t.p[0][0].toUpperCase()+t.p[0].slice(1)} staat in vak ${a}.`,svg:svgWrap(220,166,s,'qimg map'),alt:`Een kaart met kolommen A tot en met E en rijen 1 tot en met 4. ${pts.map(t=>t.p[0]+' in vak '+L[t.x]+(t.y+1)).join(', ')}.`}},
 getallenlijn(){const mode=pick(LV<=1?['heel']:LV==2?['heel','komma','breuk']:['komma','breuk']);let min,max,target,label,step;
   if(mode==='heel'){min=0;max=pick([100,200,1000]);step=max/20;target=step*rnd(1,19);label=String(target)}
   else if(mode==='komma'){min=pick([0,1,2]);max=min+1;step=.05;target=Math.round((min+rnd(1,19)*.05)*100)/100;label=nl(target)}
   else{min=0;max=1;const d=pick([4,5,8,10]);const n=rnd(1,d-1);step=1/(d*2);target=n/d;label=`${n}/${d}`}
   return{kind:'lijn',q:`Sleep het bolletje naar ${label} op de getallenlijn.`,a:label,o:[label],min,max,target,step,u:`${label} ligt ${target>(min+max)/2?'voorbij':'voor'} het midden van ${typeof min==='number'?nl(min):min} en ${nl(max)}.`}},
 ordenen(){const mode=pick(['komma','breuk','groot']);let items;
   if(mode==='komma'){const s=new Set();while(s.size<4)s.add(Math.round(rnd(10,99)/(Math.random()<.5?10:100)*100)/100);items=[...s].sort((a,b)=>a-b).map(nl)}
   else if(mode==='breuk'){const f=shuf([[1,2],[1,3],[1,4],[3,4],[2,3],[1,5],[2,5],[3,5],[1,8],[5,8]]).slice(0,4);const u=[];f.forEach(x=>{if(!u.some(y=>y[0]/y[1]===x[0]/x[1]))u.push(x)});if(u.length<4)return GEN.ordenen();items=u.sort((a,b)=>a[0]/a[1]-b[0]/b[1]).map(x=>x[0]+'/'+x[1])}
   else{const s=new Set();while(s.size<4)s.add(rnd(1000,99999));items=[...s].sort((a,b)=>a-b).map(x=>x.toLocaleString('nl-NL'))}
   return{kind:'volgorde',q:'Tik de getallen aan van klein naar groot.',a:items.join(' < '),o:[items.join(' < ')],items,u:`Van klein naar groot: ${items.join(' < ')}.`}}
});
Object.assign(SKILLNAME,{klok:'Klokkijken',grafiek:'Grafieken lezen',spiegel:'Spiegelen',blokken:'Blokkenbouwsels',vooraanzicht:'Aanzichten',kaart:'Kaartlezen',getallenlijn:'Getallenlijn',ordenen:'Getallen ordenen',pizza:'Breuken tekenen'});
Object.assign(TIPS,{klok:'Laat je kind op een klok met wijzers zeggen hoe laat het is, en hoe laat het over een kwartier is.',grafiek:'Bekijk samen een grafiek in de krant of op het weerbericht en stel er vragen over.',spiegel:'Teken een half figuurtje op ruitjespapier en laat je kind de andere helft spiegelen.',blokken:'Bouw met blokjes of Lego een torentje en tel samen hoeveel blokjes het zijn.',vooraanzicht:'Bouw iets met blokjes en vraag: wat zie je als je er recht van voren naar kijkt?',kaart:'Zoek samen op een plattegrond een straat op met de letters en cijfers langs de rand.',getallenlijn:'Teken een lijn van 0 tot 1 en laat je kind 0,5 en 0,25 aanwijzen.',ordenen:'Schrijf vier prijzen op briefjes en laat je kind ze op volgorde leggen.'});
/* nieuwe opdrachten met plaatjes */
const eurC=c=>'€ '+(c/100).toFixed(2).replace('.',',');
const ptsArc=(cx,cy,r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
GEN.taartdiagram=function(){const lab=pick([['voetbal','zwemmen','dansen','tennis'],['appel','banaan','druiven','peer'],['rood','blauw','groen','geel']]);const pc=pick([[40,25,20,15],[50,25,15,10],[30,30,25,15],[45,25,20,10],[35,30,20,15]]);const N=pick([40,60,80,100,120]);const kl=[LILY,POND,SUN,CORAL];let a0=-Math.PI/2,sl='',lg='';
 pc.forEach((p,i)=>{const a1=a0+p/100*Math.PI*2,[x0,y0]=ptsArc(70,70,60,a0),[x1,y1]=ptsArc(70,70,60,a1),[mx,my]=ptsArc(70,70,38,(a0+a1)/2);sl+=`<path d="M70 70L${x0.toFixed(1)} ${y0.toFixed(1)}A60 60 0 ${p>50?1:0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="${kl[i]}" stroke="#fff" stroke-width="2"/><text x="${mx.toFixed(1)}" y="${(my+4).toFixed(1)}" font-size="12" font-weight="800" text-anchor="middle" fill="${i===2?INK:'#fff'}">${p}%</text>`;lg+=`<rect x="150" y="${24+i*26}" width="14" height="14" rx="3" fill="${kl[i]}"/><text x="170" y="${35+i*26}" font-size="12" font-weight="700" fill="${INK}">${lab[i]}</text>`;a0=a1});
 const i=rnd(0,3);const svg=svgWrap(250,140,sl+lg,'qimg chart');const alt=`Een taartdiagram: ${lab.map((l,k)=>l+' '+pc[k]+' procent').join(', ')}.`;
 if(Math.random()<.5){const a=pc[i];const r=opts(a,[a+5,a-5,a+10,100-a]);return{q:`Hoeveel procent van de kinderen kiest ${lab[i]}?`,a:String(r.a),o:r.o.map(String),u:`Kijk bij ${lab[i]}: dat is ${a}%.`,svg,alt}}
 const a=N*pc[i]/100;const r=opts(a,[a+5,a-5,a*2,N-a]);return{q:`Er zijn ${N} kinderen. Hoeveel kinderen kiezen ${lab[i]}?`,a:String(r.a),o:r.o.map(String),u:`${lab[i]} is ${pc[i]}% van ${N}. ${pc[i]}% van ${N} is ${a}.`,svg,alt}};
GEN.thermometer=function(){const t=pick([-8,-6,-4,-2,0,2,4,6,8,10,12,14,16,18,20,22,24]);const lo=-10,hi=30,y=v=>150-(v-lo)/(hi-lo)*130;let tk='';for(let v=lo;v<=hi;v+=5){tk+=`<line x1="52" y1="${y(v)}" x2="${v%10===0?66:60}" y2="${y(v)}" stroke="${INK}" stroke-width="2"/>${v%10===0?`<text x="74" y="${y(v)+4}" font-size="11" font-weight="700" fill="${INK}">${v}</text>`:''}`}
 const svg=svgWrap(130,185,`<rect x="34" y="14" width="16" height="140" rx="8" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="42" cy="162" r="14" fill="${CORAL}" stroke="${INK}" stroke-width="2.5"/><rect x="38.5" y="${y(t)}" width="7" height="${158-y(t)}" fill="${CORAL}"/>${tk}`,'qimg');const alt=`Een thermometer die ${t} graden aanwijst.`;
 if(Math.random()<.55){const r=opts(t+20,[t+22,t+18,t+19,t+21],x=>String(x-20));const a=String(t);const o=shuf([a,...[t+2,t-2,t+5,t-5].filter(x=>x!==t).slice(0,3).map(String)]);return{q:'Hoeveel graden wijst de thermometer aan?',a,o,u:`Kijk waar de rode streep eindigt: bij ${t} graden.`,svg,alt}}
 const d=pick([3,4,5,6,8,10]);const a=String(t+d);const o=shuf([a,String(t-d),String(t+d+2),String(d)]);return{q:`De thermometer wijst nu ${t} graden aan. Het wordt ${d} graden warmer. Hoeveel graden is het dan?`,a,o:[...new Set(o)].length<4?shuf([a,String(t-d),String(t+d+1),String(t+d-1)]):o,u:`${t} + ${d} = ${t+d}.`,svg,alt}};
GEN.liniaal=function(){const s=rnd(0,5),l=rnd(3,9),e=s+l;let tk='';for(let i=0;i<=15;i++){tk+=`<line x1="${15+i*16}" y1="22" x2="${15+i*16}" y2="${i%5===0?42:34}" stroke="${INK}" stroke-width="2"/><text x="${15+i*16}" y="56" font-size="11" font-weight="700" text-anchor="middle" fill="${INK}">${i}</text>`}
 const svg=svgWrap(270,100,`<rect x="6" y="22" width="258" height="42" rx="5" fill="#FFE9A8" stroke="${INK}" stroke-width="1.5"/>${tk}<rect x="${15+s*16}" y="72" width="${l*16}" height="14" rx="3" fill="${LILY}"/><path d="M${15+e*16} 72l9 7-9 7z" fill="${LILY}"/>`,'qimg');const alt=`Een liniaal met een potlood van ${s} tot ${e} centimeter.`;
 if(s===0){const r=opts(l,[l+1,l-1,l+2,l*2]);return{q:'Hoe lang is het potlood in centimeters?',a:String(r.a),o:r.o.map(String),u:`Het potlood begint bij 0 en eindigt bij ${e}. Het is ${l} cm lang.`,svg,alt}}
 const r=opts(l,[e,s,l+1,l-1]);return{q:'Het potlood begint niet bij 0. Hoe lang is het potlood in centimeters?',a:String(r.a),o:r.o.map(String),u:`Het begint bij ${s} en eindigt bij ${e}. ${e} - ${s} = ${l} cm.`,svg,alt}};
GEN.munten=function(){const kinds=[[200,'2'],[100,'1'],[50,'50'],[20,'20'],[10,'10']];const cnt=kinds.map(()=>rnd(0,3));if(cnt.every(c=>!c))cnt[1]=2;const tot=cnt.reduce((s,c,i)=>s+c*kinds[i][0],0);let x=10,sv='';kinds.forEach(([v,t],i)=>{for(let k=0;k<cnt[i];k++){const big=v>=100;sv+=`<circle cx="${x+16}" cy="${big?28:28}" r="${big?17:v===50?15:v===20?13:11}" fill="${big?'#E5C25C':'#D6A63A'}" stroke="#A8791A" stroke-width="2"/><text x="${x+16}" y="33" font-size="${big?13:11}" font-weight="800" text-anchor="middle" fill="#6B4A06">${t}</text>`;x+=36}});
 const w=Math.max(260,x+12);const svg=svgWrap(w,58,sv,'qimg');const alt='Munten: '+kinds.map(([v],i)=>cnt[i]?cnt[i]+' van '+eurC(v):'').filter(Boolean).join(', ')+'.';
 const c=[tot+50,tot-50,tot+100,tot+10,Math.max(10,tot-20)].filter(v=>v!==tot&&v>0);const o=shuf([eurC(tot),...shuf(c).slice(0,3).map(eur)]);return{q:'Hoeveel geld is dit samen? (de munten zonder euroteken zijn centen, 1 en 2 zijn euro’s)',a:eurC(tot),o,u:`Tel op: ${kinds.map(([v],i)=>cnt[i]?cnt[i]+' × '+eurC(v):'').filter(Boolean).join(' + ')} = ${eurC(tot)}.`,svg,alt}};
GEN.breukplaatje=function(){const d=pick([4,5,6,8,10]);const n=rnd(1,d-1);let sv='';for(let i=0;i<d;i++)sv+=`<rect x="${10+i*(240/d)}" y="14" width="${240/d}" height="46" fill="${i<n?LILY:'#fff'}" stroke="${INK}" stroke-width="2"/>`;const svg=svgWrap(260,74,sv,'qimg');const a=`${n}/${d}`;const c=[`${d-n}/${d}`,`${n}/${d+1}`,`${n+1}/${d}`,`${d}/${n}`,`${n}/${d-1}`].filter(x=>x!==a);const o=shuf([a,...[...new Set(c)].slice(0,3)]);return{q:'Welk deel van het plaatje is groen?',a,o,u:`Er zijn ${d} gelijke stukjes. ${n} stukjes zijn groen. Dat is ${n}/${d}.`,svg,alt:`Een balk in ${d} gelijke stukjes. ${n} stukjes zijn groen.`}};
GEN.omtrekraster=function(){const w=rnd(3,8),h=rnd(2,5);let g='';for(let i=0;i<=w;i++)g+=`<line x1="${20+i*24}" y1="20" x2="${20+i*24}" y2="${20+h*24}" stroke="#E7E1D3"/>`;for(let j=0;j<=h;j++)g+=`<line x1="20" y1="${20+j*24}" x2="${20+w*24}" y2="${20+j*24}" stroke="#E7E1D3"/>`;
 const svg=svgWrap(w*24+70,h*24+50,`${g}<rect x="20" y="20" width="${w*24}" height="${h*24}" fill="rgba(47,196,104,.25)" stroke="${LILY}" stroke-width="3"/><text x="${20+w*12}" y="14" font-size="12" font-weight="800" text-anchor="middle" fill="${INK}">${w} cm</text><text x="${w*24+44}" y="${24+h*12}" font-size="12" font-weight="800" text-anchor="middle" fill="${INK}">${h} cm</text>`,'qimg');const alt=`Een rechthoek van ${w} bij ${h} centimeter op ruitjespapier.`;
 if(Math.random()<.5){const a=2*(w+h);const r=opts(a,[w*h,a+2,a-2,w+h]);return{q:'Wat is de omtrek van deze rechthoek in centimeters?',a:String(r.a),o:r.o.map(String),u:`Omtrek: ${w} + ${h} + ${w} + ${h} = ${a} cm.`,svg,alt}}
 const a=w*h;const r=opts(a,[2*(w+h),a+w,a-h,a+2]);return{q:'Wat is de oppervlakte van deze rechthoek in vierkante centimeters?',a:String(r.a),o:r.o.map(String),u:`Oppervlakte: ${w} × ${h} = ${a} vierkante cm.`,svg,alt}};
GEN.maatbeker=function(){const v=rnd(2,18)*50;const y=ml=>150-ml/1000*130;let tk='';for(let m=0;m<=1000;m+=100)tk+=`<line x1="${m%500===0?56:62}" y1="${y(m)}" x2="70" y2="${y(m)}" stroke="${INK}" stroke-width="2"/>${m%500===0?`<text x="50" y="${y(m)+4}" font-size="11" font-weight="700" text-anchor="end" fill="${INK}">${m}</text>`:''}`;
 const svg=svgWrap(144,170,`<path d="M70 14v136a8 8 0 0 0 8 8h46a8 8 0 0 0 8-8V14z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><rect x="72" y="${y(v)}" width="58" height="${150-y(v)}" fill="#7EC8FF"/>${tk}`,'qimg');const alt=`Een maatbeker met ${v} milliliter water.`;
 const o=shuf([String(v),...[v+50,v-50,v+100,v-100].filter(x=>x>0&&x!==v).slice(0,3).map(String)]);return{q:'Hoeveel milliliter water zit er in de maatbeker?',a:String(v),o,u:`Tussen twee streepjes zit 100 ml. Het water staat bij ${v} ml.`,svg,alt}};
GEN.hoeken=function(){const k=pick([['scherpe hoek',rnd(25,75)],['rechte hoek',90],['stompe hoek',rnd(105,155)],['gestrekte hoek',180]]);const a=k[1]*Math.PI/180,[x,y]=ptsArc(40,100,70,-a);const svg=svgWrap(130,120,`<path d="M40 100H112M40 100L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M62 100A22 22 0 0 0 ${(40+22*Math.cos(-a)).toFixed(1)} ${(100+22*Math.sin(-a)).toFixed(1)}" fill="none" stroke="${CORAL}" stroke-width="3"/>`,'qimg');const names=['scherpe hoek','rechte hoek','stompe hoek','gestrekte hoek'];const hint={'scherpe hoek':'kleiner dan een rechte hoek','rechte hoek':'precies een hoek van een vierkant','stompe hoek':'groter dan een rechte hoek, maar kleiner dan een rechte lijn','gestrekte hoek':'een rechte lijn'};return{q:'Wat voor hoek is dit?',a:k[0],o:shuf(names),u:`Een ${k[0]} is ${hint[k[0]]}.`,svg,alt:`Een ${k[0]}.`}};
GEN.lijngrafiek=function(){const dg=['ma','di','wo','do','vr'];let v;do{v=dg.map(()=>rnd(4,20))}while(v.filter(t=>t===Math.max(...v)).length>1);const x=i=>30+i*50,y=t=>130-t*5.5;let ax='';for(let t=0;t<=20;t+=5)ax+=`<line x1="24" y1="${y(t)}" x2="250" y2="${y(t)}" stroke="#E7E1D3"/><text x="18" y="${y(t)+4}" font-size="10" text-anchor="end" fill="${INK}">${t}</text>`;
 const line=v.map((t,i)=>(i?'L':'M')+x(i)+' '+y(t)).join('');const dots=v.map((t,i)=>`<circle cx="${x(i)}" cy="${y(t)}" r="4.5" fill="${LILY}" stroke="#fff" stroke-width="2"/><text x="${x(i)}" y="146" font-size="11" text-anchor="middle" fill="${INK}">${dg[i]}</text>`).join('');
 const svg=svgWrap(260,152,`<text x="130" y="12" font-size="12" font-weight="700" text-anchor="middle" fill="${INK}">Temperatuur in graden</text>${ax}<path d="${line}" fill="none" stroke="${POND}" stroke-width="3" stroke-linejoin="round"/>${dots}`,'qimg chart');const alt='Een lijngrafiek van de temperatuur: '+dg.map((d,i)=>d+' '+v[i]).join(', ')+'.';
 const mx=Math.max(...v),mn=Math.min(...v);if(Math.random()<.5){const i=v.indexOf(mx);return{q:'Op welke dag was het het warmst?',a:dg[i],o:shuf([dg[i],...shuf(dg.filter((d,k)=>k!==i)).slice(0,3)]),u:`Het hoogste punt is ${mx} graden op ${dg[i]}.`,svg,alt}}
 const a=mx-mn;const r=opts(a,[a+2,a-2,mx,a+5]);return{q:'Hoeveel graden is het verschil tussen de warmste en de koudste dag?',a:String(r.a),o:r.o.map(String),u:`Warmste ${mx}, koudste ${mn}. ${mx} - ${mn} = ${a}.`,svg,alt}};
Object.assign(SKILLNAME,{tafels:'Tafels',hoofdrekenen:'Hoofdrekenen',taartdiagram:'Taartdiagram lezen',thermometer:'Thermometer',liniaal:'Meten met een liniaal',munten:'Munten tellen',breukplaatje:'Breuken aflezen',omtrekraster:'Omtrek en oppervlakte',maatbeker:'Maatbeker aflezen',hoeken:'Hoeken',lijngrafiek:'Lijngrafiek lezen'});
Object.assign(TIPS,{taartdiagram:'Bekijk samen een taartdiagram in de krant en vraag welk stuk het grootst is en hoeveel procent het is.',thermometer:'Lees samen de buitenthermometer af en vraag hoeveel graden het was gisteren.',liniaal:'Laat je kind een potlood meten, ook als je niet bij 0 begint.',munten:'Laat je kind munten tellen op tafel, eerst de grote, dan de kleine.',breukplaatje:'Vouw een papier in 8 stukken en kleur er 3. Vraag welk deel gekleurd is.',omtrekraster:'Teken een rechthoek op ruitjespapier. Tel de rand (omtrek) en de vakjes (oppervlakte).',maatbeker:'Laat je kind bij het bakken zelf de melk afmeten in een maatbeker.',hoeken:'Zoek hoeken in huis: een deur, een klok, een schaar. Welke is scherp, recht of stomp?',lijngrafiek:'Teken samen de temperatuur van een week en kijk wanneer het het warmst was.'});
// pizza: breuk inkleuren
GEN.pizza=function(){const d=pick([3,4,5,6,8,10]);const n=rnd(1,d-1);return{kind:'pizza',q:`Kleur ${n}/${d} van de pizza. Tik op de stukken.`,a:`${n}/${d}`,o:[`${n}/${d}`],n,d,u:`De pizza heeft ${d} gelijke stukken. ${n}/${d} betekent ${n} van die ${d} stukken.`}};

// extra varianten op bestaande plaatjes-opdrachten (zelfde plaatje, andere vraag)
(()=>{const wrap=(k,fn)=>{const o=GEN[k];GEN[k]=function(){const r=o();return Math.random()<.5?(fn(r)||r):r}};
  wrap('maatbeker',r=>{const v=+r.a,w=1000-v;if(!(w>0))return;const q=opts(w,[w+50,w-50,w+100,v]);return{...r,q:'Hoeveel milliliter moet er nog bij om de beker tot 1 liter (1000 ml) vol te maken?',a:String(q.a),o:q.o.map(String),u:`Er zit ${v} ml in. Voor 1000 ml moet er nog ${w} ml bij: 1000 - ${v} = ${w}.`}});
  wrap('breukplaatje',r=>{const m=/^(\d+)\/(\d+)$/.exec(r.a);if(!m)return;const n=+m[1],d=+m[2],a=`${d-n}/${d}`;const c=[...new Set([`${n}/${d}`,`${d-n}/${d+1}`,`${d-n+1}/${d}`,`${d}/${d-n}`,`${d-n-1}/${d}`])].filter(x=>x!==a&&!/^0\//.test(x));return{...r,q:'Welk deel van het plaatje is wit?',a,o:shuf([a,...c.slice(0,3)]),u:`Er zijn ${d} gelijke stukjes. ${n} zijn groen, dus ${d-n} zijn wit. Dat is ${d-n}/${d}.`}});
  wrap('liniaal',r=>{const l=+r.a;if(!l)return;const q=opts(l*10,[l,l*100,l*10+5,l*10-5]);return{...r,q:r.q.replace('in centimeters','in millimeters'),a:String(q.a),o:q.o.map(String),u:r.u+` 1 cm is 10 mm, dus ${l} × 10 = ${l*10} mm.`}});
  wrap('lijngrafiek',r=>{const m=r.alt.match(/: (.*)\.$/);if(!m)return;const dn={ma:'maandag',di:'dinsdag',wo:'woensdag',do:'donderdag',vr:'vrijdag'};const pr=m[1].split(', ').map(x=>x.split(' '));const vs=pr.map(x=>+x[1]);const i=rnd(0,4),t=vs[i];if(Math.random()<.5){const a=dn[pr[i][0]]?String(t):null;if(!a)return;const q=opts(t,[t+1,t-1,t+2,t-2]);return{...r,q:`Hoeveel graden was het op ${dn[pr[i][0]]}?`,a:String(q.a),o:q.o.map(String),u:`Kijk bij ${dn[pr[i][0]]}. Het punt staat bij ${t} graden.`}}const mn=Math.min(...vs);if(vs.filter(x=>x===mn).length>1)return;const j=vs.indexOf(mn);return{...r,q:'Op welke dag was het het koudst?',a:pr[j][0],o:shuf([pr[j][0],...shuf(pr.filter((x,k)=>k!==j).map(x=>x[0])).slice(0,3)]),u:`Het laagste punt is ${mn} graden op ${pr[j][0]}.`}});
  const oh=GEN.hoeken;GEN.hoeken=function(){if(Math.random()<.5)return oh();const g=pick([20,30,40,45,50,60,70,80,100,110,120,130,135,140,150,160]);const a=g*Math.PI/180,[x,y]=ptsArc(40,100,70,-a);const svg=svgWrap(130,120,`<path d="M40 100H112M40 100L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M62 100A22 22 0 0 0 ${(40+22*Math.cos(-a)).toFixed(1)} ${(100+22*Math.sin(-a)).toFixed(1)}" fill="none" stroke="${CORAL}" stroke-width="3"/>`,'qimg');const q=opts(g,[180-g,g+20,g-20,g>90?90:100]);const near=g<90?'kleiner dan 90 graden':'groter dan 90 graden';return{q:'Ongeveer hoeveel graden is deze hoek?',a:String(q.a),o:q.o.map(String),u:`De hoek is ${near}, want een rechte hoek is 90 graden. Hier is het ${g} graden.`,svg,alt:`Een hoek van ${g} graden.`}}})();
// woord aantikken in een zin (taal)
function tikWoordQ(){const [o,O]=pick(GO);const [pv,lv,adj]=pick(GV);const b=pick(GB);const zin=`${O} ${pv} ${lv} ${b}.`;const words=zin.replace('.','').split(' ');const k=Math.random()<.6?'pv':'bn';const target=k==='pv'?pv:adj;
  return{sub:'taal',skill:'grammatica',kind:'tik',q:k==='pv'?'Tik op de persoonsvorm.':'Tik op het bijvoeglijk naamwoord.',a:target,o:[target],words,zin,u:k==='pv'?`Maak er een vraag van: ${cap(pv)} ${o} ${lv}? Het woord vooraan is de persoonsvorm: ${pv}.`:`${cap(adj)} zegt iets over ${lv.split(' ').pop()}. Dat is een bijvoeglijk naamwoord.`}}
// tekenen van de doe-vragen
function renderKind(it){
  const box=$('#opts');
  if(it.kind==='lijn'){const W=300;it.pos=null;const ticks=[];const n=Math.round((it.max-it.min)/it.step);const major=it.step<.06?Math.round(n/ (it.max-it.min>1?it.max-it.min:2)):n/ (it.max>=100?4:2);
    let t='';for(let i=0;i<=n;i++){const x=20+i*(W-40)/n;const big=i===0||i===n||(it.max<=1&&i===n/2);const kom=it.step===.05,tn=kom&&i%2===0,qr=it.max>=100&&i%5===0;t+=`<line x1="${x}" y1="${big?36:(tn||qr)?39:43}" x2="${x}" y2="58" stroke="${INK}" stroke-width="${big?3:(tn||qr)?2:1.2}"/>`;if((tn||qr)&&i>0&&i<n)t+=`<text x="${x}" y="72" font-size="9" font-weight="700" text-anchor="middle" fill="${INK}" opacity=".7">${nl(Math.round((it.min+i*it.step)*100)/100)}</text>`}
    const lab=v=>typeof v==='number'?nl(v):v;t+=`<text x="20" y="80" font-size="14" font-weight="800" text-anchor="middle" fill="${INK}">${lab(it.min)}</text><text x="${W-20}" y="80" font-size="14" font-weight="800" text-anchor="middle" fill="${INK}">${lab(it.max)}</text>`;
    box.innerHTML=`<div class="doe"><svg class="lijn" id="lijn" viewBox="0 0 ${W} 90" tabindex="0" role="slider" aria-label="Getallenlijn. Gebruik de pijltjes links en rechts." aria-valuemin="${it.min}" aria-valuemax="${it.max}" aria-valuenow="${it.min}"><line x1="20" y1="50" x2="${W-20}" y2="50" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>${t}<g id="knob" transform="translate(20,50)"><line y1="-18" y2="12" stroke="#D9A000" stroke-width="2.5" stroke-linecap="round"/><circle r="6" fill="${SUN}" stroke="#D9A000" stroke-width="2.5"/><text id="kv" y="-24" font-size="12" font-weight="800" text-anchor="middle" fill="${INK}"></text></g></svg><p class="small">Sleep of tik op de lijn. Met een toetsenbord: pijltjes links en rechts.</p><button class="big" id="doeOk" disabled>Controleer</button></div>`;
    const svg=$('#lijn');const paint=i=>{$('#knob').setAttribute('transform',`translate(${20+i*(W-40)/n},50)`);const v=it.min+i*it.step,kv=$('#kv');if(kv)kv.textContent=typeof it.min==='number'&&!/\//.test(it.a)?nl(Math.round(v*1000)/1000):''};const set=e=>{const r=svg.getBoundingClientRect();const x=Math.max(20,Math.min(W-20,(e.clientX-r.left)/r.width*W));const i=Math.round((x-20)/((W-40)/n));it.pos=it.min+i*it.step;paint(i);$('#doeOk').disabled=false};
    let ki=-1;svg.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,PageDown:-5,PageUp:5}[e.key];if(e.key==='Home')ki=0;else if(e.key==='End')ki=n;else if(d)ki=Math.max(0,Math.min(n,(ki<0?(it.pos==null?0:Math.round((it.pos-it.min)/it.step)):ki)+d));else return;e.preventDefault();it.pos=it.min+ki*it.step;paint(ki);svg.setAttribute('aria-valuenow',it.pos);svg.setAttribute('aria-valuetext',nl(Math.round(it.pos*1000)/1000));$('#doeOk').disabled=false});let drag=false;svg.addEventListener('pointerdown',e=>{drag=true;svg.setPointerCapture(e.pointerId);set(e)});svg.addEventListener('pointermove',e=>{if(drag)set(e)});svg.addEventListener('pointerup',()=>drag=false);
    $('#doeOk').onclick=()=>{const ok=Math.abs(it.pos-it.target)<it.step/2+1e-9;answer(ok,typeof it.pos==='number'?nl(Math.round(it.pos*1000)/1000):'',null)};return}
  if(it.kind==='pizza'){it.on=new Set();const R=70;let s='';for(let i=0;i<it.d;i++){const a1=i/it.d*2*Math.PI-Math.PI/2,a2=(i+1)/it.d*2*Math.PI-Math.PI/2;s+=`<path data-sl="${i}" d="M80 80 L${80+R*Math.cos(a1)} ${80+R*Math.sin(a1)} A${R} ${R} 0 0 1 ${80+R*Math.cos(a2)} ${80+R*Math.sin(a2)}Z" fill="#FCE9C8" stroke="#C98A2B" stroke-width="3"/>`}
    box.innerHTML=`<div class="doe"><svg class="pizza" viewBox="0 0 160 160">${s}</svg><p class="small" id="pzCount">0 van de ${it.d} stukken gekleurd</p><button class="big" id="doeOk">Controleer</button></div>`;
    box.querySelectorAll('[data-sl]').forEach(p=>p.addEventListener('click',()=>{const i=+p.dataset.sl;if(it.on.has(i)){it.on.delete(i);p.setAttribute('fill','#FCE9C8')}else{it.on.add(i);p.setAttribute('fill',CORAL)}sTap();$('#pzCount').textContent=`${it.on.size} van de ${it.d} stukken gekleurd`}));
    $('#doeOk').onclick=()=>answer(it.on.size===it.n,`${it.on.size}/${it.d}`,null);return}
  if(it.kind==='volgorde'){it.pick=[];const sh=shuf(it.items);
    const fr=v=>/^\d+\/\d+$/.test(v)?`<span class="fr"><b>${v.split('/')[0]}</b><b>${v.split('/')[1]}</b></span>`:esc(v);
    box.innerHTML=`<div class="doe"><div class="chips ord">${sh.map(v=>`<button class="ochip" data-c="${esc(v)}" aria-label="${esc(v)}">${fr(v)}</button>`).join('')}</div><div class="slotsw"><div class="slotlab"><span>kleinste</span><span>grootste</span></div><div class="slots" id="chosen" aria-live="polite"></div></div><div class="doerow"><button class="ghost" id="doeReset">Opnieuw</button><button class="big" id="doeOk" disabled>Controleer</button></div></div>`;
    const draw=()=>{$('#chosen').innerHTML=it.items.map((_,i)=>{const v=it.pick[i];return (i?'<i class="lt">&lt;</i>':'')+(v!=null?`<button class="slot on" data-i="${i}" aria-label="${esc(v)}, tik om weg te halen">${fr(v)}</button>`:`<span class="slot">${i+1}</span>`)}).join('');$('#doeOk').disabled=it.pick.length<it.items.length;$('#chosen').querySelectorAll('button.slot').forEach(b=>b.onclick=()=>{if(+b.dataset.i!==it.pick.length-1)return;const v=it.pick.pop();[...box.querySelectorAll('.ochip')].find(c=>c.disabled&&c.dataset.c===v).disabled=false;sTap();draw()})};
    box.querySelectorAll('.ochip').forEach(b=>b.onclick=()=>{if(b.disabled)return;b.disabled=true;it.pick.push(b.dataset.c);sTap();draw()});
    draw();
    $('#doeReset').onclick=()=>{it.pick=[];box.querySelectorAll('.ochip').forEach(b=>b.disabled=false);draw()};
    $('#doeOk').onclick=()=>answer(it.pick.join('|')===it.items.join('|'),it.pick.join(' < '),null);return}
  if(it.kind==='tik'){box.innerHTML=`<div class="doe"><p class="tikzin">${it.words.map(w=>`<button class="tw" data-w="${esc(w)}">${esc(w)}</button>`).join(' ')}.</p></div>`;
    box.querySelectorAll('.tw').forEach(b=>b.onclick=()=>{if(Q.locked||b.disabled)return;const ok=b.dataset.w===it.a;b.classList.add(ok?'ok':'no');if(ok||Q.tries>0)box.querySelectorAll('.tw').forEach(x=>{if(x.dataset.w===it.a)x.classList.add('ok')});if(!ok)b.disabled=true;answer(ok,b.dataset.w,null)});return}
}

if(window.TK_GENX)window.TK_GENX({GEN,pick,rnd,shuf,nl,eur,uniq4,opts,lv:()=>LV});
/* ---------- groeit mee: niveau per onderdeel, en een andere aanpak als het niet lukt ---------- */
let LV=2;
const nivOf=(p,sub)=>Math.max(-1,Math.min(1,+((p&&p.niv||{})[sub])||0));
const focusOf=(p,list)=>((p&&p.focus)||[]).filter(k=>list.includes(k));
const TAALSK=['werkwoorden','spelling','woordenschat','grammatica','leestekens'];
function skLv(p,k){const s=(p&&p.sk||{})[k];const base=s?s.lv:(p&&p.groep<=7?1:2);return Math.max(1,Math.min(p&&p.groep<=6?2:3,base+nivOf(p,GEN[k]?'rekenen':'taal')))}
function skUpdate(p,it,ok,fast){p.sk=p.sk||{};const s=p.sk[it.skill]=p.sk[it.skill]||{lv:p.groep<=7?1:2,st:0,mi:0};
  if(ok&&!fast){s.st++;s.mi=0;if(s.st>=4&&s.lv<3){s.lv++;s.st=0;return'up'}}
  else if(!ok){s.st=0;s.mi++;if(s.mi>=2){s.mi=0;if(s.lv>1)s.lv--;return'down'}}
  return null}
const ALT={breuken:'pizza',kommagetallen:'getallenlijn',breukkomma:'getallenlijn',afronden:'ordenen',negatief:'getallenlijn'};
function altQ(p,it){const prev=LV;LV=1;let q=null;
  if(GEN[ALT[it.skill]])q={sub:'rekenen',skill:ALT[it.skill],...GEN[ALT[it.skill]]()};
  else if(GEN[it.skill])q={sub:'rekenen',skill:it.skill,...GEN[it.skill]()};
  else if(TGEN[it.skill])q={sub:'taal',...bankQ(taalItem(it.skill))};
  else if(it.passage){q={...it,o:shuf(it.o)};q.read=true}
  else q=skillQ(it.skill);
  LV=prev;if(!q)return null;q.type=false;q.voordoen={skill:it.skill,u:it.u,q:it.q,a:it.a};q.alt=true;return q}
function openVoordoen(v,done){const U=UITLEG[v.skill];const p=P();
  const steps=U?U.stappen:[];const ex=U&&U.voorbeeld?U.voorbeeld:{q:v.q,a:v.a,u:v.u};
  $('#vdBody').innerHTML=`<div class="vdtop">${frog(p.c,70,'blij',p.outfit||'')}<div><b>Ik doe het even voor</b><div class="small">Kijk mee, daarna probeer jij het.</div></div></div>
   ${steps.length?`<ol class="vdsteps">${steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:''}
   <div class="vdex"><div class="small">Voorbeeld</div><b>${esc(ex.q)}</b><p>${esc(ex.u||'')}</p><div class="vdans">Antwoord: <b>${esc(ex.a)}</b></div></div>
   <button class="big" id="vdGo">Nu ik</button>`;
  $('#voordoen').classList.add('on');
  const G=window.gsap;if(G&&!matchMedia('(prefers-reduced-motion: reduce)').matches){G.from('#vdBody .vdsteps li',{opacity:0,x:-16,duration:.35,stagger:.45,ease:'power2.out'});G.from('#vdBody .vdex',{opacity:0,y:12,duration:.4,delay:.35+steps.length*.45})}
  $('#vdGo').onclick=()=>{$('#voordoen').classList.remove('on');done()}}
const lvFromPct=p=>p>=85?3:p>=60?2:1;
const REKEN=Object.keys(GEN);
const BASIC=['kommagetallen','geld','tijd','meten','afronden','tabel','vermenigvuldigen','delen','gemiddelde'];
const XGEN={
 tafels(t){t=t||rnd(2,10);const b=rnd(2,10);const a=t*b;const r=opts(a,[a+t,a-t,a+b,(t+1)*b]);return{q:`${t} × ${b} = ?`,a:String(r.a),o:r.o.map(String),u:`${t} × ${b} = ${a}. Tip: ${b} × ${t} is hetzelfde.`,tafel:t,type:true}},
 engels(){const pair=pick(TKC.engels);const dir=Math.random()<.5;const others=shuf(TKC.engels.filter(x=>x!==pair)).slice(0,3);if(dir)return{q:`Wat is "${pair[0]}" in het Engels?`,a:pair[1],o:shuf([pair[1],...others.map(x=>x[1])]),u:`${pair[0]} = ${pair[1]}.`};return{q:`Wat betekent "${pair[1]}"?`,a:pair[0],o:shuf([pair[0],...others.map(x=>x[0])]),u:`${pair[1]} = ${pair[0]}.`}}
};
// Vaste reeks vragen per soort en niveau: zo heeft elke gemaakte vraag een echte voorleesstem (mp3)
const POOL=150;let POOLN=null,inPool=0;
(()=>{const hs=k=>{let h=7;for(let i=0;i<k.length;i++)h=Math.imul(h^k.charCodeAt(i),16777619);return h>>>0};
const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const wrapAll=o=>{for(const k in o){const f=o[k];if(typeof f!=='function')continue;const kh=hs(k);o[k]=function(...a){if(inPool)return f.apply(this,a);inPool=1;const n=POOLN!==null?POOLN:Math.floor(Math.random()*POOL),r=Math.random;Math.random=rng((LV*1000+n)*7919+kh);try{return f.apply(this,a)}finally{Math.random=r;inPool=0}}}};
wrapAll(GEN);wrapAll(TGEN);if(location.hash==='#selftest')window.__pool=(tab,k,l,n)=>{const o=tab==='T'?TGEN:GEN;LV=l;POOLN=n;try{return o[k]()}finally{POOLN=null;LV=2}}})();
function skillQ(k){
  {const pp=typeof P==='function'?P():null;window.TK_G6=!!(pp&&pp.groep<=6)}
  if(GEN[k]){return{sub:'rekenen',skill:k,...GEN[k]()}}
  if(k==='grammatica'&&Math.random()<.2)return tikWoordQ();
  if(k==='tafels')return{sub:'tafels',skill:'tafels',...XGEN.tafels()};
  if(k==='engels')return{sub:'brugklas',skill:'engels',...XGEN.engels()};
  if(k==='plannen')return{sub:'brugklas',...bankQ(pick(TKC.plannen))};
  if(TGEN[k])return{sub:'taal',...bankQ(taalItem(k))};
  const t=TAAL.filter(x=>x[0]===k);if(t.length)return{sub:'taal',...bankQ(pick(t))};
  const L=LEZEN.filter(x=>x.q.some(q=>q[0]===k));if(L.length){const tx=pickTx(typeof P==='function'?P():null,L);return{sub:'lezen',passage:tx,...bankQ(pick(tx.q.filter(q=>q[0]===k)))}}
  return null;
}
function findBank(qa){const [q,a]=String(qa).split('\u0001');const m=x=>x[1]===q&&(!a||x[2][0]===a);const t=TAAL.find(m);if(t)return{sub:'taal',...bankQ(t)};for(const tx of LEZEN){const it=tx.q.find(m);if(it)return{sub:'lezen',passage:tx,...bankQ(it)}}const pl=TKC.plannen.find(m);if(pl)return{sub:'brugklas',...bankQ(pl)};return null}
function weakSkills(p){const sk={};(p.log||[]).slice(-300).forEach(x=>{(sk[x.skill]=sk[x.skill]||{n:0,no:0});sk[x.skill].n++;if(!x.ok)sk[x.skill].no++});return Object.entries(sk).filter(([k,v])=>v.no>0).sort((a,b)=>b[1].no/b[1].n-a[1].no/a[1].n).slice(0,3).map(x=>x[0])}
function levelOf(p){const l=(p.log||[]).filter(x=>x.sub==='rekenen').slice(-60);if(l.length<10)return Math.max(1,Math.min(3,(p.groep>=8?2:1)+nivOf(p,'rekenen')));const a=l.filter(x=>x.ok).length/l.length;let lv=a>=.8?3:a>=.6?2:1;if(p.groep<8&&lv===3&&a<.9)lv=2;return Math.max(1,Math.min(3,lv+nivOf(p,'rekenen')))}
const G6ONLY=['procenten','verhoudingen','kommagetallen','gemiddelde','taartdiagram','lijngrafiek','breuken','hoeken','afronden'];
const G8ONLY=['negatief','schaal','inhoud','vooraanzicht','breukkomma'];
const G6REKEN=['vermenigvuldigen','vermenigvuldigen','delen','delen','klok','geld','munten','meten','tijd','afronden','breuken','pizza','breukplaatje','oppervlakte','omtrekraster','tabel','spiegel','liniaal','thermometer','getallenlijn','ordenen','blokken','kaart','kommagetallen'].filter(k=>GEN[k]);
function pickReken(p){const fc=focusOf(p,REKEN);if(fc.length)return pick(fc);if(p&&p.groep<=6){const w=weakSkills(p).filter(x=>G6REKEN.includes(x));if(w.length&&Math.random()<.35)return pick(w);return pick(G6REKEN)}const k=pickReken0(p);if(p&&p.groep<=7&&levelOf(p)<3&&(G8ONLY.includes(k)||(p.groep<=6&&G6ONLY.includes(k))))return pick(BASIC);return k}
function oudSkills(p){const last={};(p.log||[]).forEach(x=>{if(x.skill&&GEN[x.skill])last[x.skill]=Math.max(last[x.skill]||0,x.t||0)});const grens=Date.now()-21*864e5;return Object.keys(last).filter(k=>last[k]<grens)}
function pickReken0(p){const w=p?weakSkills(p).filter(x=>GEN[x]):[];if(w.length&&Math.random()<.35)return pick(w);const oud=p?oudSkills(p):[];if(oud.length&&Math.random()<.2)return pick(oud);const lv=p?levelOf(p):2;const adv=REKEN.filter(k=>!BASIC.includes(k));if(lv===1)return Math.random()<.75?pick(BASIC):pick(adv);if(lv===2)return Math.random()<.5?pick(BASIC):pick(adv);return Math.random()<.25?pick(BASIC):pick(adv)}
const typeable=a=>/^[€\s]*-?[\d.]+(,\d+)?(\s?[a-z°²%]+.*)?$/i.test(a)&&!/:/.test(a);
const normNum=s=>{s=String(s).replace(/[€\s]/g,'').replace(/[a-z°²%]+.*$/i,'');if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))s=s.replace(/\./g,'');return parseFloat(s.replace(',','.'))};
function unitOf(a){const m=String(a).match(/[a-z°²%]+.*$/i);return m?m[0]:''}
function rekenQ(p,k){window.TK_G6=!!(p&&p.groep<=6);LV=p?skLv(p,k):2;const g=GEN[k]();LV=2;const q={sub:'rekenen',skill:k,...g};if(q.mis)delete q.mis[q.a];const lv=p?skLv(p,k):2;if(!q.kind&&!q.oh&&typeable(q.a)&&Math.random()<(lv>=3?.5:lv===2?.3:.12))q.type=true;return q}
function leesLv(p){if(!p)return 2;const l=(p.log||[]).filter(x=>x.sub==='lezen').slice(-30);let lv=p.groep<=7?1:2;if(l.length>=8){const r=l.filter(x=>x.ok).length/l.length;lv=r>=.8?3:r>=.55?2:1}return Math.max(1,Math.min(3,lv+nivOf(p,'lezen')))}
/* Kies een tekst op het niveau van het kind en liefst een die nog niet gelezen is. */
function pickTx(p,list){if(!list.length)return null;if(p&&p.groep<=6){const l6=list.filter(x=>(x.nv||2)===1&&!x.lang);if(l6.length>=3)list=l6}const lv=leesLv(p);const seen=new Set((p&&p.seenTx)||[]);const nv=x=>x.nv||2;
  let pool=list.filter(x=>!seen.has(x.t)&&nv(x)===lv);if(!pool.length)pool=list.filter(x=>!seen.has(x.t)&&Math.abs(nv(x)-lv)<=1);if(!pool.length)pool=list.filter(x=>!seen.has(x.t));
  if(!pool.length){if(p)p.seenTx=(p.seenTx||[]).filter(t=>!list.some(x=>x.t===t));pool=list.filter(x=>nv(x)===lv);if(!pool.length)pool=list}
  const tx=pick(pool);if(p){p.seenTx=(p.seenTx||[]).concat(tx.t).slice(-120)}return tx}
function longText(){const L=LEZEN.filter(x=>x.lang);return L.length?pick(L):pick(LEZEN)}
function themaNu(){const T=TKC.themas||{};const d=new Date();const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');if(T[k])return{k,...T[k]};const ks=Object.keys(T).filter(x=>x<=k).sort();return ks.length?{k:ks[ks.length-1],...T[ks[ks.length-1]]}:null}
function srsDue(p){const now=Date.now();return Object.values(p.srs||{}).filter(x=>x.due<=now)}
/* Per kind lange tijd geen dubbele vragen: we onthouden de laatste 3000 vragen (korte hash) en vervangen herhalingen */
const hsh=str=>{let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)};
function makeRound(sub,n=10){
  const out=makeRound0(sub,n),p=P();
  if(!p||sub==='fout')return out;
  if(!Array.isArray(p.seenQ)||p.seenQv!==2){p.seenQ=(p.seenQ||[]).filter(x=>String(x).length<=9);p.seenQv=2}
  const seen=new Set(p.seenQ),used=new Set();
  const key=q=>hsh(String(q.q||'')+'|'+String(q.a||'')+(q.passage?'|'+q.passage.t:''));
  const take=q=>{const k=key(q);if(seen.has(k)||used.has(k))return false;used.add(k);return true};
  const res=out.map(q=>take(q)?q:null);
  for(let t=0;t<14&&res.includes(null);t++){const extra=makeRound0(sub,n);let ei=0;for(let i=0;i<res.length;i++){if(res[i]!==null)continue;while(ei<extra.length&&!take(extra[ei]))ei++;if(ei<extra.length)res[i]=extra[ei++]}}
  const fin=res.map((q,i)=>q||out[i]);
  fin.forEach(q=>p.seenQ.push(key(q)));p.seenQ=p.seenQ.slice(-3000);
  try{save()}catch(e){}
  return fin;
}
/* vraagstatistiek: per vraag tellen we goed en fout (anoniem). Daarmee past de app het niveau van vragen aan en zie je in beheer welke vragen beter kunnen */
const qTpl=q=>String(q||'').replace(/[0-9]+([.,][0-9]+)?/g,'#').replace(/\s+/g,' ').slice(0,110);
function qKey(it){if(!it)return null;if(it.passage&&it.passage.t)return 'l:'+it.passage.t.slice(0,28)+':'+String(it.q||'').slice(0,100);if(it.skill&&GEN[it.skill]&&!it.kind)return 'g:'+it.skill+'/'+qTpl(it.q);return 'b:'+(it.skill||'')+':'+String(it.q||'').slice(0,70)+'|'+String(it.a||'').slice(0,40)}
let QL={};try{QL=(JSON.parse(localStorage.getItem('tk-qlv')||'{}').m)||{}}catch(e){}
function loadQL(){try{const c=JSON.parse(localStorage.getItem('tk-qlv')||'{}');if(c.t&&Date.now()-c.t<12*36e5)return;if(!sb)return;sb.rpc('sprong_qlevels').then(r=>{if(r&&r.data&&typeof r.data==='object'){QL=r.data;localStorage.setItem('tk-qlv',JSON.stringify({t:Date.now(),m:QL}))}}).catch(()=>{})}catch(e){}}
setTimeout(loadQL,3000);
let QQ=[];try{QQ=JSON.parse(localStorage.getItem('tk-qq')||'[]')}catch(e){}
function qLog(it,ok,ms,fast){try{if(!it||it.alt||it.kind==='tik')return;const k=qKey(it);if(!k||k.length<4)return;QQ.push({k:k.slice(0,160),ok:ok?1:0,ms:Math.min(ms|0,120000),f:fast?1:0});if(QQ.length>400)QQ=QQ.slice(-400);localStorage.setItem('tk-qq',JSON.stringify(QQ));if(QQ.length>=15)qFlush()}catch(e){}}
let qFl=false;
function qFlush(){if(qFl||!sb||!QQ.length)return;qFl=true;const batch=QQ.slice(0,50);sb.rpc('sprong_qstat_log',{p_items:batch}).then(r=>{if(!r.error){QQ=QQ.slice(batch.length);try{localStorage.setItem('tk-qq',JSON.stringify(QQ))}catch(e){}}qFl=false}).catch(()=>{qFl=false})}
document.addEventListener('visibilitychange',()=>{if(document.hidden)qFlush()});
const lvOfItem=(it,key)=>QL[key]||(Array.isArray(it)?it[4]:it&&it.lv)||2;
function lvPick(pool,keyOf,K){if(pool.length<2)return pool[0];const w=pool.map(x=>{const d=Math.abs(lvOfItem(x,keyOf(x))-K);return d===0?6:d===1?2:.5});let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<pool.length;i++){r-=w[i];if(r<=0)return pool[i]}return pool[pool.length-1]}
const lvKeyT=x=>'b:'+x[0]+':'+String(x[1]).slice(0,70)+'|'+String(x[2][0]).slice(0,40);
function pickLq(p,t){const K=p&&t.q.length?skLv(p,t.q[0][0]):2;return lvPick(t.q,x=>'l:'+t.t.slice(0,28)+':'+String(x[1]).slice(0,100),K)}
function makeRound0(sub,n=10){
  const p=P();const out=[];
  if(sub==='fout'){
    for(const s of srsDue(p).slice(0,n)){const q=s.q?findBank(s.q):skillQ(s.skill);if(q){q.srs=s.k;if(q.sub==='rekenen'&&typeable(q.a))q.type=Math.random()<.4;out.push(q)}}
    const w=weakSkills(p);let i=0;while(out.length<n&&w.length){const q=skillQ(w[i++%w.length]);if(q)out.push(q);if(i>40)break}
    return out;
  }
  if(sub==='thema'){const th=themaNu();if(th)th.teksten.forEach(tx=>tx.q.forEach(it=>out.push({sub:'lezen',passage:tx,thema:true,...bankQ(it)})));while(out.length<10)out.push(rekenQ(p,pickReken(p)));return out}
  if(sub==='tafels'){const weakT=tafelWeak(p);for(let i=0;i<20;i++)out.push({sub:'tafels',skill:'tafels',...XGEN.tafels(weakT.length&&Math.random()<.5?pick(weakT):rnd(2,10))});return out}
  if(sub==='brugklas'){for(let i=0;i<n;i++)out.push(i%3===2?skillQ('plannen'):skillQ('engels'));return out}
  if(sub==='proef'){
    const TV=toetsOf(p);
    shuf(REKEN).slice(0,TV.r).forEach(k=>out.push(rekenQ(null,k)));
    for(let i=0;i<TV.t;i++)out.push({sub:'taal',...bankQ(taalItem())});
    const longs=shuf(LEZEN.filter(x=>x.lang)).slice(0,TV.lang);longs.forEach(lt=>lt.q.forEach(it=>out.push({sub:'lezen',passage:lt,...bankQ(it)})));
    shuf(LEZEN.filter(x=>!longs.includes(x)&&!x.lang)).slice(0,TV.kort).forEach(tx=>out.push({sub:'lezen',passage:tx,...bankQ(pick(tx.q))}));
    out.forEach(q=>q.type=false);return out;
  }
  if(sub==='instap'){shuf(BASIC).slice(0,3).concat(shuf(REKEN.filter(k=>!BASIC.includes(k))).slice(0,3)).forEach(k=>out.push(rekenQ(null,k)));for(let i=0;i<3;i++)out.push({sub:'taal',...bankQ(taalItem())});shuf(LEZEN).slice(0,3).forEach(tx=>out.push({sub:'lezen',passage:tx,...bankQ(pick(tx.q))}));out.forEach(q=>q.type=false);return out}
  if(sub.startsWith('skill:')){const k=sub.slice(6);for(let i=0;i<8;i++){const q=GEN[k]?rekenQ(p,k):skillQ(k);if(q)out.push(q)}return out}
  const add=s=>{
    if(s==='rekenen')out.push(rekenQ(p,pickReken(p)));
    if(s==='taal'){const wt=p?weakSkills(p).filter(x=>TAAL.some(t=>t[0]===x)):[];if(Math.random()<.12)out.push(tikWoordQ());else out.push({sub:s,...bankQ(taalItem(wt.length&&Math.random()<.35?pick(wt):null))})}
    if(s==='lezen'){const t=Math.random()<[0,.2,.5][nivOf(p,'lezen')+1]?longText():pickTx(p,LEZEN.filter(x=>!x.lang));out.push({sub:s,passage:t,...bankQ(pickLq(p,t))})}
  };
  const pattern=sub==='zomer'?['rekenen','taal','rekenen','lezen','taal']:['rekenen','rekenen','taal','lezen'];
  for(let i=0;i<n;i++)add(sub==='mix'||sub==='zomer'?pattern[i%pattern.length]:sub);
  return out;
}
function tafelWeak(p){const st={};(p.log||[]).filter(x=>x.skill==='tafels'&&x.tafel).slice(-300).forEach(x=>{(st[x.tafel]=st[x.tafel]||[]).push(x.ok)});const w=[];for(let t=2;t<=10;t++){const a=(st[t]||[]).slice(-10);if(a.length<8||a.filter(Boolean).length<8)w.push(t)}return w}
const owns=(p,f)=>(p&&p.owned&&p.owned.includes(f))||(S.settings.owned||[]).includes(f);
/* Proefweek: heeft de server de proef per account in beheer (trialSrv), dan telt alleen die. Eén proef per e-mailadres, niet per kind of apparaat.
   Zonder account (alleen dit apparaat) blijft de oude regel: 7 dagen vanaf het aanmaken van de kikker. */
const trialEnd=p=>{if(!p)return 0;
  if(p.remote){if(typeof ME!=='undefined'&&ME&&ME.trialSrv)return ME.trialUntil?Date.parse(ME.trialUntil):0}
  else if(p.remoteId&&p.trialSrv)return p.trialUntil?Date.parse(p.trialUntil):0;
  return (p.created||Date.now())+7*864e5};
const inTrial=p=>trialEnd(p)>Date.now();
const hasPass=p=>p.paid||S.settings.paid||owns(p,'toetspas')||inTrial(p);


/* ---------- views ---------- */
let cur=null;
Object.defineProperty(window,'__tkWhere',{get:()=>{try{const g=document.querySelector('.gm.on');if(g)return 'spel:'+((g.querySelector('#gTitle')||{}).textContent||'');const k=document.querySelector('#kast');if(k&&k.classList.contains('on'))return 'vijver:'+kastView;const v=document.querySelector('.view.on');const id=v?v.id.slice(2):'';if(id==='quiz')return 'oefenen:'+((Q&&Q.sub)||'');return id}catch(e){return ''}},configurable:true});
Object.defineProperty(window,'__tkNick',{get:()=>{try{const p=S.profiles.find(x=>x.id===cur);return p&&p.name?String(p.name).slice(0,14):null}catch(e){return null}},configurable:true});
/* onthoud pagina bij verversen */
const NAV0=(()=>{try{return JSON.parse(sessionStorage.getItem('tk-nav')||'null')}catch(e){return null}})();
function navSave(v){try{if(!v){const o=document.querySelector('.view.on');v=o&&o.id.slice(2)}if(!v||v==='res'||v==='quiz'||v==='nieuw')return;sessionStorage.setItem('tk-nav',JSON.stringify({v,cur,aTab:typeof aTab==='string'?aTab:'ouder',aKid:typeof aKid==='string'?aKid:null,y:Math.round(scrollY),t:Date.now()}))}catch(e){}}
let navT=0;addEventListener('scroll',()=>{clearTimeout(navT);navT=setTimeout(()=>navSave(),300)},{passive:true});addEventListener('pagehide',()=>navSave());document.addEventListener('visibilitychange',()=>{if(document.hidden)navSave()});
function navRestore(){try{if(location.hash)return;const n=NAV0;if(!n||Date.now()-n.t>2*3600e3)return;const prof=S.profiles.find(p=>p.id===n.cur);
  const back=()=>{[120,700,1600].forEach(ms=>setTimeout(()=>{if(n.y&&document.querySelector('.view.on')&&document.querySelector('.view.on').id==='v-'+n.v)scrollTo(0,n.y)},ms))};
  if(n.v==='home'&&prof){cur=prof.id;show('home');back()}
  else if(n.v==='admin'&&S.settings.pin){if(typeof aKid!=='undefined'&&n.aKid)aKid=n.aKid;window.__gateTab=n.aTab||'ouder';window.__navY=n;setTimeout(openGate,50)}
}catch(e){}}
function prefillNew(){try{const i=$('#nName');if(i&&!i.value.trim()){i.value=pick(NICKS);i.dispatchEvent(new Event('input'))}}catch(e){}}
function show(v){if(v==='nieuw')prefillNew();try{hideTip()}catch(e){}document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));scrollTo(0,0);navSave(v);try{if(v==='admin'&&window.__navY){const n=window.__navY;window.__navY=null;[300,900,1800].forEach(ms=>setTimeout(()=>{if(n.y&&document.querySelector('#v-admin.on'))scrollTo(0,n.y)},ms))}}catch(e){}try{SCN&&SCN.forEach(t=>t&&t.paused&&t.paused(v!=='welkom'))}catch(e){}try{window.__tkSync&&__tkSync()}catch(e){}if(R[v])R[v]()}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(!g)return;sTap();const v=g.dataset.go;if(v==='gate')return openGate();show(v)});
const P=()=>S.profiles.find(p=>p.id===cur);
const roundsToday=p=>(p.rounds||[]).filter(r=>!r.kerst&&dayKey(r.t)===dayKey(Date.now())).length;
const starsOf=p=>(p.rounds||[]).reduce((a,r)=>a+(r.stars||0),0)+(p.bonus||0);
const toetsDate=p=>p&&p.toetsDatum?new Date(p.toetsDatum+'T09:00:00'):TOETS;
const daysLeft=p=>Math.max(0,Math.ceil((toetsDate(p||(typeof P==='function'?P():null))-new Date())/864e5));
const TOETSEN={cito:{n:'Leerling in beeld (Cito)',r:16,t:12,lang:1,kort:3,min:45},iep:{n:'IEP-doorstroomtoets',r:14,t:10,lang:2,kort:0,min:45},route8:{n:'Route 8',r:16,t:10,lang:1,kort:2,min:40,adapt:true},dia:{n:'Dia-doorstroomtoets',r:14,t:14,lang:1,kort:2,min:45},amn:{n:'AMN-doorstroomtoets',r:15,t:12,lang:1,kort:2,min:45},doe:{n:'DOE-toets',r:16,t:12,lang:1,kort:3,min:45}};
const toetsOf=p=>TOETSEN[p&&p.toets]||TOETSEN.cito;

const R={
 welkom(){
  $('#heroScene').innerHTML=scene();setTimeout(animScene,30);
  {const none=!S.profiles.length,hd=$('#v-welkom .hero h1'),pp=$('#v-welkom .hero p');if(hd){hd.textContent=none?'Oefen voor de doorstroomtoets, spelend':'Wie oefent er?';$('#v-welkom').classList.toggle('nieuw1',none);if(none)pp.textContent='Voor groep 7 en 8. Gratis, zonder reclame.';else pp.innerHTML='Elke dag een kleine sprong.<br>Geen reclame, geen account nodig.'}const ch=$('#wChips');if(ch)ch.hidden=!none}
  $('#profiles').innerHTML=S.profiles.map(p=>`<button class="prof" data-id="${esc(p.id)}">${frog(p.c,84,'blij',p.outfit||'')}<b>${esc(p.name)}</b><small>${starsOf(p)||(p.rounds&&p.rounds.length)?`Groep ${esc(p.groep)} · <span class="num">${balanceOf(p)}</span> ${vl(balanceOf(p))}`:`Tik om te beginnen`}</small></button>`).join('')+(S.profiles.length?`<button class="prof add" id="addProf"><span><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg><br>Nieuw kind</span></button>`:`<button class="prof add first" id="addProf"><span class="egg">${frog(window.__wc=(window.__wc||pick(COLORS)),70,'blij','')}</span><span class="ft"><b>Maak je eigen kikker</b><small>Kies je kleur</small><span class="wdots" aria-label="Kies een kleur">${COLORS.map(c=>`<i class="wdot${c===window.__wc?' on':''}" data-c="${c}" style="background:${c}" role="button" aria-label="Kleur ${c}"></i>`).join('')}</span></span><span class="go">Maak mijn kikker</span></button><button class="trybtn" id="tryOpen">Eerst proberen</button>`);
  {let fs=$('#famStreak');if(!fs){fs=document.createElement('p');fs.id='famStreak';fs.className='famstreak';$('#profiles').after(fs)}const ps=S.profiles.filter(x=>(x.rounds||[]).length);if(S.profiles.length<2||ps.length<2){fs.hidden=true}else{const sets=S.profiles.map(x=>new Set((x.rounds||[]).map(r=>dayOf(r.t))));const today=dayOf(Date.now());const all=d=>sets.every(st=>st.has(d));let d=all(today)?today:dayOf(today-432e5),n=0;while(all(d)){n++;d=dayOf(d-432e5)}const todo=S.profiles.filter((x,i)=>!sets[i].has(today)).map(x=>x.name);fs.hidden=false;fs.innerHTML=`<b>Gezinsreeks: <span class="num">${n}</span> ${n===1?'dag':'dagen'}</b> ${todo.length?(n?'Vandaag nog: ':'Start de reeks. Vandaag nog: ')+esc(todo.join(' en '))+'.':'Iedereen heeft vandaag gesprongen.'}`}}
 },
 home(){
  const p=P();if(!p)return show('welkom');
  freezeTick(p);
  if(!p.tourDone&&(p.rounds||[]).length>=1&&(p.log||[]).length<60&&!$('#dailyBtn').disabled)setTimeout(()=>{if(document.querySelector('#v-home').offsetParent&&!p.tourDone&&!$('#dailyBtn').disabled)startTour(p)},1400);
  $('#hiName').textContent=(p.guest||p.name==='Kikker')?'':p.name;$('#v-home').classList.toggle('guest',!!p.guest);
  const d=daysLeft(p);$('#hiSub').textContent=p.groep==8?(d>0?`Nog ${d} dagen tot de doorstroomtoets`:'Toetsperiode! Je kunt het.'):p.groep==7?'Groep 7: bouw je basis voor de doorstroomtoets':`Groep ${p.groep}: alvast oefenen voor later`;
  $('#starChip').innerHTML=`<span style="width:24px;height:24px;display:inline-block">${fly()}</span>${balanceOf(p)}`;
  {const nul=!(p.log||[]).length&&!(p.rounds||[]).length;const geen=starsOf(p)===0&&streakOf(p)===0;$('#starChip').hidden=false;$('#streakChip').hidden=false;const pm=$('#progMore');if(pm)pm.hidden=nul||!(p.rounds||[]).length}
  soundIcon();
  $('#path').innerHTML=pathSVG(p);
  const acc=s=>{const l=(p.log||[]).filter(x=>x.sub===s).slice(-40);return l.length?Math.round(l.filter(x=>x.ok).length/l.length*100):0};
  const okN=s=>(p.log||[]).filter(x=>x.sub===s&&x.ok).length,lvS=s=>Math.floor(okN(s)/25)+1,inLv=s=>okN(s)%25,stS=s=>{const a=acc(s),n=(p.log||[]).filter(x=>x.sub===s).length;return n<5?0:a>=85?3:a>=70?2:a>=50?1:0};
  const st3=n=>[0,1,2].map(i=>`<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5-4.9-4.5 6.6-.8z" fill="${i<n?'#FFC531':'#E5E0D4'}"/></svg>`).join('');
  $('#subjects').innerHTML=['rekenen','taal','lezen'].map(s=>`<button class="subj" data-sub="${s}">${ICON[s]}<b>${SUBNAME[s]}</b><span class="lv num">Niveau ${lvS(s)}</span><div class="meter" aria-label="${inLv(s)} van 25 naar het volgende level"><i style="width:${inLv(s)/25*100}%"></i></div><span class="stz" aria-label="${stS(s)} van 3 sterren">${st3(stS(s))}</span></button>`).join('');
  {const sk=streakOf(p);$('#streakChip').innerHTML=`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z" fill="#FF5A36"/><path d="M12 13c1 1 2 2 2 3.5a2 2 0 0 1-4 0c0-1 .8-2 2-3.5z" fill="#FFC531"/></svg>${sk}`;$('#streakChip').setAttribute('aria-label',sk+' dagen op rij')}
  {const ch=chapterOf(p);$('#lvlTag').innerHTML=`Hoofdstuk ${ch.lvl+1}<span class="lname">: ${esc(ch.name)}</span> · ${ch.pos} van 10`}
  {const fl=frogLine(p);const hp2=$('#homePeek');if(hp2)hp2.dataset.kwaak=fl;const sy=$('#frogSay');if(sy){sy.textContent=fl;sy.classList.remove('show');clearTimeout(sy._t);sy._t=setTimeout(()=>sy.classList.add('show'),700);clearTimeout(sy._h);sy._h=setTimeout(()=>sy.classList.remove('show'),7500)}}
  const rt=roundsToday(p),mx=limitFor(p),reached=rt>=mx,free=!!S.settings.freeAfter&&hasPass(p),done=reached&&!free;
  const first=!(p.log||[]).length&&!(p.rounds||[]).length;
  trialEv(p);
  $('#v-home').classList.toggle('nieuw',first);{const gc=$('#guestCard');if(gc){gc.style.display=p.guest&&!first?'flex':'none';if(p.guest&&!first){document.querySelectorAll('#gGroep button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g==p.groep));}}}$('#nieuwNote').hidden=!first;{const gf=$('#gFrog');if(gf&&p.guest&&!first){const kk=p.c+'|'+(p.outfit||'');if(gf.dataset.k!==kk){gf.dataset.k=kk;gf.innerHTML=frog(p.c,76,'blij',p.outfit||'')}}}
  $('#dailyBtn').textContent=first?'Spring! Je eerste sprong':'Spring! Sprong van vandaag';
  renderKerstCard(first?null:p);$('#v-quiz').classList.remove('kerst');
  $('#instapCard').style.display=(!first&&!p.guest&&!p.instapDone&&(p.rounds||[]).length<4)?'flex':'none';
  {const iv=$('#instapCard').style.display!=='none',db=$('#dailyBtn');db.classList.toggle('aslink',iv);if(iv)db.textContent='Liever meteen springen'}
  $('#dailyBtn').disabled=reached;{const ivx=$('#instapCard').style.display!=='none';$('#dailyBtn').classList.toggle('klaar',!!reached&&!ivx);if(reached&&!ivx)$('#dailyBtn').textContent='Sprong klaar! Speel nog een spel'}document.querySelectorAll('.subj').forEach(b=>b.disabled=done);
  const due=srsDue(p).length,nw=(p.log||[]).slice(-300).filter(x=>!x.ok).length;
  const fb=$('#foutBtn');fb.style.display=((due||nw>=3)&&$('#instapCard').style.display==='none')?'flex':'none';fb.disabled=done;fb.innerHTML=`Oefen je lastige vragen${due?` <span class="pill y num">${due}</span>`:''}`;
  // extra tegels
  const proefToday=(p.rounds||[]).some(r=>r.sub==='proef'&&dayKey(r.t)===dayKey(Date.now()));
  const tiles=[];
  if(p.groep<=7||(p.games||{}).verkeer!=null)tiles.push(`<button class="tile" data-act="verkeer"><span class="ti"><svg viewBox="0 0 48 48"><path d="M24 4l20 36H4z" fill="#D7261E"/><path d="M24 14l12 22H12z" fill="#fff"/><circle cx="24" cy="29" r="4" fill="#0E2A33"/></svg></span><b>Verkeersexamen</b><small>Borden en regels</small></button>`);
  if(!(window.TKGames&&TKGames.home))tiles.push(`<button class="tile spel" data-act="spellen"><span class="ti"><svg viewBox="0 0 48 48"><rect x="4" y="14" width="40" height="22" rx="11" fill="#FFC531"/><path d="M15 20v10M10 25h10" stroke="#0E2A33" stroke-width="3.4" stroke-linecap="round"/><circle cx="32" cy="22" r="2.6" fill="#FF5A36"/><circle cx="37" cy="28" r="2.6" fill="#17964A"/></svg></span><b>Spellen</b><small>Kikkerdash, dictee en meer</small></button>`);
  {const v=verhaalNext(p);tiles.push(`<button class="tile verhaal" data-act="verhaal" data-id="${v.id}"><span class="ti"><svg viewBox="0 0 48 48"><path d="M6 10c6-2 12-2 18 2v28c-6-4-12-4-18-2z" fill="#7B5CE0"/><path d="M42 10c-6-2-12-2-18 2v28c6-4 12-4 18-2z" fill="#9C7DF0"/><path d="M11 18h8M11 24h8M29 18h8M29 24h8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg></span><b>Verhalen</b><small>Lees een verhaal</small></button>`)}
  tiles.push(`<button class="tile kast" data-act="kast"><span class="ti"><svg viewBox="0 0 48 48"><ellipse cx="24" cy="36" rx="19" ry="7" fill="#1F8F4E"/><ellipse cx="24" cy="30" rx="18" ry="7" fill="#2FC468"/><path d="M24 30l9-5" stroke="#1F8F4E" stroke-width="2.4" stroke-linecap="round"/><circle cx="17" cy="17" r="7" fill="#fff" stroke="#0E2A33" stroke-width="2.2"/><circle cx="31" cy="17" r="7" fill="#fff" stroke="#0E2A33" stroke-width="2.2"/><circle cx="17.5" cy="17.5" r="3" fill="#0E2A33"/><circle cx="30.5" cy="17.5" r="3" fill="#0E2A33"/><path d="M15 27q9 5 18 0" fill="none" stroke="#0E2A33" stroke-width="2.4" stroke-linecap="round"/></svg>${nextBuy(p).can||p.dealSeen!==todayKey()||p.newSeen!==NEWVER?'<i class="newdot" aria-hidden="true"></i>':''}</span><b>De Vijver</b><small>${nextBuy(p).can?'Je kunt ruilen!':(p.dealSeen!==todayKey()||p.newSeen!==NEWVER?'Nieuw!':'Kijk rond')}</small></button>`);
  if(sb&&p.key)tiles.push(`<button class="tile klas" data-act="klas"><span class="ti"><svg viewBox="0 0 48 48"><circle cx="16" cy="20" r="7" fill="#17964A"/><circle cx="32" cy="20" r="7" fill="#7B5CE0"/><circle cx="24" cy="27" r="8" fill="#FFC531"/><path d="M8 42c1-7 7-10 16-10s15 3 16 10z" fill="#FF8A4C"/></svg></span><b>Klas</b><small>Kikkers van vrienden</small></button>`);
  tiles.push(`<button class="tile" data-act="uitleg"><span class="ti">${ICON.uitleg}</span><b>Uitleg</b><small>Zo werkt het</small></button>`);
  {const th=themaNu();if(th){const open=hasPass(p),gedaan=(p.rounds||[]).some(r=>r.sub==='thema'&&(r.t>=new Date(th.k+'-01').getTime()));tiles.push(`<button class="tile thema${gedaan?' gedaan':''}" ${gedaan?'data-done="1" ':''}data-act="${open?'thema':'themaLock'}" style="--tc:${th.kleur}"><span class="ti"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="${th.kleur}" opacity=".15"/><path d="M24 10l3.6 8.4 9 .8-6.8 6 2 8.8L24 29.4 16.2 34l2-8.8-6.8-6 9-.8z" fill="${th.kleur}"/></svg></span><b>${esc(th.naam)}</b><small>${!open?'Voor leden':gedaan?'Gedaan. Volgende maand nieuw':'Maandthema: 2 teksten en 10 vragen'}</small></button>`)}}
  if(hasPass(p))tiles.push(`<button class="tile" data-act="proef" ${proefToday?'disabled':''}><span class="ti">${ICON.proef}</span><b>Proeftoets</b><small>${proefToday?'Morgen weer':'Echte toets'}</small></button>`);
  if(owns(p,'tafels'))tiles.push(`<button class="tile" data-act="tafels" ${done?'disabled':''}><span class="ti">${ICON.tafels}</span><b>Tafeldiploma</b><small>${9-tafelWeak(p).length} van 9 tafels</small></button>`);
  if(owns(p,'brugklas'))tiles.push(`<button class="tile" data-act="brugklas" ${done?'disabled':''}><span class="ti">${ICON.brugklas}</span><b>Brugklas</b><small>Engels en plannen</small></button>`);
  if(owns(p,'zomer')){const zd=(p.rounds||[]).filter(r=>r.sub==='zomer');const zToday=zd.some(r=>dayKey(r.t)===dayKey(Date.now()));tiles.push(`<button class="tile" data-act="zomer" ${zToday?'disabled':''}><span class="ti">${ICON.zomer}</span><b>Zomerdag ${Math.min(30,zd.length+(zToday?0:1))}</b><small>${zd.length} van 30 klaar</small></button>`)}
  {const pr=['spellen','kast','proef','verhaal','uitleg','thema','themaLock'];const rank=h=>{if(h.includes('data-done="1"'))return 98;const m=h.match(/data-act="([a-zA-Z]+)"/);const i=m?pr.indexOf(m[1]):-1;return i<0?99:i};const srt=tiles.map((h,i)=>[rank(h),i,h]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);const top=srt.slice(0,3),rest0=srt.slice(3);const rk2=h=>/data-act="(thema|themaLock)"/.test(h)?0:/data-act="uitleg"/.test(h)?2:1;const rest=rest0.map((h,i)=>[rk2(h),i,h]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);$('#tiles').innerHTML=top.join('')+(rest.length?`<details class="tmeer"${S.settings.tilesOpen?' open':''}><summary><span>Meer om te doen<small class="tmn">${esc(rest.map(h=>(h.match(/<b>([^<]+)<\/b>/)||[])[1]).filter(Boolean).slice(0,3).join(', '))}</small></span><svg class="tchev" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><div class="tiles">${rest.join('')}</div></details>`:'');const dm=$('#tiles .tmeer');if(dm)dm.ontoggle=()=>{S.settings.tilesOpen=dm.open;save()}}
  {const wbx=$('#wishBar');if(wbx)wbx.innerHTML=wishBar(p)}
  // dag, weekdoel, beloning
  const dow=((new Date().getDay()+6)%7)+1;const planDay=!p.planDays||p.planDays.includes(dow);
  const wk=Math.round((p.log||[]).filter(x=>x.t>Date.now()-7*864e5).reduce((a,x)=>a+x.ms,0)/60000),goal=p.weekGoal||60;
  const txt=reached?(free?'Dagdoel gehaald! Je mag nog extra oefenen.':hasPass(p)||limitFor(p)>1?'Morgen weer nieuwe sprongen. Wil je nog iets leuks? Speel een spel of lees een verhaal.':'Je gratis sprong van vandaag is klaar. Morgen kun je weer. Speel intussen een spel of lees een verhaal.'):(!isFinite(mx-rt)?'Kies een sprong en ga ervoor.':mx-rt===1?(rt?'Nog 1 sprong en je bent klaar voor vandaag.':'Eén sprong en je bent klaar voor vandaag.'):`Vandaag: nog ${mx-rt} sprongen${rt?'. Goed bezig!':''}`)+(p.className&&safeTxt(p.className,'')?` · ${safeTxt(p.className,'')}`:'');
  {const pc=$('#pushSlot');if(pc){pc.innerHTML=pushCard(p);const pb=$('#pushBtn');if(pb)pb.onclick=async()=>{pb.disabled=true;await enablePush(p);R.home()}}}
  {const hp=$('#homePeek');if(hp&&hp.dataset.c!==p.c){hp.dataset.c=p.c;hp.innerHTML=frog(p.c,96,'blij',p.outfit||'');delete hp.dataset.shown;delete hp.dataset.t}}
  {const pcH=progCard(p);{const sm=$('#progSum');if(sm){const st=streakOf(p),nb=(p.badges||[]).length;sm.textContent=(st>0?st+(st===1?' dag':' dagen')+' op rij':'Jouw voortgang')+(nb?' · '+nb+(nb===1?' badge':' badges'):'')}}$('#progSide').innerHTML=pcH;['#progSide','#progSlot'].forEach(id=>{const ps=$(id);ps.innerHTML=pcH;ps.onclick=e=>{const tg=e.target.closest('.tgo');if(tg){sTap();if(roundsToday(p)>=limitFor(p)&&!(S.settings.freeAfter&&hasPass(p))){toast('Je sprongen voor vandaag zijn op. Morgen verder.');return}start(tg.dataset.task);return}if(e.target.closest('[data-allb]')){sTap();openBadges();return}const b=e.target.closest('.bdg,.bnext');if(!b)return;const d=BADGES.find(x=>x[0]===b.dataset.b);sTap();badgeSheet(d,!b.classList.contains('off'))}});window.gsap&&gsap.from('#progSlot .bdg:not(.off)',{scale:.5,opacity:0,duration:.35,stagger:.05,ease:'back.out(2)'})}
  try{const pn=$('#playNow'),pr=$('#playRail'),TG=window.TKGames;if(pn&&pr&&TG&&TG.home&&!first){const hm=TG.home(),h=hm.hero,locked=!!p.gamesAfter&&!roundsToday(p);const chip=x=>x.done?'<span class="pr d">✓ Vandaag</span>':x.rec?`<span class="pr">Record ${x.rec}</span>`:'';const fl=[0,1,2].map(i=>`<i class="${i<hm.doel?'on':''}"><svg viewBox="0 0 24 24" fill="none" stroke="#0E2A33" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i>`).join('');const left=Math.max(0,hm.DOEL-hm.doel);pn.innerHTML=`<button class="pn-hero${h.bonus?' pn-bonus':''}" data-pg="${h.k}" style="${h.bonus?'':'background:'+h.kleur}"><span class="pn-ic">${h.icon}</span><span class="pn-t"><em>${h.bonus?'Bonusronde':'Speel nu'}${h.bonus?'<span class="pn-tag">+3 ★</span>':''}</em><b>${esc(h.naam)}</b><small>${esc(h.bonus?h.why:h.rec?`Jouw record: ${h.rec}. Kun je dat verbreken?`:h.why)}</small></span><span class="pn-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="#fff"/></svg></span></button><div class="pn-doel"><span class="fl">${fl}</span><span>${left?`Nog ${left} ${left===1?'spel':'spellen'} voor +2 ★`:'Dagdoel spellen gehaald! +2 ★'}</span></div>`;pr.innerHTML=`<div class="pn-rail">${hm.list.slice(0,4).map(x=>`<button data-pg="${x.k}" style="background:${x.kleur}">${x.icon}<b>${esc(x.naam)}</b>${chip(x)}</button>`).join('')}</div><button class="pn-all" data-pg="__all">Alle spellen (${hm.list.length+1}) en instellingen</button>`;const go=e=>{const b=e.target.closest('[data-pg]');if(!b)return;sTap();if(locked)return toast('Eerst je sprong van vandaag, dan gaan de spellen open.');if(b.dataset.pg==='__all')TG.open();else TG.play(b.dataset.pg)};pn.onclick=go;pr.onclick=go;{const fitT=()=>{const b=pn.querySelector('.pn-hero b');if(!b)return;b.style.fontSize='';b.style.whiteSpace='nowrap';b.style.display='block';let fs=parseFloat(getComputedStyle(b).fontSize)||26;while(b.scrollWidth>b.clientWidth+1&&fs>13){fs-=1;b.style.fontSize=fs+'px'}};fitT();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitT)}}else{if($('#playNow'))$('#playNow').innerHTML='';if($('#playRail'))$('#playRail').innerHTML=''}}catch(e){}
  $('#homeNote').innerHTML=esc(reached&&$('#playNow')&&$('#playNow').innerHTML?'':txt)+(p.reward?`<span class="reward">${wk>=goal?'Doel gehaald! Je beloning:':'Haal je weekdoel en je krijgt:'} <b>${esc(p.reward)}</b></span>`:'');
 },
 admin(){renderAdmin()}
};

/* ---------- reeks, weekuitdaging, badges ---------- */
const dayOf=t=>{const d=new Date(t);d.setHours(0,0,0,0);return +d};
function streakOf(p){const days=new Set((p.rounds||[]).map(r=>dayOf(r.t))),fr=new Set(p.frozen||[]);let n=0,d=dayOf(Date.now());if(!days.has(d))d=dayOf(d-12*36e5);let g=0;while((days.has(d)||fr.has(d))&&g++<400){if(days.has(d))n++;d=dayOf(d-12*36e5)}return n}
function weekStart(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return +d}
const CHAL=[
 {t:'Beantwoord 40 rekenvragen goed',f:l=>l.filter(x=>x.ok&&x.sub==='rekenen').length,n:40},
 {t:'Beantwoord 40 taalvragen goed',f:l=>l.filter(x=>x.ok&&x.sub==='taal').length,n:40},
 {t:'Oefen op 4 verschillende dagen',f:(l,p,w)=>new Set((p.rounds||[]).filter(r=>r.t>=w).map(r=>dayOf(r.t))).size,n:4},
 {t:'Beantwoord 30 leesvragen goed',f:l=>l.filter(x=>x.ok&&x.sub==='lezen').length,n:30},
 {t:'Maak 6 sprongen deze week',f:(l,p,w)=>(p.rounds||[]).filter(r=>r.t>=w).length,n:6}];
function chalOf(p){const w=weekStart(),c=CHAL[Math.floor(w/6048e5)%CHAL.length],l=(p.log||[]).filter(x=>x.t>=w);return{...c,v:Math.min(c.n,c.f(l,p,w))}}
const BIC=(c,inner)=>`<svg viewBox="0 0 60 60"><path d="M30 3l7 5 9-1 3 8 8 5-3 9 3 9-8 5-3 8-9-1-7 5-7-5-9 1-3-8-8-5 3-9-3-9 8-5 3-8 9 1z" fill="${c}"/><circle cx="30" cy="30" r="17" fill="#fff" opacity=".9"/>${inner}</svg>`;
const BADGES=[
 ['eerste','Eerste sprong','Maak je eerste sprong',p=>(p.rounds||[]).length>=1,BIC('#2FC468','<path d="M22 31l6 6 11-13" stroke="#17964A" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')],
 ['reeks3','3 dagen op rij','Oefen 3 dagen achter elkaar',p=>streakOf(p)>=3||(p.bestStreak||0)>=3,BIC('#FF8A5B','<text x="30" y="36" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="17" fill="#FF5A36">3</text>')],
 ['reeks7','Week vol','Oefen 7 dagen achter elkaar',p=>streakOf(p)>=7||(p.bestStreak||0)>=7,BIC('#FF5A36','<text x="30" y="36" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="17" fill="#FF5A36">7</text>')],
 ['honderd','100 goed','Beantwoord 100 vragen goed',p=>(p.log||[]).filter(x=>x.ok).length>=100,BIC('#FFC531','<text x="30" y="35" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="13" fill="#B07800">100</text>')],
 ['duizend','1000 goed','Beantwoord 1000 vragen goed',p=>(p.log||[]).filter(x=>x.ok).length>=1000,BIC('#9C5BD9','<text x="30" y="35" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="11" fill="#6B35A8">1000</text>')],
 ['alles','Van alles wat','Oefen rekenen, taal en lezen',p=>['rekenen','taal','lezen'].every(s=>(p.log||[]).some(x=>x.sub===s)),BIC('#2B7DE9','<circle cx="24" cy="27" r="3" fill="#2B7DE9"/><circle cx="36" cy="27" r="3" fill="#FF5A36"/><circle cx="30" cy="36" r="3" fill="#17964A"/>')],
 ['proef','Proeftoets','Maak een proeftoets',p=>(p.rounds||[]).some(r=>r.sub==='proef'),BIC('#0B4A57','<path d="M22 22h16v18H22z" fill="none" stroke="#0B4A57" stroke-width="3"/><path d="M26 28h8M26 33h6" stroke="#0B4A57" stroke-width="3" stroke-linecap="round"/>')],
 ['tafel','Tafelkampioen','Haal 15 bij Tafelrace',p=>((p.games||{}).tafel||0)>=15,BIC('#FFC531','<text x="30" y="35" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="13" fill="#B07800">7×8</text>')],
 ['pizza','Pizzabakker','Haal 8 bij Breukenpizza',p=>((p.games||{}).pizza||0)>=8,BIC('#E0A04A','<path d="M30 30V14a16 16 0 0 1 16 16z" fill="#FF5A36"/>')],
 ['regen','Spellingheld','Haal 15 bij Woordenregen',p=>((p.games||{}).regen||0)>=15,BIC('#7EC8FF','<text x="30" y="35" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="14" fill="#1A6FB8">dt</text>')],
 ['uitdaging','Weekwinnaar','Haal een weekuitdaging',p=>(p.chalDone||[]).length>=1,BIC('#E8559A','<path d="M30 20l3 7 7 .5-5.5 4.5 2 7L30 35l-6.5 4 2-7L20 27.5l7-.5z" fill="#E8559A"/>')]];
// zeldzaamheid: 0 gewoon, 1 zeldzaam, 2 episch, 3 legendarisch. Hoe zeldzamer, hoe groter de viering.
const RNN=['','Zeldzaam','Episch','Legendarisch'];
const BRC=['#2FC468','#2B7DE9','#9C5BD9','#FFB300'],BRT=['#17964A','#1A5BB8','#6B35A8','#B07800'],RNA=['','Zeldzame','Epische','Legendarische'];
const RAR0={reeks7:1,duizend:2,tafel:1,pizza:1,regen:1};
const rarOf=b=>b[5]!=null?b[5]:(RAR0[b[0]]||0);
const BT=(r,t,fs)=>BIC(BRC[r],`<text x="30" y="35" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${fs||13}" fill="${BRT[r]}">${t}</text>`);
const BS=r=>BIC(BRC[r],`<path d="M30 19l3.2 7 7.5.8-5.6 5 1.6 7.4L30 35.5l-6.7 3.7 1.6-7.4-5.6-5 7.5-.8z" fill="${BRT[r]}"/>`);
const okN=(p,s)=>(p.log||[]).filter(x=>x.ok&&(!s||x.sub===s)).length;
const bestRun=p=>{let b=0,c=0;(p.log||[]).forEach(x=>{c=x.ok?c+1:0;if(c>b)b=c});return b};
const strk=p=>Math.max(streakOf(p),p.bestStreak||0);
const rdN=(p,f)=>(p.rounds||[]).filter(f).length;
const gamesDone=p=>Object.keys(p.games||{}).filter(k=>(p.games[k]||0)>0).length;
const decDays=p=>new Set((p.rounds||[]).filter(r=>new Date(r.t).getMonth()===11).map(r=>dayOf(r.t))).size;
const myItems=p=>ITEMS.filter(i=>ownsItem(p,i)).length;
const NB=(k,n,d,f,r,ic,g)=>[k,n,d,f,ic,r,g||0];
BADGES.push(
 NB('reeks14','Twee weken vol','Oefen 14 dagen achter elkaar',p=>strk(p)>=14,1,BT(1,'14')),
 NB('reeks30','Maandkampioen','Oefen 30 dagen achter elkaar',p=>strk(p)>=30,2,BT(2,'30')),
 NB('reeks100','Honderd dagen','Oefen 100 dagen achter elkaar',p=>strk(p)>=100,3,BT(3,'100',12)),
 NB('vijfhonderd','500 goed','Beantwoord 500 vragen goed',p=>okN(p)>=500,1,BT(1,'500',12)),
 NB('tweeduizend','2000 goed','Beantwoord 2000 vragen goed',p=>(p.okTot||0)>=2000||okN(p)>=2000,2,BT(2,'2000',10)),
 NB('vijfduizend','5000 goed','Beantwoord 5000 vragen goed',p=>(p.okTot||0)>=5000,3,BT(3,'5000',10)),
 NB('rij10','10 op rij','Beantwoord 10 vragen achter elkaar goed',p=>bestRun(p)>=10,1,BT(1,'10×')),
 NB('rij25','25 op rij','Beantwoord 25 vragen achter elkaar goed',p=>bestRun(p)>=25,2,BT(2,'25×')),
 NB('ster10','Sterrenjager','Haal 10 keer 3 sterren in een sprong',p=>rdN(p,r=>r.stars>=3)>=10,1,BS(1)),
 NB('ster50','Sterrenkoning','Haal 50 keer 3 sterren in een sprong',p=>rdN(p,r=>r.stars>=3)>=50,2,BS(2)),
 NB('rekenmeester','Rekenmeester','Beantwoord 200 rekenvragen goed',p=>okN(p,'rekenen')>=200,1,BT(1,'×÷',15)),
 NB('taalmeester','Taalmeester','Beantwoord 200 taalvragen goed',p=>okN(p,'taal')>=200,1,BT(1,'Aa',15)),
 NB('leesmeester','Leesmeester','Beantwoord 150 leesvragen goed',p=>okN(p,'lezen')>=150,1,BT(1,'?!',16)),
 NB('driemeesters','Drie meesters','Word rekenmeester, taalmeester en leesmeester',p=>okN(p,'rekenen')>=200&&okN(p,'taal')>=200&&okN(p,'lezen')>=150,2,BT(2,'3×',16)),
 NB('spel5','Spelletjesfan','Haal een record in 5 spellen',p=>gamesDone(p)>=5,1,BT(1,'5',17)),
 NB('spel9','Alle spellen','Haal een record in alle 9 spellen',p=>gamesDone(p)>=9,2,BT(2,'9',17)),
 NB('tafel25','Tafelmeester','Haal 25 bij Tafelrace',p=>((p.games||{}).tafel||0)>=25,2,BT(2,'25')),
 NB('pizza14','Pizzakoning','Haal 14 bij Breukenpizza',p=>((p.games||{}).pizza||0)>=14,2,BT(2,'14')),
 NB('regen25','Woordenmeester','Haal 25 bij Woordenregen',p=>((p.games||{}).regen||0)>=25,2,BT(2,'25')),
 NB('fout1','Lastige vragen','Oefen voor het eerst je lastige vragen',p=>rdN(p,r=>r.sub==='fout')>=1,0,BT(0,'!',20)),
 NB('fout10','Lastig? Geen probleem!','Oefen 10 keer je lastige vragen',p=>rdN(p,r=>r.sub==='fout')>=10,1,BT(1,'!!',17)),
 NB('kerst5','Kerstoefenaar','Oefen op 5 dagen in december',p=>decDays(p)>=5,1,BS(1)),
 NB('boek5','Boekenwurm','Lees 5 verhalen',p=>(p.readStories||[]).length>=5,1,BT(1,'5',17)),
 NB('uitdager3','Drie keer weekwinnaar','Haal 3 weekuitdagingen',p=>(p.chalDone||[]).length>=3,1,BT(1,'3×',16)),
 NB('uitdager10','Weekkoning','Haal 10 weekuitdagingen',p=>(p.chalDone||[]).length>=10,2,BT(2,'10×',14)),
 NB('dagen30','Dertig oefendagen','Oefen op 30 verschillende dagen',p=>dagenOf(p)>=30,1,BT(1,'30')),
 NB('dagen60','Zestig oefendagen','Oefen op 60 verschillende dagen',p=>dagenOf(p)>=60,2,BT(2,'60')),
 NB('sterren500','500 vliegjes gevangen','Vang in totaal 500 vliegjes. De vliegjes die je al hebt geruild tellen ook mee',p=>starsOf(p)>=500,1,BS(1)),
 NB('verz25','Verzamelaar','Heb 25 spullen in De Vijver',p=>myItems(p)>=25,1,BT(1,'25')),
 NB('verz60','Grote verzamelaar','Heb 60 spullen in De Vijver',p=>myItems(p)>=60,2,BT(2,'60')),
 NB('superbrein','Superbrein','Maak 3 keer een proeftoets zonder fouten',p=>rdN(p,r=>r.sub==='proef'&&r.tot>=10&&r.n===r.tot)>=3,2,BS(2),1),
 NB('alles_badges','Meester van alles','Haal alle andere badges',p=>BADGES.filter(b=>b[0]!=='alles_badges'&&b[3](p)).length>=BADGES.length-1,3,BS(3),1));
/* ---------- badges 2: totaal 100, met rubrieken en voortgang ---------- */
const PRG={};
const okT=p=>Math.max(p.okTot||0,okN(p));
const skN=sk=>p=>(p.log||[]).filter(x=>x.ok&&x.skill===sk).length;
const subN=sb=>p=>okN(p,sb);
const gmN=k=>p=>(p.games||{})[k]||0;
const dgN=p=>dagenOf(p);
const st3=p=>rdN(p,r=>r.stars>=3);
const rdS=p=>(p.readStories||[]).length;
const chN=p=>(p.chalDone||[]).length;
const foutN=p=>rdN(p,r=>r.sub==='fout');
const CT=(k,n,d,r,ic,g,t)=>{PRG[k]=[g,t];return NB(k,n,d,p=>g(p)>=t,r,ic)};
Object.assign(PRG,{reeks3:[strk,3],reeks7:[strk,7],reeks14:[strk,14],reeks30:[strk,30],reeks100:[strk,100],honderd:[okT,100],duizend:[okT,1000],vijfhonderd:[okT,500],tweeduizend:[okT,2000],vijfduizend:[okT,5000],rij10:[bestRun,10],rij25:[bestRun,25],ster10:[st3,10],ster50:[st3,50],rekenmeester:[subN('rekenen'),200],taalmeester:[subN('taal'),200],leesmeester:[subN('lezen'),150],spel5:[gamesDone,5],spel9:[gamesDone,9],tafel:[gmN('tafel'),15],pizza:[gmN('pizza'),8],regen:[gmN('regen'),15],tafel25:[gmN('tafel'),25],pizza14:[gmN('pizza'),14],regen25:[gmN('regen'),25],dagen30:[dgN,30],dagen60:[dgN,60],sterren500:[starsOf,500],verz25:[myItems,25],verz60:[myItems,60],boek5:[rdS,5],uitdaging:[chN,1],uitdager3:[chN,3],uitdager10:[chN,10],kerst5:[decDays,5],fout1:[foutN,1],fout10:[foutN,10]});
BADGES.push(
 CT('reeks5','Vijf dagen','Oefen 5 dagen achter elkaar',0,BT(0,'5',17),strk,5),
 CT('reeks21','Drie weken','Oefen 21 dagen achter elkaar',2,BT(2,'21'),strk,21),
 CT('reeks50','Vijftig dagen','Oefen 50 dagen achter elkaar',2,BT(2,'50'),strk,50),
 CT('dagen10','Tien oefendagen','Oefen op 10 verschillende dagen',0,BT(0,'10'),dgN,10),
 CT('dagen100','Honderd oefendagen','Oefen op 100 verschillende dagen',3,BT(3,'100',12),dgN,100),
 CT('goed25','25 goed','Beantwoord 25 vragen goed',0,BT(0,'25'),okT,25),
 CT('goed250','250 goed','Beantwoord 250 vragen goed',1,BT(1,'250',12),okT,250),
 CT('goed10000','10.000 goed','Beantwoord 10.000 vragen goed',3,BT(3,'10K',13),okT,10000),
 CT('rij5','5 op rij','Beantwoord 5 vragen achter elkaar goed',0,BT(0,'5×'),bestRun,5),
 CT('rij15','15 op rij','Beantwoord 15 vragen achter elkaar goed',1,BT(1,'15×'),bestRun,15),
 CT('rij50','50 op rij','Beantwoord 50 vragen achter elkaar goed',3,BT(3,'50×'),bestRun,50),
 CT('tafels50','Tafelknobbel','Beantwoord 50 tafelvragen goed',0,BT(0,'×',20),skN('tafels'),50),
 CT('tafels150','Tafelbaas','Beantwoord 150 tafelvragen goed',1,BT(1,'×',20),skN('tafels'),150),
 CT('breuken40','Breukenbouwer','Beantwoord 40 breukvragen goed',0,BT(0,'½',18),skN('breuken'),40),
 CT('breuken120','Breukenmeester','Beantwoord 120 breukvragen goed',1,BT(1,'½',18),skN('breuken'),120),
 CT('procent40','Procentenpro','Beantwoord 40 procentvragen goed',0,BT(0,'%',20),skN('procenten'),40),
 CT('meten40','Meetmeester','Beantwoord 40 vragen over meten goed',0,BT(0,'cm',13),skN('meten'),40),
 CT('delen50','Deelkampioen','Beantwoord 50 deelsommen goed',0,BT(0,'÷',20),skN('delen'),50),
 CT('hoofd100','Hoofdrekenaar','Beantwoord 100 hoofdrekenvragen goed',1,BT(1,'+−',14),skN('hoofdrekenen'),100),
 CT('reken50','Rekenstarter','Beantwoord 50 rekenvragen goed',0,BT(0,'+',20),subN('rekenen'),50),
 CT('reken500','Rekenkampioen','Beantwoord 500 rekenvragen goed',2,BT(2,'×÷',15),subN('rekenen'),500),
 CT('werkw50','Werkwoordheld','Beantwoord 50 werkwoordvragen goed',0,BT(0,'dt',14),skN('werkwoorden'),50),
 CT('werkw150','Werkwoordkampioen','Beantwoord 150 werkwoordvragen goed',1,BT(1,'dt',14),skN('werkwoorden'),150),
 CT('spell50','Spellingvos','Beantwoord 50 spellingvragen goed',0,BT(0,'ij',14),skN('spelling'),50),
 CT('spell150','Spellingmeester','Beantwoord 150 spellingvragen goed',1,BT(1,'ij',14),skN('spelling'),150),
 CT('gramm40','Zinsdokter','Beantwoord 40 vragen over zinnen goed',0,BT(0,'pv',14),skN('grammatica'),40),
 CT('gramm120','Zinsprofessor','Beantwoord 120 vragen over zinnen goed',1,BT(1,'pv',14),skN('grammatica'),120),
 CT('woord50','Woordkenner','Beantwoord 50 woordenschatvragen goed',0,BT(0,'Aa',15),skN('woordenschat'),50),
 CT('woord150','Woordenwijs','Beantwoord 150 woordenschatvragen goed',1,BT(1,'Aa',15),skN('woordenschat'),150),
 CT('taal50','Taalstarter','Beantwoord 50 taalvragen goed',0,BT(0,'Aa',15),subN('taal'),50),
 CT('taal500','Taalkampioen','Beantwoord 500 taalvragen goed',2,BT(2,'Aa',15),subN('taal'),500),
 CT('lees50','Leesstarter','Beantwoord 50 leesvragen goed',0,BT(0,'?',18),subN('lezen'),50),
 CT('lees400','Leeskampioen','Beantwoord 400 leesvragen goed',2,BT(2,'?!',16),subN('lezen'),400),
 CT('feit25','Feitenvinder','Beantwoord 25 vragen over feit of mening goed',0,BT(0,'F',18),skN('feitmening'),25),
 CT('feit80','Feitenkenner','Beantwoord 80 vragen over feit of mening goed',1,BT(1,'F',18),skN('feitmening'),80),
 CT('boek1','Eerste verhaal','Lees je eerste verhaal',0,BT(0,'1',17),rdS,1),
 CT('boek15','Boekenkoning','Lees 15 verhalen',2,BT(2,'15'),rdS,15),
 CT('spel1','Eerste spel','Haal een record in je eerste spel',0,BT(0,'1',17),gamesDone,1),
 CT('spel3','Spelletjesvriend','Haal een record in 3 spellen',0,BT(0,'3',17),gamesDone,3),
 CT('spel12','Alle twaalf','Haal een record in alle 12 spellen',3,BT(3,'12'),gamesDone,12),
 CT('dash10','Kikkerdasher','Haal 10 bij Kikkerdash',0,BT(0,'10'),gmN('dash'),10),
 CT('dash25','Kikkerdash-held','Haal 25 bij Kikkerdash',1,BT(1,'25'),gmN('dash'),25),
 CT('dash40','Kikkerdash-koning','Haal 40 bij Kikkerdash',2,BT(2,'40'),gmN('dash'),40),
 CT('feit10','Feitelijk goed','Haal 10 van 10 bij Feit of mening',1,BT(1,'10'),gmN('feit'),10),
 CT('ontleed10','Ontleedmeester','Haal 10 van 10 bij Ontleden',1,BT(1,'10'),gmN('ontleed'),10),
 CT('doel1','Dagdoel','Haal het dagdoel van 3 spellen',0,BS(0),p=>p.goalN||0,1),
 CT('doel5','Dagdoel 5 keer','Haal het dagdoel 5 keer',1,BS(1),p=>p.goalN||0,5),
 CT('doel20','Dagdoel 20 keer','Haal het dagdoel 20 keer',2,BS(2),p=>p.goalN||0,20),
 CT('sterren100','100 vliegjes gevangen','Vang in totaal 100 vliegjes. De vliegjes die je al hebt geruild tellen ook mee',0,BS(0),starsOf,100),
 CT('sterren1000','1000 vliegjes gevangen','Vang in totaal 1000 vliegjes. De vliegjes die je al hebt geruild tellen ook mee',2,BS(2),starsOf,1000),
 CT('sterren2500','2500 vliegjes gevangen','Vang in totaal 2500 vliegjes. De vliegjes die je al hebt geruild tellen ook mee',3,BS(3),starsOf,2500),
 CT('ster1','Drie sterren','Haal 3 sterren in een sprong',0,BT(0,'3★',14),st3,1),
 CT('ster25','Sterrenvanger','Haal 25 keer 3 sterren in een sprong',1,BT(1,'25★',12),st3,25),
 CT('ster100','Sterrenregen','Haal 100 keer 3 sterren in een sprong',3,BT(3,'100★',10),st3,100),
 CT('verz10','Eerste spulletjes','Heb 10 spullen in De Vijver',0,BT(0,'10'),myItems,10),
 CT('verz40','Spullenverzamelaar','Heb 40 spullen in De Vijver',1,BT(1,'40'),myItems,40),
 CT('verz100','Vijver vol','Heb 100 spullen in De Vijver',3,BT(3,'100',12),myItems,100));
const BCATS=[['reeks','Reeks en dagen'],['goed','Goed zo'],['reken','Rekenen'],['taal','Taal'],['lezen','Lezen'],['spel','Spellen'],['ster','Vliegjes en De Vijver'],['uitd','Uitdagingen'],['spec','Speciaal']];
const BCAT={};
Object.entries({
 reeks:'reeks3 reeks5 reeks7 reeks14 reeks21 reeks30 reeks50 reeks100 dagen10 dagen30 dagen60 dagen100',
 goed:'goed25 honderd goed250 vijfhonderd duizend tweeduizend vijfduizend goed10000 rij5 rij10 rij15 rij25 rij50',
 reken:'rekenmeester reken50 reken500 tafels50 tafels150 breuken40 breuken120 procent40 meten40 delen50 hoofd100',
 taal:'taalmeester taal50 taal500 werkw50 werkw150 spell50 spell150 gramm40 gramm120 woord50 woord150',
 lezen:'leesmeester lees50 lees400 feit25 feit80 boek1 boek5 boek15',
 spel:'tafel pizza regen tafel25 pizza14 regen25 spel1 spel3 spel5 spel9 spel12 dash10 dash25 dash40 feit10 ontleed10 doel1 doel5 doel20',
 ster:'ster1 ster10 ster25 ster50 ster100 sterren100 sterren500 sterren1000 sterren2500 verz10 verz25 verz40 verz60 verz100',
 uitd:'uitdaging uitdager3 uitdager10'}).forEach(([c,l])=>l.split(' ').forEach(k=>BCAT[k]=c));
const bcatOf=b=>BCAT[b[0]]||'spec';
const bprog=(b,p)=>{const x=PRG[b[0]];if(!x)return null;const v=Math.min(x[0](p),x[1]);return[v,x[1]]};
const bnum=n=>Number(n).toLocaleString('nl-NL');
const bTile=(b,p,got)=>{const has=got.includes(b[0]),hid=b[6]&&!has,nm=hid?'???':b[1],pg=!has&&!hid?bprog(b,p):null;
  return `<button class="bdg r${rarOf(b)} ${has?'':'off'}" data-b="${b[0]}" role="listitem" aria-label="${esc(nm)}${has?', gehaald':', nog niet gehaald'}">${hid?BIC('#9AA8AE','<text x="30" y="37" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="22" fill="#6B7B83">?</text>'):b[4]}<b>${esc(nm)}</b>${pg?`<span class="bpg"><i style="width:${pg[0]/pg[1]*100}%"></i></span><small class="num">${bnum(pg[0])} / ${bnum(pg[1])}</small>`:''}</button>`};
function badgeSum(p,got){const T=p.badgeT||{};
  const recent=got.map(k=>BADGES.find(x=>x[0]===k)).filter(Boolean).sort((a,b)=>(T[b[0]]||0)-(T[a[0]]||0)||rarOf(b)-rarOf(a)).slice(0,4);
  let best=null;BADGES.forEach(b=>{if(got.includes(b[0])||!PRG[b[0]])return;const[v,t]=bprog(b,p),f=v/t;if(f<1&&(!best||f>best.f))best={b,v,t,f}});
  return `<div class="bsumc"><h4>Badges<span class="bcount num">${got.length} van ${BADGES.length}</span><button class="hlp" data-help="badges" aria-label="Uitleg">?</button></h4><div class="bmeter"><i style="width:${got.length/BADGES.length*100}%"></i></div>${recent.length?`<div class="brecent" role="list">${recent.map(b=>bTile(b,p,got)).join('')}</div>`:'<p class="bnone">Maak een sprong en haal je eerste badge.</p>'}${best?`<div class="bnext" data-b="${best.b[0]}" role="button" tabindex="0"><span class="bnic">${best.b[4]}</span><span class="bnt"><b>Bijna: ${esc(best.b[1])}</b><small class="num">${bnum(best.v)} van ${bnum(best.t)}${/^sterren/.test(best.b[0])?' vliegjes gevangen':''}</small><span class="meter"><i style="width:${best.f*100}%"></i></span></span></div>`:''}<button class="btn2 dark ball" data-allb>Alle badges</button></div>`}
function openBadges(){const p=P();if(!p)return;let o=document.getElementById('bdgPage');
  if(!o){o=document.createElement('div');o.id='bdgPage';o.className='bpage';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Alle badges');document.body.appendChild(o);
    const close=()=>{o.classList.remove('on');document.body.classList.remove('bplock')};
    o.addEventListener('click',e=>{if(e.target.closest('[data-bpx]'))return close();const j=e.target.closest('[data-bj]');if(j){const t=o.querySelector('#bs-'+j.dataset.bj);t&&t.scrollIntoView({behavior:'smooth',block:'start'});return}const t=e.target.closest('.bdg,.bnext');if(!t)return;const d=BADGES.find(x=>x[0]===t.dataset.b);if(d){sTap();badgeSheet(d,!t.classList.contains('off'))}});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&o.classList.contains('on')&&!document.querySelector('#bdgSheet.on'))close()})}
  const got=BADGES.filter(b=>b[3](p)).map(b=>b[0]);
  const sec=BCATS.map(([c,n])=>{const l=BADGES.map((b,i)=>[b,i]).filter(x=>bcatOf(x[0])===c).sort((x,y)=>rarOf(x[0])-rarOf(y[0])||((PRG[x[0][0]]||[0,0])[1]-(PRG[y[0][0]]||[0,0])[1])||x[1]-y[1]).map(x=>x[0]);return{c,n,l,g:l.filter(b=>got.includes(b[0])).length}}).filter(s=>s.l.length);
  o.innerHTML=`<div class="bphead"><button class="bpback" data-bpx aria-label="Terug"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="bpt"><h2>Badges</h2><small class="num">${got.length} van ${BADGES.length} gehaald</small></div><span class="bmeter"><i style="width:${got.length/BADGES.length*100}%"></i></span></div><nav class="bchips" aria-label="Rubrieken">${sec.map(s=>`<button data-bj="${s.c}">${s.n} <b class="num">${s.g}/${s.l.length}</b></button>`).join('')}</nav><div class="bpbody">${sec.map(s=>`<section id="bs-${s.c}"><h3>${s.n}<span class="num">${s.g} van ${s.l.length}</span></h3><div class="bgrid" role="list">${s.l.map(b=>bTile(b,p,got)).join('')}</div></section>`).join('')}</div>`;
  document.body.classList.add('bplock');o.classList.add('on');o.querySelector('.bpbody').scrollTop=0;
  if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches)gsap.from('#bdgPage .bdg:not(.off)',{scale:.6,opacity:0,duration:.3,stagger:.015,ease:'back.out(2)'})}
/* ---------- motivatie: slaapblad, dagopdrachten, hoofdstukken, kisten, vieringen, verhalen, gezinsrace ---------- */
const todayKey=()=>dayOf(Date.now());
const isToday=t=>dayOf(t)===todayKey();
function party(n=70){const G=window.gsap;if(!G||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cs=['#FFC531','#2FC468','#FF5A36','#7EC8FF','#E8559A','#fff'];for(let i=0;i<n;i++){const d=document.createElement('i');d.className='conf';d.style.background=cs[i%cs.length];d.style.left=(40+Math.random()*20)+'vw';document.body.appendChild(d);G.fromTo(d,{y:'60vh',x:0,rotate:0,opacity:1},{y:-80-Math.random()*300,x:(Math.random()-.5)*700,rotate:Math.random()*720,duration:.9+Math.random()*.5,ease:'power2.out',onComplete:()=>G.to(d,{y:'+=520',opacity:0,duration:1.4,ease:'power1.in',onComplete:()=>d.remove()})})}}
function cele(title,text,acc,btn){const p=P();let m=$('#cele');if(!m){m=document.createElement('div');m.id='cele';m.className='cele';document.body.appendChild(m)}
  m.innerHTML=`<div class="celeb" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="celef">${frog(p.c,140,'blij',acc||p.outfit||'')}</div><h2>${esc(title)}</h2><p>${text}</p><div class="celeacts">${acc?`<button class="big sun" data-c="wear">Zet hem op!</button><button class="ghost" data-c="x">Later</button>`:`<button class="big sun" data-c="x">${esc(btn||'Top!')}</button>`}</div></div>`;
  m.classList.add('on');party();SFX.level();const f=m.querySelector('.fk');if(f&&window.Kikker)setTimeout(()=>Kikker.hop(f),300);
  m.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c==='wear'&&acc){const sl=slotOf(acc);p.outfit=[...outfitArr(p).filter(x=>slotOf(x)!==sl),acc].join('+');save()}m.classList.remove('on');if(document.querySelector('#v-home.on,#v-home.active'))R.home()}}
// 1. slaapblad (reeksbevriezer): 1 per week, maximaal 2. Mis je een dag, dan slaapt je kikker en blijft je reeks staan.
function freezeTick(p){
  const wk=Math.floor(weekStart()/6048e5);if(p.frzWk!==wk){p.freezes=Math.min(2,(p.freezes==null?0:p.freezes)+1);p.frzWk=wk}
  p.frozen=p.frozen||[];const days=new Set((p.rounds||[]).map(r=>dayOf(r.t))),fr=new Set(p.frozen),t=todayKey();
  if(!days.size)return;const last=Math.max(...[...days,...fr].filter(d=>d<t));if(!isFinite(last))return;
  const gap=[];for(let d=last+864e5;d<t;d+=864e5){const dd=dayOf(d+3*36e5);if(!days.has(dd)&&!fr.has(dd))gap.push(dd)}
  if(p.pauseUntil){const pu=dayOf(Date.parse(p.pauseUntil+'T12:00:00'));const paused=gap.filter(d=>d<=pu);if(paused.length){p.frozen=[...p.frozen,...paused].slice(-60);save();gap.splice(0,gap.length,...gap.filter(d=>d>pu))}}
  if(gap.length&&gap.length<=(p.freezes||0)){p.frozen=[...p.frozen,...gap].slice(-30);p.freezes-=gap.length;save();setTimeout(()=>toast(`Je kikker sliep ${gap.length===1?'een dag':gap.length+' dagen'} op een slaapblad. Je reeks blijft staan!`),800)}
}
// 3. hoofdstukken op de vijver
const HOOFD=['De vijver','Het riet','De waterlelies','De beek','De waterval','Het eiland','De molen','De rivier','Het meer','De zee'];
const CHEST=['hoed','bloem','vlinder','zwem','ster'];
/* stappen op de route: verhalen tellen niet mee, een proeftoets alleen als hij er serieus tijd voor nam (minstens 4 seconden per vraag) */
function routeCount(p){return (p.rounds||[]).filter(r=>r.sub!=='verhaal'&&!(r.sub==='proef'&&(r.secs||0)<(r.tot||1)*4)).length}
function chapterOf(p){const dn=routeCount(p);const lvl=Math.floor(dn/10);return{lvl,pos:dn%10,name:HOOFD[lvl%HOOFD.length]}}
// 4. dagopdrachten
const QUESTS=[
 {t:'Maak 1 sprong',f:p=>(p.rounds||[]).filter(r=>isToday(r.t)).length,n:1},
 {t:'Beantwoord 10 vragen goed',f:p=>(p.log||[]).filter(x=>x.ok&&isToday(x.t)).length,n:10},
 {t:'5 goed op rij',f:p=>{let b=0,c=0;(p.log||[]).filter(x=>isToday(x.t)).forEach(x=>{c=x.ok?c+1:0;b=Math.max(b,c)});return b},n:5},
 {t:'Oefen 2 verschillende vakken',f:p=>new Set((p.log||[]).filter(x=>isToday(x.t)&&['rekenen','taal','lezen'].includes(x.sub)).map(x=>x.sub)).size,n:2},
 {t:'Haal 3 sterren in een sprong',f:p=>(p.rounds||[]).some(r=>isToday(r.t)&&r.stars>=3)?1:0,n:1},
 {t:'Oefen 8 minuten',f:p=>Math.floor((p.log||[]).filter(x=>isToday(x.t)).reduce((a,x)=>a+(x.ms||0),0)/60000),n:8},
 {t:'Speel een spel',f:p=>p.gameDay&&isToday(p.gameDay)?1:0,n:1},
 {t:'Lees een verhaal',f:p=>(p.rounds||[]).some(r=>isToday(r.t)&&r.sub==='verhaal')?1:0,n:1}];
function questsOf(p){const d=new Date();const seed=d.getFullYear()*400+d.getMonth()*32+d.getDate();const idx=[0];let k=seed;while(idx.length<3){k=(k*9301+49297)%233280;const i=1+k%(QUESTS.length-1);if(!idx.includes(i))idx.push(i)}return idx.map(i=>({...QUESTS[i],v:Math.min(QUESTS[i].n,QUESTS[i].f(p))}))}

function badgeSheet(d,got,fresh,more){let o=document.getElementById('bdgSheet');if(!o){o=document.createElement('div');o.id='bdgSheet';o.className='bsheet';document.body.appendChild(o);o.addEventListener('click',e=>{if(e.target===o||e.target.closest('[data-bx]'))o.classList.remove('on')});document.addEventListener('keydown',e=>{if(e.key==='Escape')o.classList.remove('on')})}
  const r=rarOf(d),hid=d[6]&&!got,fx=got&&r>=1,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  o.className='bsheet r'+r+(fresh?' fresh':'');o.style.setProperty('--rc',BRC[r]);
  const ico=hid?BIC('#9AA8AE','<text x="30" y="38" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="24" fill="#6B7B83">?</text>'):d[4];
  const top=fresh?(r>=1?`<div class="bsrare">${RNA[r]} badge!</div>`:'<div class="bsnew">Nieuwe badge!</div>'):(got&&r>=1?`<div class="bsrare sm">${RNN[r]}</div>`:'');
  o.innerHTML=`${fresh&&r>=2?'<i class="bsglow"></i>':''}<div class="bsbox${fresh&&r>=2?' shake':''}" role="dialog" aria-modal="true" aria-label="${esc(hid?'Geheime badge':d[1])}"><button class="bsx" data-bx aria-label="Sluiten"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>${top}<div class="bsic${got?'':' off'}${fresh?' pop':''}${fx?' fx':''}">${ico}</div><h3>${hid?'Geheime badge':esc(d[1])}</h3><span class="bsst${got?' ok':''}">${got?'Gehaald!':'Nog niet gehaald'}</span><p>${hid?'Dit is een geheime badge. Blijf oefenen, dan ontdek je hoe je hem krijgt!':esc(d[2])}</p>${(()=>{const q=!got&&!hid?bprog(d,P()):null;return q?`<div class="bsprog"><span class="meter"><i style="width:${q[0]/q[1]*100}%"></i></span><small class="num">${bnum(q[0])} van ${bnum(q[1])}${/^sterren/.test(d[0])?' gevangen':''}</small></div>`:''})()}${more>0?`<p class="bsmore">En nog ${more} badge${more>1?'s':''}! Kijk bij je voortgang.</p>`:''}<button class="big sun" data-bx>${got?'Super!':'Ik ga ervoor'}</button></div>`;
  o.classList.add('on');
  if(got&&!fresh){try{r>=2?SFX.fanfare(1):SFX.level()}catch(e){}}
  if(fresh){try{SFX.fanfare(r)}catch(e){}
    const plan=[[[90,0],[50,450]],[[110,0],[70,450],[60,950]],[[140,0],[100,420],[100,850],[70,1300]],[[160,0],[110,400],[110,800],[110,1250],[90,1700],[90,2200]]][r];
    plan.forEach(([n,t])=>setTimeout(()=>{try{party(n)}catch(e){}},t));
    if(!calm)try{buzz([[0],[40],[50,30,90],[60,40,60,40,180]][r])}catch(e){}}}
function questCard(p){const q=questsOf(p),all=q.every(x=>x.v>=x.n);
  if(all&&p.questDay!==todayKey()){p.questDay=todayKey();p.bonus=(p.bonus||0)+3;save();setTimeout(()=>cele('Alle opdrachten gehaald!','Je vangt <b>3 extra vliegjes</b>. Morgen staan er nieuwe opdrachten klaar.'),700)}
  return `<div class="pcard quests"><h4>Opdrachten van vandaag<span class="qrew${all?' got':''}">${all?'Gehaald':'+3 '+fly()}</span><button class="hlp" data-help="opdrachten" aria-label="Uitleg">?</button></h4>${q.map(x=>`<div class="qst${x.v>=x.n?' done':''}"><span class="qck" aria-hidden="true">${x.v>=x.n?'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</span><span class="qt">${esc(x.t)}</span><span class="qn num">${x.v}/${x.n}</span></div>`).join('')}<small>${all?'Allemaal gehaald! +3 vliegjes':'Haal ze alle 3 voor 3 extra vliegjes'}</small></div>`}
// 7. gezinsrace (alleen kinderen op dit apparaat)
function taskCard(p){const t=(p&&p.tasks)||[];if(!t.length)return '';return `<div class="pcard quests"><h4>Taak van je juf of meester<button class="hlp" data-help="taak" aria-label="Uitleg">?</button></h4>${t.map(x=>`<div class="qst${x.v>=x.n?' done':''}"><span class="qck">${x.v>=x.n?'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</span><span class="qt">${esc(safeTxt(x.title,'Taak van je juf of meester'))}<br><small>klaar voor ${new Date(x.due).toLocaleDateString('nl-NL',{weekday:'long',day:'numeric',month:'long'})}</small></span>${x.v>=x.n?'<span class="qn num">Klaar!</span>':`<span class="qn num">${x.v}/${x.n}</span><button class="btn2 dark tgo" data-task="${x.kind==='skill'?'skill:'+esc(x.key):esc(x.key)}">Start</button>`}</div>`).join('')}</div>`}
function classRaceCard(p){const r=p&&p.race;if(!Array.isArray(r)||r.length<2)return '';return `<div class="pcard fam"><h4>Klasrace ${esc(safeTxt(p.className,''))}<button class="hlp" data-help="klasrace" aria-label="Uitleg">?</button></h4>${r.slice(0,8).map((x,i)=>`<div class="famr${x.me?' me':''}"><b class="num">${i+1}</b>${frog(x.color||'#17964A',34,'blij','')}<span>${esc(safeTxt(x.nickname,'Kikker'))}</span><em class="num">${x.n} goed</em></div>`).join('')}<small>Je juf of meester heeft de klasrace aangezet.</small></div>`}
function familyCard(){if(S.profiles.length<2)return '';const w=weekStart();const rows=S.profiles.map(k=>({k,n:(k.log||[]).filter(x=>x.ok&&x.t>=w).length})).sort((a,b)=>b.n-a.n);
  return `<div class="pcard fam"><h4>Gezinsrace deze week<button class="hlp" data-help="gezin" aria-label="Uitleg">?</button></h4>${rows.map((r,i)=>`<div class="famr${r.k.id===cur?' me':''}"><b class="num">${i+1}</b>${frog(r.k.c,34,'blij',r.k.outfit||'')}<span>${esc(r.k.name)}</span><em class="num">${r.n} goed</em></div>`).join('')}<small>Elke maandag begint de race opnieuw.</small></div>`}
// 5. de kikker praat (met een knipoog)
function frogLine(p){const s=streakOf(p),h=new Date().getHours(),q=questsOf(p).filter(x=>x.v<x.n).length,rt=(p.rounds||[]).filter(r=>isToday(r.t)).length;
  const L=[];if(!rt){L.push(h<12?'Goeiemorgen! Mijn blad is nog koud. Spring je mee?':h<18?'Kwaak! Ik zit hier al de hele middag te wachten.':'Nog even een sprong voor het slapen?');if(s>=2)L.push(`${s} dagen op rij! Laat ons niet in het water vallen.`)}
  else{L.push(rt>=2?'Wat een sprongen vandaag. Mijn pootjes tintelen!':'Lekker gesprongen! Ik heb er een vlieg van gevangen.');if(q)L.push(`Nog ${q} ${q===1?'opdracht':'opdrachten'} en ik vang extra vliegjes. Help je mee?`)}
  if((p.freezes||0)>0&&s>=3)L.push(`Ik heb ${p.freezes} ${p.freezes===1?'slaapblad':'slaapbladen'}. Mis je een dag, dan doe ik een dutje.`);
  return L[Math.floor(Math.random()*L.length)]}
// 6. verhalen voor begrijpend lezen
const VERHALEN=[
 {id:'v1',titel:'Kiki en de verdwenen vlieg',tekst:['Kiki de kikker zat elke ochtend op hetzelfde blad. Daar kwam altijd om acht uur een dikke vlieg langs. Maar vandaag bleef het stil.','Kiki keek naar links en naar rechts. Toen zag ze dat de wind het blad naar de andere kant van de vijver had geblazen. Ze zat helemaal niet op haar vaste plek!','Snel sprong ze terug, van blad naar blad. Precies om acht uur zoemde de vlieg voorbij. Kiki lachte. "Niet de vlieg was verdwenen," dacht ze, "maar ik."'],
  vragen:[{q:'Waarom kwam de vlieg niet langs?',o:['De vlieg was ziek','Kiki zat op een andere plek','Het was te laat','De vlieg was bang'],a:1,s:'conclusie',u:'Lees de tweede alinea: de wind had het blad weggeblazen.'},
   {q:'Naar wie verwijst "ze" in "Toen zag ze dat de wind..."?',o:['De vlieg','De wind','Kiki','De vijver'],a:2,s:'verwijswoord',u:'Kijk welk dier in de zin ervoor iets doet.'},
   {q:'Wat is de hoofdgedachte van dit verhaal?',o:['Vliegen zijn lekker','Kiki dacht dat de vlieg weg was, maar zij was zelf verplaatst','De wind is gevaarlijk','Kikkers kunnen goed springen'],a:1,s:'hoofdgedachte',u:'Waar gaat het hele verhaal over, niet één stukje?'},
   {q:'Hoe voelde Kiki zich aan het eind?',o:['Boos','Bang','Vrolijk','Moe'],a:2,s:'woordbetekenis',u:'In de laatste alinea staat wat Kiki doet.'}]},
 {id:'v2',titel:'De brug van riet',tekst:['In het riet woonden twee families: de kikkers aan de ene kant van de beek en de eenden aan de andere kant. Ze praatten bijna nooit met elkaar, want de beek was te breed om over te steken.','Op een dag stelde Bram, de jongste kikker, voor om samen een brug te bouwen. De eenden waren eerst niet enthousiast. "Wij kunnen toch gewoon zwemmen?" zeiden ze.','Maar toen de eendjes zagen dat de kleinste eendjes de stroming niet aankonden, hielpen ze mee. Na drie dagen stond er een stevige brug van riet. Sindsdien vieren de families elk jaar samen het bruggenfeest.'],
  vragen:[{q:'Waarom praatten de families bijna nooit met elkaar?',o:['Ze hadden ruzie','De beek was te breed','Ze spraken een andere taal','Ze woonden ver weg'],a:1,s:'conclusie',u:'Het staat in de eerste alinea, na het woord "want".'},
   {q:'Wat betekent "niet enthousiast" in dit verhaal?',o:['Heel blij','Niet zo zin in','Heel boos','Erg moe'],a:1,s:'woordbetekenis',u:'Lees wat de eenden daarna zeggen.'},
   {q:'Waardoor gingen de eenden toch helpen?',o:['Bram gaf ze eten','De kleine eendjes konden de stroming niet aan','Het ging regenen','De kikkers dreigden'],a:1,s:'conclusie',u:'Kijk naar het begin van de laatste alinea.'},
   {q:'Wat is het doel van deze tekst?',o:['Informeren over bruggen','Je overhalen om te zwemmen','Een verhaal vertellen dat leert dat samenwerken helpt','Uitleggen hoe riet groeit'],a:2,s:'tekstdoel',u:'Is dit een verhaal, een uitleg of reclame?'}]},
 {id:'v3',titel:'Het geheim van de oude molen',tekst:['Achter de vijver stond een oude molen. De wieken draaiden al jaren niet meer. Iedereen zei dat er een spook woonde, omdat je er \'s nachts gekraak hoorde.','Saar de kikker geloofde dat niet. Op een avond nam ze een lampje mee en sloop naar binnen. Het gekraak werd harder. Haar hart bonsde in haar keel.','In de hoek vond ze geen spook, maar een uilenfamilie met drie jonge uilen. Het gekraak kwam van de oude vloer waarop ze heen en weer liepen. Saar vertelde het de volgende ochtend aan iedereen. Nu gaan de kikkers er overdag op bezoek.'],
  vragen:[{q:'Waarom dachten de dieren dat er een spook woonde?',o:['Ze zagen een wit laken','Ze hoorden \'s nachts gekraak','De wieken draaiden vanzelf','Er brandde licht'],a:1,s:'conclusie',u:'In de eerste alinea staat de reden na "omdat".'},
   {q:'Wat betekent "haar hart bonsde in haar keel"?',o:['Ze had keelpijn','Ze was erg zenuwachtig','Ze was heel blij','Ze moest hoesten'],a:1,s:'woordbetekenis',u:'Hoe voel je je als je ergens alleen in het donker naar binnen sluipt?'},
   {q:'Is dit een feit of een mening: "Er woont een spook in de molen."?',o:['Een feit, het is waar','Een mening, het blijkt niet waar te zijn'],a:1,s:'feitmening',u:'Wat vond Saar uiteindelijk in de molen?'},
   {q:'Wat gebeurde er eerst?',o:['Saar vond de uilen','Saar vertelde het aan iedereen','Saar sloop met een lampje naar binnen','De kikkers gingen op bezoek'],a:2,s:'volgorde',u:'Zet de gebeurtenissen op een rij.'}]},
{id:'v4',titel:'De grote zwemwedstrijd',tekst:['Elk jaar is er in de vijver een zwemwedstrijd. Dit jaar deed Tim de kikker voor het eerst mee. Hij had wekenlang elke ochtend geoefend, ook als het regende.','Bij de start stond hij naast Otto de otter, de snelste zwemmer van de hele beek. Tims pootjes trilden. "Je kunt het," fluisterde zijn zus.','Otto won, maar Tim werd tweede. Hij was drie seconden sneller dan vorig jaar bij het oefenen. Trots hield hij zijn zilveren schelp omhoog. "Volgend jaar," zei Otto lachend, "moet ik oppassen voor jou."'],
  vragen:[{q:'Wie won de zwemwedstrijd?',o:['Tim','Otto','Tims zus','Niemand'],a:1,s:'conclusie',u:'Lees het begin van de laatste alinea.'},{q:'Waarom trilden Tims pootjes?',o:['Het water was koud','Hij was zenuwachtig','Hij had pijn','Hij was moe van het oefenen'],a:1,s:'woordbetekenis',u:'Hoe voel je je vlak voor een wedstrijd naast de snelste zwemmer?'},{q:'Wat bedoelt Otto met "moet ik oppassen voor jou"?',o:['Tim is gevaarlijk','Tim wordt misschien sneller dan Otto','Otto stopt met zwemmen','Tim moet voorzichtig zijn'],a:1,s:'conclusie',u:'Tim wordt elk jaar sneller. Wat betekent dat voor Otto?'},{q:'Wat is de les van dit verhaal?',o:['Winnen is het belangrijkst','Oefenen helpt, ook als je niet wint','Otters zijn sneller dan kikkers','Je moet niet in de regen zwemmen'],a:1,s:'hoofdgedachte',u:'Waarom was Tim trots, terwijl hij niet won?'}]},
 {id:'v5',titel:'Een brief voor Opa Pad',tekst:['Lotte de kikker wilde Opa Pad een brief sturen. Opa woonde aan de andere kant van het bos en kon niet meer zo goed lopen.','Ze schreef over haar dag op school, over de nieuwe juf en over haar tekening van een libelle. Onderaan schreef ze: "Ik kom je zaterdag opzoeken. Ik neem de lekkerste vliegjes mee!"','Ze gaf de brief aan de postduif. Twee dagen later kwam er een antwoord. Opa schreef dat hij de tekening boven zijn bed had gehangen. En dat hij al zin had in zaterdag.'],
  vragen:[{q:'Waarom stuurde Lotte een brief?',o:['Opa woonde ver weg en kon slecht lopen','Ze moest dat van school','Ze had ruzie met opa','Opa was jarig'],a:0,s:'conclusie',u:'In de eerste alinea staat waar opa woont.'},{q:'Wie bracht de brief weg?',o:['Lotte zelf','De juf','De postduif','Opa Pad'],a:2,s:'conclusie',u:'Lees het begin van de laatste alinea.'},{q:'Waar verwijst "hij" naar in "dat hij de tekening boven zijn bed had gehangen"?',o:['De postduif','Opa Pad','De libelle','De juf'],a:1,s:'verwijswoord',u:'Wie schreef het antwoord terug?'},{q:'Wat gebeurde er als laatste?',o:['Lotte schreef de brief','Opa schreef terug','Lotte maakte een tekening','De postduif kreeg de brief'],a:1,s:'volgorde',u:'Zet de gebeurtenissen op volgorde. Wat komt in de laatste alinea?'}]},
 {id:'v6',titel:'Waarom kikkers kwaken',tekst:['Heb je in het voorjaar wel eens kikkers gehoord? Vooral \'s avonds kan het flink lawaai maken bij een sloot.','Mannetjeskikkers kwaken om vrouwtjes te lokken. Veel soorten hebben een kwaakblaas: een soort ballon onder de kin of aan de zijkant van de kop. Die blaast op en maakt het geluid harder, net als een luidspreker.','Elke soort heeft een eigen geluid. De groene kikker klinkt als een snel geratel, de boomkikker als een hoog "kek-kek-kek". Zo weten de vrouwtjes precies welke kikker er roept.'],
  vragen:[{q:'Wat voor tekst is dit?',o:['Een verhaal','Een informatieve tekst','Een reclame','Een gedicht'],a:1,s:'tekstdoel',u:'Leer je hier iets over echte kikkers, of is het verzonnen?'},{q:'Waarom kwaken mannetjeskikkers?',o:['Om vijanden weg te jagen','Om vrouwtjes te lokken','Omdat ze honger hebben','Om de weg te vinden'],a:1,s:'conclusie',u:'Het staat in het begin van de tweede alinea.'},{q:'Waarmee wordt de kwaakblaas vergeleken?',o:['Een trommel','Een luidspreker','Een fluit','Een bel'],a:1,s:'woordbetekenis',u:'Zoek het woord "net als".'},{q:'Is dit een feit of een mening: "Elke soort heeft een eigen geluid."?',o:['Een feit','Een mening'],a:0,s:'feitmening',u:'Kun je dit controleren, of vindt iemand dit alleen?'}]},
 {id:'v7',titel:'Het verloren sleuteltje',tekst:['Fien de kikker kon het sleuteltje van haar schatkistje niet meer vinden. Ze zocht onder haar blad, tussen het riet en zelfs in het modderige water.','Toen kwam haar vriend Bas langs. "Waar was je het laatst?" vroeg hij. Fien dacht na. Gisteren had ze bij de molen gespeeld en daarna een dutje gedaan op het grote blad.','Samen sprongen ze naar het grote blad. Daar, half verstopt onder een bloem, glinsterde iets. Het sleuteltje! "Je moet niet overal zoeken," zei Bas, "maar eerst nadenken waar je was."'],
  vragen:[{q:'Wat was Fien kwijt?',o:['Haar schatkistje','Een sleuteltje','Haar vriend Bas','Een bloem'],a:1,s:'conclusie',u:'Lees de eerste zin nog eens.'},{q:'Welke vraag hielp Fien het meest?',o:['Waar was je het laatst?','Wil je spelen?','Heb je honger?','Waar is de molen?'],a:0,s:'conclusie',u:'Wat vroeg Bas aan Fien?'},{q:'Waar vonden ze het sleuteltje?',o:['Bij de molen','In het water','Onder een bloem op het grote blad','Tussen het riet'],a:2,s:'conclusie',u:'Kijk in de laatste alinea.'},{q:'Wat is de tip van Bas?',o:['Zoek overal tegelijk','Denk eerst na waar je was','Vraag het aan de molen','Koop een nieuw sleuteltje'],a:1,s:'hoofdgedachte',u:'Wat zegt Bas aan het eind?'}]}];
function openVerhaal(id){const p=P();const v=VERHALEN.find(x=>x.id===id)||VERHALEN[0];let m=$('#story');if(!m){m=document.createElement('div');m.id='story';m.className='story';document.body.appendChild(m)}
  let i=-1,ok=0,tries=0;const t0=Date.now();
  const draw=()=>{if(i<0){m.innerHTML=`<div class="storyb"><button class="icon-btn sx" aria-label="Terug"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="stag">Verhaal</div><h2>${esc(v.titel)}</h2><button class="btn2 svoice" data-s="voor"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg> Lees voor</button><div class="stxt">${v.tekst.map(x=>`<p>${esc(x)}</p>`).join('')}</div><button class="big sun" data-s="go">Ik heb het gelezen</button></div>`}
    else if(i<v.vragen.length){const q=v.vragen[i];m.innerHTML=`<div class="storyb"><button class="icon-btn sx" aria-label="Terug"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="sprog" aria-hidden="true">${v.vragen.map((_,k)=>`<i class="${k<i?'d':k===i?'c':''}"></i>`).join('')}</div><div class="stag">Vraag ${i+1} van ${v.vragen.length}</div><h3>${esc(q.q)}</h3><button class="btn2 svoice" data-s="voorq"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg> Lees de vraag voor</button><div class="sopts">${q.o.map((o,k)=>`<button class="sopt" data-k="${k}">${esc(o)}</button>`).join('')}</div><details class="sback"><summary>Lees het verhaal nog eens</summary>${v.tekst.map(x=>`<p>${esc(x)}</p>`).join('')}</details><div class="skik"><div class="skf" id="skf" role="button" tabindex="0" aria-label="Kikker leest de vraag voor">${frog(p.c,64,'blij',p.outfit||'')}</div><div class="sbub" id="sfb">Lees goed. Dan kies je het antwoord.</div></div></div>`}
    else{const st=ok>=4?3:ok>=3?2:ok>=2?1:0;p.rounds.push({t:Date.now(),sub:'verhaal',n:ok,tot:v.vragen.length,stars:st,secs:Math.round((Date.now()-t0)/1000)});(p.readStories=p.readStories||[]).includes(v.id)||p.readStories.push(v.id);save();syncKid&&syncKid(p);
      m.innerHTML=`<div class="storyb" style="text-align:center"><div class="celef">${frog(p.c,110,'blij',p.outfit||'')}</div><h2>${ok===v.vragen.length?'Alles goed!':'Verhaal uit!'}</h2><p class="num">${ok} van ${v.vragen.length} goed in één keer</p><div class="stars3">${[0,1,2].map(k=>star(k<st)).join('')}</div><button class="big sun" data-s="x">Terug naar de vijver</button></div>`;if(st>=2)party(40);SFX.level()}};
  m.onclick=e=>{const sk=e.target.closest('#skf');if(sk&&i>=0&&i<v.vragen.length){const q=v.vragen[i];speakSegs([q.q,...q.o]);const f=sk.querySelector('.fk');f&&window.Kikker&&Kikker.hop&&Kikker.hop(f);return}const b=e.target.closest('button');if(!b)return;if(b.dataset.s==='voor'){speakSegs([v.titel,...v.tekst]);return}if(b.dataset.s==='voorq'){const q=v.vragen[i];speakSegs([q.q,...q.o]);return}speakSegs([]);if(b.classList.contains('sx')||b.dataset.s==='x'){m.classList.remove('on');R.home();return}
    if(b.dataset.s==='go'){i=0;tries=0;sTap();draw();return}
    if(b.classList.contains('sopt')){const q=v.vragen[i],k=+b.dataset.k;if(k===q.a){b.classList.add('ok');if(!tries)ok++;p.log.push({t:Date.now(),sub:'lezen',skill:q.s,ok:!tries,ms:15000});sGood();m.querySelectorAll('.sopt').forEach(x=>x.disabled=true);$('#sfb').className='sbub ok';$('#sfb').innerHTML='<b>'+pick(['Goed zo!','Super!','Helemaal goed!','Ja, dat klopt!'])+'</b>';{const sk=$('#skf');sk.innerHTML=frog(p.c,64,'blij',p.outfit||'');const f=sk.querySelector('.fk');f&&window.Kikker&&Kikker.hop&&Kikker.hop(f)}setTimeout(()=>{i++;tries=0;draw()},900)}else{b.classList.add('no');b.disabled=true;tries++;sBad&&sBad();$('#sfb').className='sbub no';$('#sfb').innerHTML='<b>Kijk nog eens.</b> '+esc(q.u);$('#skf').innerHTML=frog(p.c,64,'oei',p.outfit||'')}}};
  draw();m.classList.add('on');window.TKStat&&TKStat.event('verhaal')}
function verhaalNext(p){const r=p.readStories||[];return VERHALEN.find(v=>!r.includes(v.id))||VERHALEN[(r.length)%VERHALEN.length]}
// 8. vieringen bij de reeks en kisten na een hoofdstuk (aanroepen na een sprong)

/* dagkist, weekmissie en wat je kikker nog wil */
function nextBuy(p){const bal=balanceOf(p);const open=ITEMS.filter(it=>{const [k,,,price,how]=it;if(ownsItem(p,it)||how||!(price>0))return false;const th=thOf(k);return !th||!th[3]||thOpen(th)});
  const w=p.wish&&ITEMS.find(i=>i[0]===p.wish);if(w&&open.includes(w))return w[3]<=bal?{bal,wish:w,can:w}:{bal,wish:w,next:w};
  const can=open.filter(it=>priceOf(p,it)<=bal).sort((a,b)=>priceOf(p,b)-priceOf(p,a))[0];const next=open.filter(it=>priceOf(p,it)>bal).sort((a,b)=>priceOf(p,a)-priceOf(p,b))[0];return{bal,can,next}}
function weekStart(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return +d}
function weekDays(p){const w=weekStart();return new Set((p.rounds||[]).filter(r=>r.t>=w).map(r=>dayOf(r.t))).size}
function resGame(p){
  const nb=nextBuy(p);const wd=weekDays(p),wk=weekStart();const done=p.misWk===wk||wd>=3;
  const kist=p.kistDay!==todayKey();
  let h='';
  if(kist)h+=`<button class="dkist" id="dkBtn" type="button"><span class="dki" aria-hidden="true"><svg viewBox="0 0 48 48"><rect x="6" y="20" width="36" height="22" rx="4" fill="#C9822B"/><path d="M6 24h36" stroke="#8A5412" stroke-width="3"/><path d="M6 20c0-8 8-12 18-12s18 4 18 12z" fill="#E59A3A"/><rect x="21" y="22" width="6" height="9" rx="2" fill="#FFC531" stroke="#8A5412" stroke-width="1.5"/></svg></span><span><b>Je dagkist staat klaar</b><small>Tik om hem open te maken</small></span></button>`;
  const msg=nb.can?`Je kunt <b>${esc(nb.can[1])}</b> ruilen!`:nb.next?`Nog ${priceOf(p,nb.next)-nb.bal} ${vl(priceOf(p,nb.next)-nb.bal)} voor <b>${esc(nb.next[1])}</b>`:`Je hebt alles geruild wat nu kan.`;
  const pc=nb.next?Math.min(100,Math.round(nb.bal/priceOf(p,nb.next)*100)):100;
  h+=`<button class="rshop${nb.can?' kan':''}" id="rsBtn" type="button"><span class="rsf">${frog(p.c,56,'blij',p.outfit||'')}</span><span class="rst"><b>${nb.wish?'Jouw wens':'Naar De Vijver'}</b><small>${msg}</small><span class="rsb"><i style="width:${pc}%"></i></span></span><span class="rsn num">${nb.bal}<span class="rsfly">${fly()}</span></span></button>`;
  return h}
function weekRow(p){const wd=weekDays(p),wk=weekStart();const done=p.misWk===wk||wd>=3;return `<div class="wmrow"><span><b>Weekmissie</b><small>${done?'Gehaald! +5 vliegjes':'Oefen op 3 verschillende dagen'}</small></span><span class="wmd">${[0,1,2].map(i=>`<i class="${i<Math.min(3,wd)?'on':''}"></i>`).join('')}</span></div>`}
function resGameBind(p){
  const kb=$('#dkBtn');if(kb)kb.onclick=()=>{if(kb.dataset.open)return;kb.dataset.open=1;const r=Math.random(),n=r<.6?1:r<.9?2:3;p.kistDay=todayKey();p.bonus=(p.bonus||0)+n;save();kb.classList.add('open');kb.innerHTML=`<span class="dki big" aria-hidden="true">${fly()}</span><span><b>+${n} ${vl(n)}!</b><small>Morgen staat er weer een kist klaar</small></span>`;SFX.munt&&SFX.munt();try{party(30)}catch(e){}syncKid&&syncKid(p)};
  const rb=$('#rsBtn');if(rb)rb.onclick=()=>{sTap();openKast()}}
function weekMissie(p){const wk=weekStart();if(p.misWk===wk||weekDays(p)<3)return;p.misWk=wk;p.bonus=(p.bonus||0)+5;save();setTimeout(()=>cele('Weekmissie gehaald!','Je oefende op 3 dagen deze week. Je vangt <b>5 extra vliegjes</b>.'),2200)}
const REEKS_PRIJS={3:'ster',7:'zwem',14:'vlinder',30:'bloem'};
function afterRound(p){
  weekMissie(p);
  {const nwE=earnNew(p);if(nwE.length){const it=nwE[0];setTimeout(()=>cele('Nieuw spulletje verdiend!',`Je hebt <b>${esc(it[1])}</b> verdiend${nwE.length>1?' en nog '+(nwE.length-1)+' andere':''}. Je vindt het in je Kikkerhuis.`,it[0]),2800)}}
  if(!p.startGift&&(p.rounds||[]).length<=1){p.startGift=1;p.bonus=(p.bonus||0)+10;save();setTimeout(()=>cele('Een cadeautje voor jou!','Je ving <b>10 vliegjes</b> bij je eerste sprong. Ruil ze in De Vijver voor iets stoers.'),1500)}
  const s=streakOf(p),firstToday=(p.rounds||[]).filter(r=>isToday(r.t)).length===1;p.unlocked=p.unlocked||[];p.celebrated=p.celebrated||[];
  if(firstToday&&[3,7,14,30,50,100].includes(s)&&!p.celebrated.includes(s)){p.celebrated.push(s);const acc=REEKS_PRIJS[s]&&!p.unlocked.includes(REEKS_PRIJS[s])?REEKS_PRIJS[s]:'';if(acc)p.unlocked.push(acc);save();setTimeout(()=>cele(`${s} dagen op rij!`,acc?`Wat een reeks! Je kikker krijgt iets nieuws. Je vindt het ook in je Kikkerhuis.`:`Wat een reeks! Je vangt <b>5 extra vliegjes</b>.`,acc),1600);if(!acc){p.bonus=(p.bonus||0)+5;save()}return}
  const dn=routeCount(p);
  if(dn>0&&dn%10===0&&!(p.chests||[]).includes(dn)){p.chests=[...(p.chests||[]),dn];const acc=CHEST.find(a=>!p.unlocked.includes(a));if(acc)p.unlocked.push(acc);else p.bonus=(p.bonus||0)+10;save();const ch=HOOFD[(dn/10-1)%HOOFD.length];setTimeout(()=>cele('Schatkist gevonden!',`Je hebt hoofdstuk "${esc(ch)}" uitgespeeld. ${acc?'In de kist zit iets nieuws voor je kikker.':'In de kist zitten <b>10 extra vliegjes</b>.'}`,acc),1600)}
}

/* ---------- uitleg bij alles (tik op ?) en rondleiding ---------- */
const HELP={
 spring:['Sprong van vandaag','10 vragen over rekenen, taal en lezen, op jouw niveau. Elke sprong brengt je kikker een blad verder.'],
 route:['Je route over de vijver','Elk blad is een sprong. Na 10 sprongen is het hoofdstuk uit en vind je een schatkist met iets nieuws voor je kikker.'],
 reeks:['Dagen op rij','Oefen elke dag en je vlammetje groeit. Mis je een dag? Dan gebruikt je kikker een slaapblad en blijft je reeks staan.'],
 slaap:['Slaapblad','Elke week krijg je een slaapblad, je kunt er 2 bewaren. Oefen je een dag niet, dan doet je kikker een dutje en houd je je reeks.'],
 sterren:['Vliegjes en De Vijver','Goede sprongen leveren vliegjes op. Tik hier om naar De Vijver te gaan en je vliegjes te ruilen voor spullen.'],
 opdrachten:['Opdrachten van vandaag','Elke dag 3 kleine opdrachten. Haal je ze alle 3, dan vang je 3 extra vliegjes. Morgen staan er nieuwe klaar.'],
 uitdaging:['Weekuitdaging','Eén opdracht voor de hele week. Haal je hem, dan krijg je de badge Uitdager.'],
 badges:['Badges','Prijzen die je kunt verdienen. Grijs betekent: nog niet gehaald. Hoe zeldzamer de badge, hoe groter het feest! Sommige badges zijn geheim. Tik op een badge om te zien hoe je hem krijgt.'],
 vakken:['Kies zelf','Oefen één vak. Na elke 25 goede antwoorden ga je een level omhoog. De sterren laten zien hoe goed het nu gaat: 3 sterren is super.'],
 lastig:['Lastige vragen','Vragen die je eerder fout had, komen hier terug tot je ze goed kent.'],
 gezin:['Gezinsrace','Wie heeft deze week de meeste vragen goed? Alleen de kinderen op dit apparaat doen mee. Elke maandag begint het opnieuw.'],
 tiers:['Zeldzaam en legendarisch','Spullen hebben een niveau: Gewoon, Mooi, Zeldzaam en Legendarisch. Hoe zeldzamer, hoe meer vliegjes het kost. De kleur bovenaan het kaartje laat het niveau zien.'],
 sparen:['Vliegjes ruilen','Je vangt vliegjes met sprongen, opdrachten en verhalen. Ruil ze in De Vijver voor spullen. Wat je ruilt, is voor altijd van jou.'],
 seizoen:['Nu te ruilen','Deze spullen horen bij deze tijd van het jaar. Je kunt ze alleen nu ruilen. Daarna zijn ze een jaar weg. Wat je hebt, houd je.'],
 album:['Altijd te ruilen','Deze thema\'s kun je het hele jaar ruilen. Haal je een thema compleet, dan vang je 10 vliegjes extra.'],
 verdienen:['Verdienen','Deze spullen kun je niet ruilen. Je krijgt ze uit een schatkist, bij een lange reeks of als je ouder lid is.'],
 later:['Komt later dit jaar','Deze thema\'s gaan open in hun eigen seizoen. Je ziet erbij vanaf welke dag.'],
 taak:['Taak van je juf of meester','Je juf of meester heeft een taak klaargezet voor de hele klas. Tik op Start om eraan te werken. Goede antwoorden tellen mee.'],
 klasrace:['Klasrace','Wie in je klas heeft deze week de meeste vragen goed? Je ziet alleen bijnamen. Elke maandag begint de race opnieuw.'],
 weekdoel:['Weekdoel','Zoveel minuten wil je ouder dat je deze week oefent. Haal je het, dan krijg je misschien een beloning.']};
let tipEl=null;
function showTip(el,key,step,total,next){const h=HELP[key];if(!h)return;hideTip();tipEl=document.createElement('div');tipEl.className='htip';tipEl.setAttribute('role','dialog');
  tipEl.innerHTML=`<b>${esc(h[0])}</b>${esc(h[1])}<div class="hrow">${step?`<small>${step} van ${total}</small><button data-t="next">${step<total?'Volgende':'Klaar!'}</button>`:'<small>Tik ergens om te sluiten</small>'}</div>`;
  document.body.appendChild(tipEl);const r=el.getBoundingClientRect(),w=tipEl.offsetWidth,ht=tipEl.offsetHeight;
  let x=Math.min(innerWidth-w-10,Math.max(10,r.left+r.width/2-w/2)),y=r.bottom+10;if(y+ht>innerHeight-10)y=Math.max(10,r.top-ht-10);
  tipEl.style.left=x+'px';tipEl.style.top=y+'px';requestAnimationFrame(()=>tipEl&&tipEl.classList.add('on'));
  if(next)tipEl.querySelector('[data-t=next]').onclick=e=>{e.stopPropagation();next()}}
function hideTip(){if(tipEl){tipEl.remove();tipEl=null}document.querySelectorAll('.tourglow').forEach(x=>x.classList.remove('tourglow'))}
document.addEventListener('click',e=>{const t=e.target.closest('[data-help]');if(t){e.preventDefault();e.stopPropagation();sTap();showTip(t,t.dataset.help);return}if(tipEl&&!e.target.closest('.htip'))hideTip()},true);
addEventListener('scroll',()=>{if(tipEl&&!tipEl.querySelector('[data-t=next]'))hideTip()},{passive:true});
function startTour(p){p.tourDone=1;save();const steps=[['#dailyBtn','spring'],['.pathbox','route'],['.quests','opdrachten'],['#streakChip','reeks'],['#starChip','sterren']].filter(([q])=>{const el=document.querySelector(q);return el&&el.offsetParent});
  let i=0;const go=()=>{hideTip();if(i>=steps.length){p.tourDone=1;save();return}const [q,k]=steps[i];const el=document.querySelector(q);el.scrollIntoView({block:'center',behavior:'smooth'});el.classList.add('tourglow');setTimeout(()=>showTip(el,k,i+1,steps.length,()=>{i++;go()}),350)};go()}

function progCard(p){
  const s=streakOf(p);if(s>(p.bestStreak||0))p.bestStreak=s;
  const ws=weekStart(),days=new Set((p.rounds||[]).map(r=>dayOf(r.t))),today=dayOf(Date.now());
  const wd=['Ma','Di','Wo','Do','Vr','Za','Zo'].map((n,i)=>{const d=ws+i*864e5;return`<span><i class="${days.has(d)?'on':(p.frozen||[]).includes(d)?'frozen':''} ${d===today?'now':''}"></i>${n}</span>`}).join('');
  const c=chalOf(p);const wk=Math.floor(ws/6048e5);if(c.v>=c.n&&!(p.chalDone||[]).includes(wk)){p.chalDone=[...(p.chalDone||[]),wk];setTimeout(()=>{toast('Weekuitdaging gehaald!');SFX.level()},600)}
  const got=BADGES.filter(b=>b[3](p)).map(b=>b[0]);const nw=got.filter(k=>!(p.badges||[]).includes(k));
  if(nw.length){p.badgeT=p.badgeT||{};nw.forEach(k=>{p.badgeT[k]=Date.now()});p.badges=got;save();const b=nw.map(k=>BADGES.find(x=>x[0]===k)).sort((x,y)=>rarOf(y)-rarOf(x))[0];setTimeout(()=>{badgeSheet(b,true,true,nw.length-1)},900)}
  const fz=p.freezes||0;
  return`<div class="prog">${taskCard(p)}${questCard(p)}<div class="pcard"><h4 class="rh"><svg class="flame" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z" fill="#FF6B3D"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 3-3 3-5z" fill="#FFC531"/></svg><span class="snum num">${s}</span>${s===1?'dag':'dagen'} op rij<button class="hlp" data-help="reeks" aria-label="Uitleg">?</button></h4><div class="wdays">${wd}</div><div class="frz" data-help="slaap" role="button" tabindex="0"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><ellipse cx="12" cy="15" rx="10" ry="4" fill="#7EC8FF"/><path d="M12 15l5-3a10 4 0 0 0-5-1z" fill="#F8F6F0"/><text x="15" y="9" font-size="7" font-weight="800" fill="#2B7DE9">z</text><text x="18" y="5" font-size="5" font-weight="800" fill="#2B7DE9">z</text></svg>${fz} ${fz===1?'slaapblad':'slaapbladen'}<small>Mis je een dag, dan blijft je reeks staan</small></div><div class="wkin"><h4>Weekuitdaging<button class="hlp" data-help="uitdaging" aria-label="Uitleg">?</button></h4><p class="chal">${esc(c.t)}<span class="meter"><i style="width:${c.v/c.n*100}%"></i></span></p><small class="num">${c.v} van ${c.n}${c.v>=c.n?' · gehaald!':''}</small></div></div>${classRaceCard(p)}${familyCard()}

   ${badgeSum(p,got)}</div>`}
const PADS=[[90,110,58],[250,90,48],[410,118,62],[575,95,50],[700,120,40]];
function scene(){let s='<defs><radialGradient id="glint" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';
  PADS.forEach(([x,y,r],i)=>{s+=`<g class="lp" data-i="${i}"><ellipse class="rip" cx="${x}" cy="${y+2}" rx="${r*1.05}" ry="${r*.36}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/><ellipse cx="${x}" cy="${y+6}" rx="${r}" ry="${r*.32}" fill="rgba(0,0,0,.12)"/><path d="M${x} ${y} m-${r} 0 a${r} ${r*.34} 0 1 0 ${r*2} 0 a${r} ${r*.34} 0 0 0 -${r*.9} -${r*.3} L${x} ${y} Z" fill="${i%2?'#2FC468':'#17964A'}"/></g>`});
  s+='<g class="fly" opacity="0"><ellipse cx="0" cy="0" rx="3.2" ry="2.6" fill="#0E2A33"/><ellipse class="wg" cx="-2" cy="-3.5" rx="3" ry="1.8" fill="#fff" opacity=".8"/><ellipse class="wg" cx="2" cy="-3.5" rx="3" ry="1.8" fill="#fff" opacity=".8"/></g>';
  const cs=S.profiles.length?S.profiles.map(p=>[p.c,p.outfit||'']):[['#17964A',''],['#FF5A36',''],['#FFC531','']];
  const spots=[0,1,3,4];
  cs.slice(0,4).forEach(([c,o],i)=>{const pi=spots[i],[x,y]=PADS[pi];s+=`<g class="hf" data-pad="${pi}" transform="translate(${x-23},${y-44})"><g class="hfa">${frog(c,46,'blij',o).replace('<svg class="fk"','<svg class="fk" data-kwaak="'+(S.profiles[i]?esc(S.profiles[i].name)+'!':'Kwaak!')+'"')}</g></g>`});
  return s}
let SCN=null;
function animScene(){
  if(SCN){SCN.forEach(t=>t&&t.kill&&t.kill());clearTimeout(SCN.t)}SCN=[];
  const G=window.gsap,sv=$('#heroScene');if(!G||!sv||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  sv.querySelectorAll('.lp').forEach((g,i)=>{SCN.push(G.to(g,{y:3,duration:1.6+i*.35,yoyo:true,repeat:-1,ease:'sine.inOut',delay:i*.2}));
    const r=g.querySelector('.rip');G.set(r,{transformOrigin:'50% 50%'});SCN.push(G.fromTo(r,{scale:.85,opacity:.9},{scale:1.35,opacity:0,duration:2.6,repeat:-1,delay:i*.7,ease:'sine.out'}))});
  const frogs=[...sv.querySelectorAll('.hf')];
  frogs.forEach(f=>{const a=f.querySelector('.hfa');SCN.push(G.to(a,{scaleY:.96,scaleX:1.02,transformOrigin:'50% 100%',duration:1.2+Math.random()*.6,yoyo:true,repeat:-1,ease:'sine.inOut'}))});
  // vlieg
  const fly=sv.querySelector('.fly');G.set(fly,{opacity:1,x:-20,y:30});
  SCN.push(G.to(fly.querySelectorAll('.wg'),{scaleY:.2,transformOrigin:'50% 100%',duration:.05,yoyo:true,repeat:-1}));
  const flyLoop=()=>{const y0=20+Math.random()*30;SCN.push(G.timeline({onComplete:()=>{SCN.t=setTimeout(flyLoop,3000+Math.random()*5000)}})
    .set(fly,{x:-20,y:y0}).to(fly,{x:780,duration:7,ease:'none'},0).to(fly,{y:y0+18,duration:.9,yoyo:true,repeat:7,ease:'sine.inOut'},0))};flyLoop();
  // springen naar een vrij blad
  const hop=f=>{if(f._busy)return;const used=frogs.map(x=>+x.dataset.pad),free=PADS.map((_,i)=>i).filter(i=>!used.includes(i));if(!free.length)return;
    const from=+f.dataset.pad,to=free.sort((x,y)=>Math.abs(x-from)-Math.abs(y-from))[0],dx=PADS[to][0]-PADS[from][0],dy=PADS[to][1]-PADS[from][1];
    f._busy=1;f.dataset.pad=to;const a=f.querySelector('.hfa'),cx=+(G.getProperty(a,'x'))||0,cy=+(G.getProperty(a,'y'))||0;
    G.timeline({onComplete:()=>{f._busy=0;const r=sv.querySelector(`.lp[data-i="${to}"] .rip`);G.fromTo(r,{scale:.7,opacity:1},{scale:1.5,opacity:0,duration:.8,ease:'power2.out'});G.fromTo(sv.querySelector(`.lp[data-i="${to}"]`),{y:5},{y:0,duration:.6,ease:'elastic.out(1,.4)'})}})
     .to(a,{scaleY:.8,scaleX:1.12,duration:.12,ease:'power2.in'})
     .to(a,{x:cx+dx,duration:.6,ease:'power1.inOut'},'>')
     .to(a,{y:cy+dy-55,scaleY:1.12,scaleX:.92,duration:.3,ease:'power2.out'},'<')
     .to(a,{y:cy+dy,scaleY:1,scaleX:1,duration:.3,ease:'power2.in'},'>')
     .to(a,{scaleY:.85,scaleX:1.1,duration:.08,yoyo:true,repeat:1})};
  sv._hop=hop;sv.onclick=e=>{const f=e.target.closest('.hf');if(f){const ht=$('#heroHint');if(ht)ht.classList.add('weg');hop(f);SFX.whoosh();setTimeout(SFX.plons,620)}};
  const idle=()=>{if(document.hidden||!sv.isConnected||!sv.getBoundingClientRect().width){SCN.t=setTimeout(idle,3000);return}const f=frogs[Math.floor(Math.random()*frogs.length)];if(f){const fk=f.querySelector('.fk');Math.random()<.45?hop(f):window.Kikker&&Kikker.blink(fk)}SCN.t=setTimeout(idle,2600+Math.random()*2400)};
  SCN.t=setTimeout(idle,1400);
  G.from(frogs.map(f=>f.querySelector('.hfa')),{y:-30,opacity:0,duration:.6,stagger:.12,ease:'bounce.out'});
  G.from('#profiles .prof',{y:24,opacity:0,duration:.45,stagger:.08,ease:'back.out(1.6)',clearProps:'all'});
}
function pathSVG(p){
  const done=routeCount(p);const lvl=Math.floor(done/10);const pos=done%10;
  const pts=[];for(let i=0;i<10;i++){const row=i<5?0:1;const c=row?9-i:i;pts.push([90+c*145,row?205:95])}
  let s='';const d='M'+pts.map(q=>q.join(' ')).join(' L');
  s+=`<path d="${d}" stroke="rgba(255,255,255,.25)" stroke-width="8" stroke-dasharray="2 18" stroke-linecap="round" fill="none"/>`;
  pts.forEach(([x,y],i)=>{const on=i<pos;const r=i===9?56:46;s+=`<ellipse cx="${x}" cy="${y+8}" rx="${r}" ry="${r*.36}" fill="rgba(0,0,0,.15)"/><path d="M${x} ${y} L${x+r*.55} ${y-r*.3} A${r} ${r*.36} 0 1 1 ${x+r*.2} ${y-r*.36} Z" fill="${on?'#2FC468':'#2B6772'}"/>`;if(i===9)s+=`<g class="chest" role="button" tabindex="0" aria-label="De schatkist" transform="translate(${x-22},${y-50})"><g class="chin"><rect x="2" y="16" width="40" height="26" rx="5" fill="#B5722E"/><path d="M2 22c0-12 40-12 40 0v4H2z" fill="#D08A3E"/><rect x="2" y="24" width="40" height="5" fill="#FFC531"/><rect x="18" y="22" width="8" height="11" rx="2" fill="#FFC531" stroke="#B07800" stroke-width="1.5"/></g></g>`;if(on)s+=`<g transform="translate(${x-13},${y-14}) scale(1.1)">${star().replace(/<svg[^>]*>|<\/svg>/g,'')}</g>`});
  const [fx,fy]=pts[Math.min(pos,9)];
  s+=`<g class="pfrogtap" role="button" tabindex="0" aria-label="Open De Vijver" style="cursor:pointer" transform="translate(${fx-62},${fy-112})"><g transform="scale(1.25)">${frog(p.c,100,'blij',p.outfit||'').replace(/<svg[^>]*>|<\/svg>/g,'')}</g></g>`;
  return s;
}
function soundIcon(){const sb=$('#soundBtn');if(!sb)return;sb.innerHTML=S.settings.sound?'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>'}
function toggleSound(){S.settings.sound=!S.settings.sound;save();soundIcon();MUSIC.sync();return S.settings.sound}
const sbEl=$('#soundBtn');if(sbEl)sbEl.onclick=()=>{toggleSound();sTap()};
document.addEventListener('click',e=>{const o=e.target.closest('#gNameOpen');if(!o)return;o.hidden=true;const r=$('#gNameRow');r.hidden=false;const i=$('#gName');i&&i.focus()});

/* profielen */
let draft={c:COLORS[0],groep:8};
$('#profiles').addEventListener('click',e=>{const d=e.target.closest('.wdot');if(d){e.stopPropagation();sTap();window.__wc=d.dataset.c;document.querySelectorAll('#profiles .wdot').forEach(x=>x.classList.toggle('on',x===d));const eg=$('#profiles .egg');if(eg){eg.innerHTML=frog(window.__wc,70,'blij','');if(window.Kikker){const f=eg.querySelector('.fk');f&&Kikker.hop&&Kikker.hop(f)}}try{kwaakTap()}catch(x){}return}const b=e.target.closest('.prof');if(!b)return;sTap();if(b.id==='addProf'){draft={c:window.__wc||pick(COLORS),groep:8};$('#nName').value='';$('#nSave').disabled=true;renderNew();show('nieuw');return}cur=b.dataset.id;show('home')});
function renderNew(){$('#newFrog').innerHTML=frog(draft.c,130);$('#swatches').innerHTML=COLORS.map(c=>`<button class="sw" aria-label="Kleur" aria-pressed="${c===draft.c}" data-c="${c}">${frog(c,46)}</button>`).join('');document.querySelectorAll('#groepSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g==draft.groep))}
$('#swatches').addEventListener('click',e=>{const b=e.target.closest('.sw');if(!b)return;sTap();draft.c=b.dataset.c;renderNew();const f=document.querySelector('#newFrog .fk');f&&window.Kikker&&Kikker.hop(f)});
const NICKS=['Raketje','Bliksem','Springer','Sterretje','Pannenkoek','Dolfijn','Vuurvlieg','Tijger','Wolkje','Knetter','Zonnetje','Duikboot','Turbo','Kanjer','Draakje','Kabouter','Sprinkhaan','Pinda','Brul','Vlinder','Komeet','Spetter','Hobbel','Rakker','Vonkje','Donder','Stuiter','Kiekeboe'];
$('#nDice').onclick=()=>{SFX.pop();const i=$('#nName');let n;do{n=pick(NICKS)}while(n===i.value&&NICKS.length>1);i.value=n;i.dispatchEvent(new Event('input'));draft.c=pick(COLORS);renderNew();const f=document.querySelector('#newFrog .fk');f&&window.Kikker&&Kikker.kwaak(f,n+'!')};
$('#profiles').addEventListener('click',e=>{if(e.target.closest('#tryOpen')){sTap();location.hash='#probeer';location.reload()}});
$('#groepSeg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sTap();draft.groep=+b.dataset.g;renderNew()});
const BADW=['kanker','kk','kut','lul','hoer','tering','tyfus','klootzak','mongool','neuk','pik','slet','fuck','shit','bitch','jemoeder','jouwmoeder','piemel','penis','sex','seks','porno','nazi','hitler','kech','sperma','teringlijer','kankerlijer','debiel','gvd','godver','nigger','neger','flikker'];
function badName(n){const base=(n||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s');const toks=base.split(/[^a-z]+/).filter(Boolean),t=toks.join('');return BADW.some(w=>w.length<=5?toks.includes(w)||t===w:t.includes(w))}
$('#nName').addEventListener('input',e=>{const v=e.target.value.trim(),bad=badName(v);$('#nSave').disabled=v.length<2||bad;let m=$('#nNameErr');if(!m){m=document.createElement('div');m.id='nNameErr';m.style.cssText='color:#C9401F;font-weight:800;margin-top:6px';e.target.after(m)}m.textContent=bad?'Kies een andere naam. Gebruik je eigen naam of een leuke bijnaam.':''});
$('#nSave').onclick=()=>{if(badName($('#nName').value))return;window.TKStat&&TKStat.event('kid_new');const p={id:'k'+Date.now().toString(36),name:$('#nName').value.trim(),c:draft.c,groep:draft.groep,created:Date.now(),log:[],rounds:[]};S.profiles.push(p);save();cur=p.id;sGood();show('home')};

document.addEventListener('click',e=>{if(e.target.closest('#resPrint')){document.body.classList.add('print-res');const done=()=>{document.body.classList.remove('print-res');removeEventListener('afterprint',done)};addEventListener('afterprint',done);window.print();return}const gb=e.target.closest('#gGroep button');if(gb){const p=P();if(p){p.groep=+gb.dataset.g;save();document.querySelectorAll('#gGroep button').forEach(b=>b.setAttribute('aria-pressed',b===gb))}return}if(e.target.closest('#gSave')){const p=P(),v=($('#gName').value||'').trim();if(!p)return;if(v.length<2||badName(v)){toast('Kies een bijnaam van minstens 2 letters.');return}p.name=v;delete p.guest;save();sGood();window.TKStat&&TKStat.event('kid_new');show('home')}});
/* Kerst-uitdaging: 24 deurtjes, elke dag een kluis met 5 vragen */
const KT=[['De kinderen zingt een kerstlied','zingt','zingen','De kinderen zijn met meer dan één, dus: zingen.'],['Ik bakt koekjes voor de kerstborrel','bakt','bak','Bij ik komt geen -t: ik bak.'],['Opa lees een verhaal bij de open haard','lees','leest','Bij hij, zij en het (opa) komt er een -t: leest.'],['Wij versiert de boom met gouden ballen','versiert','versieren','Bij wij hoort de hele werkwoordsvorm: versieren.'],['De brief is naar Sinterklaas gestuurt','gestuurt','gestuurd','Maak de verleden tijd: stuurde. Die eindigt op -de, dus: gestuurd.'],['Mama heeft de soep gekookd','gekookd','gekookt','Maak de verleden tijd: kookte. Die eindigt op -te, dus: gekookt.'],['Hij word blij van de kerstlichtjes','word','wordt','Bij hij komt er een -t: wordt.'],['Jij vind de kerstboom mooi','vind','vindt','Bij jij komt er een -t: vindt.'],['Waarom zingt jij zo hard','zingt','zing','Staat jij achter het werkwoord? Dan geen -t: zing jij.'],['Wilt jij de kaarsjes aansteken','Wilt','Wil','Wil jij? Bij jij en je staat wil zonder -t als jij erachter staat.'],['Vorig jaar zingde de kinderen mee','zingde','zongen','Meervoud in de verleden tijd: zongen.'],['Gisteren loopten wij door de sneeuw','loopten','liepen','Lopen is onregelmatig: wij liepen.'],['Het meisje speel buiten in de sneeuw','speel','speelt','Bij het meisje (zij) komt er een -t: speelt.'],['De kerstman breng vannacht de cadeaus','breng','brengt','Bij hij komt er een -t: brengt.'],['Wij maakte een sneeuwpop','maakte','maakten','Bij wij in de verleden tijd: maakten.']];
const KP=[[5,'kerstbal'],[10,'kerststok'],[15,'krans'],[20,'kerstmuts']];
const kerstNow=()=>{const d=new Date(),m=d.getMonth(),n=d.getDate();if(m===11)return n;if(m===0&&n<=6)return 31+n;return 0};
const kerstCode=d=>String(10000+(d*7919+d*d*31)%90000);
const kLites=n=>{const c=['#D8433A','#FFC531','#2FC468','#3B82D6'];let o='';for(let i=0;i<n;i++){const x=(i+.5)*100/n;o+=`<circle class="ktw" style="animation-delay:${(i*.37%1.6).toFixed(2)}s" cx="${x.toFixed(1)}%" cy="${i%2?11:17}" r="5" fill="${c[i%4]}"/>`}return `<svg class="kwire" width="100%" height="26" aria-hidden="true"><path d="M0 4 Q25 22 50 8 T100 6" fill="none" stroke="#1d5a3a" stroke-width="2.4" style="display:none"/><line x1="0" y1="6" x2="100%" y2="6" stroke="#1d5a3a" stroke-width="2.4"/>${o}</svg>`};
function kerstItems(day){const rk=makeRound('rekenen',3).slice(0,3),tl=makeRound('taal',1).slice(0,1),t=KT[(day*4+1)%KT.length];
  const tik={sub:'taal',skill:'werkwoorden',kind:'tik',q:'Er zit een fout in dit kerstzinnetje. Tik op het foute woord.',a:t[1],o:[t[1]],words:t[0].split(' '),zin:t[0],u:`Het moet "${t[2]}" zijn. ${t[3]}`};
  return [rk[0],rk[1],tik,tl[0],rk[2]].filter(Boolean)}
function startKerst(day){const p=P();if(!p)return;const items=kerstItems(day);if(items.length<3)return;
  window.TKStat&&TKStat.event('kerst_start');
  Q={sub:'mix',items,i:0,res:[],t0:Date.now(),qt:Date.now(),fast:0,exam:false,tries:0,adapt:false,kerst:day};
  clearInterval(timerH);$('#timer').style.display='none';$('#v-quiz').classList.add('kerst');show('quiz');renderQ()}
function kerstDone(p,day,n){const code=kerstCode(day),ok=n>=3,first=ok&&!(p.kerstD||[]).includes(day);
  const hit=i=>Q.res[i]&&!(Q.ff&&Q.ff[i]);const dg=[...code].map((c,i)=>`<b class="${hit(i)?'ok':''}">${hit(i)?c:'?'}</b>`).join('');
  $('#resExtra').innerHTML=`<div class="panel resbox kxres"><b>${ok?'De kluis is open!':'De kluis zit nog dicht'}</b><div class="kxcode">${dg}</div><p class="small">${ok?(first?'Je kraakte deurtje '+day+' en ving 2 vliegjes.':'Deurtje '+day+' was al open. Mooi herhaald.'):'Elk goed antwoord laat een cijfer zien. Met 3 cijfers gaat de kluis open.'}</p><div class="kxacts">${ok?'':'<button class="big" id="kxAgain">Probeer de kluis nog eens</button>'}<button class="ghost" id="kxCal">Naar de kalender</button></div></div>`;
  setTimeout(()=>{const a=$('#kxAgain');if(a)a.onclick=()=>startKerst(day);const c=$('#kxCal');if(c)c.onclick=()=>{R.home();setTimeout(openKerst,60)}},0);
  if(first){(p.kerstD=p.kerstD||[]).push(day);p.bonus=(p.bonus||0)+2;p.unlocked=p.unlocked||[];const pz=KP.find(x=>x[0]===p.kerstD.length);let acc='';if(pz&&!p.unlocked.includes(pz[1])){p.unlocked.push(pz[1]);acc=pz[1]}save();
    const it=acc&&ITEMS.find(i=>i[0]===acc);setTimeout(()=>it?cele('Kerstprijs verdiend!',`Je kraakte <b>${p.kerstD.length} deurtjes</b> en wint <b>${esc(it[1])}</b>. Plus 2 vliegjes!`,acc):cele('De kluis is open!',`Je kraakte deurtje ${day} en ving <b>2 vliegjes</b>.`,null,'Yes!'),1100)}}
function renderKerstCard(p){const el=$('#kerstSlot');if(!el)return;const n=kerstNow();if(!n||!p||p.guest&&0){el.innerHTML='';return}
  const done=new Set(p.kerstD||[]),today=Math.min(24,n),t=done.has(today),all=done.size>=24;
  el.innerHTML=`<button class="kcard" id="kerstCard" type="button"><span class="kcl" aria-hidden="true">${kLites(12)}</span><span class="kcf">${frog(p.c,60,'blij',outfitWith(p,'kerstmuts'))}</span><span class="kcxt"><b>${all?'Alle deurtjes open!':t?'Dag '+today+' gekraakt':'Kerstkluis, dag '+today}</b><small>${all?'Wat een kerstkampioen.':t?'Morgen een nieuw deurtje. '+done.size+' van 24 open.':'Kraak de code met 5 vragen. '+done.size+' van 24 open.'}</small></span><span class="kgo">${t?'Bekijk':'Open'}</span></button>`;
  $('#kerstCard').onclick=()=>{sTap();openKerst()}}
function openKerst(){const p=P();if(!p)return;let m=$('#kerst');if(!m){m=document.createElement('div');m.id='kerst';m.className='modal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Kerstkluis');document.body.appendChild(m)}
  const n=kerstNow(),open=Math.min(24,n),done=new Set(p.kerstD||[]),cnt=done.size,today=Math.min(24,n);
  const door=d=>{const st=done.has(d)?'done':d===today?'today':d<=open?'open':'lock';return `<button class="kxd ${st}" data-d="${d}" aria-label="Deurtje ${d}, ${st==='done'?'open':st==='lock'?'nog dicht':'te openen'}">${st==='done'?'<svg viewBox="0 0 24 24" width="20" height="20"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>':d}</button>`};
  const np=KP.find(x=>x[0]>cnt),npn=np&&ITEMS.find(i=>i[0]===np[1]);
  m.innerHTML=`<div class="kxb"><div class="kxs"><button class="icon-btn dark kxx" aria-label="Terug"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><span class="kxl">${kLites(14)}</span><div class="kxsn" aria-hidden="true"></div><div class="kxfr">${frog(p.c,92,'blij',outfitWith(p,'kerstmuts'))}</div><svg class="kxh" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40V22Q60 2 130 18T270 14T400 20V40Z" style="fill:var(--bg)"/></svg></div>
   <div class="kxc"><h3>Kerstkluis</h3><p class="small">Elke dag een deurtje. Kraak de code met 5 vragen.</p><div class="kxg">${Array.from({length:24},(_,i)=>door(i+1)).join('')}</div>
   <p class="kxn"><b>${cnt} van 24 open.</b> ${np?`Nog ${np[0]-cnt} deurtje${np[0]-cnt===1?'':'s'} tot: ${esc(npn?npn[1]:'een prijs')}.`:'Alle kerstprijzen gewonnen!'}</p>
   ${cnt>=24||done.has(today)?'':`<button class="big sun" id="kxGo">Open deurtje ${today}</button>`}</div></div>`;
  const sn=m.querySelector('.kxsn');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)for(let i=0;i<22;i++){const e=document.createElement('i'),z=2+Math.random()*3.5;e.style.cssText=`left:${Math.random()*100}%;width:${z}px;height:${z}px;opacity:${.5+Math.random()*.5};animation-duration:${4+Math.random()*5}s;animation-delay:-${Math.random()*8}s`;sn.appendChild(e)}
  m.classList.add('on');
  m.onclick=e=>{if(e.target===m||e.target.closest('.kxx')){m.classList.remove('on');return}const g=e.target.closest('#kxGo');if(g){m.classList.remove('on');startKerst(today);return}const b=e.target.closest('.kxd');if(!b)return;const d=+b.dataset.d;if(d>open){b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');toast(`Deurtje ${d} gaat open op ${d} december.`);return}m.classList.remove('on');startKerst(d)}}
/* quiz */
let Q=null;
$('#subjects').addEventListener('click',e=>{const b=e.target.closest('.subj');if(!b||b.disabled)return;sTap();start(b.dataset.sub)});
$('#dailyBtn').onclick=()=>{sTap();start('mix')};
$('#foutBtn').onclick=()=>{sTap();start('fout')};
$('#instapBtn').onclick=()=>{sTap();start('instap')};
/* ---------- meldingen op oefendagen ---------- */
const canPush=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
async function enablePush(p){try{const perm=await Notification.requestPermission();if(perm!=='granted'){toast('Meldingen staan uit. Je kunt ze later aanzetten in je browser.');return false}
  const {data:key}=await sb.rpc('sprong_push_key');if(!key)return false;const reg=await navigator.serviceWorker.ready;
  const b=atob(key.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-key.length%4)%4));const arr=new Uint8Array([...b].map(c=>c.charCodeAt(0)));
  const sub=(await reg.pushManager.getSubscription())||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:arr});
  const {data:ok}=await sb.rpc('sprong_push_subscribe',{p_key:p.key,p_sub:sub.toJSON()});if(ok){p.pushOn=true;save();toast('Top! Je krijgt een seintje op je oefendagen.');return true}}catch(e){toast('Meldingen aanzetten lukte niet op dit apparaat.')}return false}
function pushCard(p){if(!sb||!p.key||!p.remind||p.pushOn||!canPush()||Notification.permission==='denied')return '';return `<div class="instap pushc"><div><b>Seintje op oefendagen?</b><span>Je ouder wil je herinneren aan je sprong. Zet meldingen aan op dit apparaat.</span></div><button class="big" id="pushBtn" style="margin:0">Meldingen aanzetten</button></div>`}
/* ---------- kikkerkast en minigame ---------- */
/* ---------- Kikkerhuis: verzamelalbum per thema, aankleden, shirt en kleur ---------- */
// Afbreekpunten voor lange namen (| wordt een zacht streepje), zodat niets over de rand van een vakje loopt
const SHY={'Eikeldopje':'Eikel|dopje','Libellenbril':'Libellen|bril','Rietkroon':'Riet|kroon','Lelieblad-cape':'Lelieblad-|cape','Sardineblik-bed':'Sardineblik-|bed','Paddenstoel-poef':'Paddenstoel-|poef','Bamboe-duikplank':'Bamboe-|duikplank','Gloeiwormpjes':'Gloeiworm|pjes','Rietgrammofoon':'Riet|grammofoon','Koivijver':'Koi|vijver','Regenboogcape':'Regenboog|cape','Regenboogwaterval':'Regenboog|waterval','Wolkenkasteel':'Wolken|kasteel','Schatkamer':'Schat|kamer','Galaxy-aura':'Galaxy-|aura','Draakogen':'Draak|ogen','Vuurkroon':'Vuur|kroon','Ninjaband':'Ninja|band','Robotpak':'Robot|pak','Vulkaan':'Vul|kaan','Sproetjes':'Sproet|jes','Medaillon':'Me|daillon','Zonnebril':'Zon|nebril','Pixelbril':'Pixel|bril','Gamer-headset':'Gamer-|headset','Gouden ketting':'Gouden ket|ting','Sneeuwbal':'Sneeuw|bal','Narrenkap':'Narren|kap','Kuikentje':'Kuiken|tje','Oranje pruik':'Oranje pruik','Vlaggetje':'Vlag|getje','Zonnehoed':'Zonne|hoed','Regenhoed':'Regen|hoed','Vleermuis':'Vleer|muis','Kerstmuts':'Kerst|muts','Sterretje':'Ster|retje','Diamanten kroon':'Diamanten kroon','Slimmerik-schild':'Slimmerik-|schild','Gouden trofee':'Gouden tro|fee','Gouden kompas':'Gouden kom|pas','Gouden monocle':'Gouden mono|cle','Kiezelvloer':'Kiezel|vloer','Grasvloer':'Gras|vloer','Lelievloer':'Lelie|vloer','Papieren lamp':'Papieren lamp','Lichtjesslinger':'Lichtjes|slinger','Kikkerbed':'Kikker|bed','Zandvloer':'Zand|vloer','Kerstboom':'Kerst|boom','Sneeuwpop':'Sneeuw|pop','Waterlelie':'Water|lelie','Badeendje':'Bad|eendje','Kampvuurtje':'Kamp|vuurtje','Roeibootje':'Roei|bootje','Vuurvliegjes':'Vuur|vliegjes','Houten bord':'Houten bord','Picknickkleed':'Picknick|kleed','Visserspet':'Vissers|pet','Kapiteinspet':'Kapiteins|pet','Schatkist':'Schat|kist','Vuurtoren':'Vuur|toren','Strandstoel':'Strand|stoel','Houten planken':'Houten plan|ken','Schelpenketting':'Schelpen|ketting','Surfplank':'Surf|plank','Regenlaarsjes':'Regen|laarsjes','Zwemvliezen':'Zwem|vliezen','Drakenboot':'Draken|boot','Sterrenhemel':'Sterren|hemel','Lelietroon':'Lelie|troon','Regenboogbrug':'Regenboog|brug','Skateboard':'Skate|board','Gouden koptelefoon':'Gouden kop|telefoon','Laserogen':'Laser|ogen','Arcadekast':'Arcade|kast','Skatehelling':'Skate|helling','Kroonluchter':'Kroon|luchter','Gouden gloed':'Gouden gloed','Piratenooglap':'Piraten|ooglap','Cowboyhoed':'Cowboy|hoed','Blokkenhoed':'Blokken|hoed','Vikinghelm':'Viking|helm','Sterrenbril':'Sterren|bril','Regenboogboog':'Regenboog','Hartjesbril':'Hartjes|bril','Feestconfetti':'Feest|confetti','Gouden beker':'Gouden be|ker','Gouden strik':'Gouden strik','Regenboogschilderij':'Regenboog|schil|derij','Drakenvleugeltjes':'Draken|vleugel|tjes','Verjaardagstaart':'Verjaar|dags|taart','Onderwaterbehang':'Onder|water|behang','Streepjesbehang':'Streep|jes|behang','Regenboogkleed':'Regen|boog|kleed','Spellenmeester':'Spellen|meester','Nieuwjaarsbril':'Nieuw|jaars|bril','Feestpuntmuts':'Feest|punt|muts','Feestconfetti':'Feest|con|fetti','Regenboogboog':'Regen|boog|boog','Kerstlichtjes':'Kerst|licht|jes','Sterrenbehang':'Sterren|behang','Ledenmedaille':'Leden|medaille','Piratenooglap':'Piraten|oog|lap','Bloemenposter':'Bloemen|poster','Afstudeerhoed':'Af|stu|deer|hoed','Sterrenposter':'Sterren|poster','Ruimtebehang':'Ruimte|behang','Rendiergewei':'Rendier|gewei','Sterrenregen':'Sterren|regen','Strandbehang':'Strand|behang','Sterrenkleed':'Sterren|kleed','Kroonluchter':'Kroon|luchter','Kersterretje':'Kerster|retje','Sterrennacht':'Sterren|nacht','Konijnenoren':'Konijnen|oren','Koptelefoon':'Kop|telefoon','Sterrenband':'Sterren|band','Bliksemband':'Bliksem|band','Feesthoedje':'Feest|hoedje','Wereldkaart':'Wereld|kaart','Hartjesbril':'Hartjes|bril','Pompoenhoed':'Pompoen|hoed','Lauwerkrans':'Lauwer|krans','Wolkenvloer':'Wolken|vloer','Raketrugzak':'Raket|rug|zak','Blokkenhoed':'Blokken|hoed','Sterrenbril':'Sterren|bril','Haarstrikje':'Haar|strikje','Verenmasker':'Veren|masker','Tegelvloer':'Tegel|vloer','Kerstsjaal':'Kerst|sjaal','Oorwarmers':'Oor|warmers','Muntbehang':'Munt|behang','Cowboyhoed':'Cowboy|hoed','Boekenkast':'Boeken|kast','Vlinderdas':'Vlinder|das','Wintermuts':'Winter|muts','Vikinghelm':'Viking|helm','Kikkerfoto':'Kikker|foto','Kerstkrans':'Kerst|krans','Heksenhoed':'Heksen|hoed','Clownsneus':'Clowns|neus','Herfstblad':'Herfst|blad','Zonnebloem':'Zonne|bloem','Muzieknoot':'Muziek|noot','Gouden controller':'Gouden con|troller','Kerstkrans aan de muur':'Kerst|krans aan de muur'};
const shy=n=>String(SHY[n]||n).replace(/\|/g,'\u00AD');
// [sleutel, naam, vak, prijs in sterren, hoe te krijgen ('' = kopen), thema]
const ITEMS=[
 ['haarstrik','Haarstrikje','hoofd',5,'','basis'],['sproeten','Sproetjes','ogen',5,'','basis'],['lolly','Lolly','extra',6,'','basis'],['bandana','Bandana','nek',6,'','basis'],['sterrenband','Sterrenband','hoofd',8,'','basis'],['zonnebloem','Zonnebloem','hoofd',8,'','basis'],['muzieknoot','Muzieknoot','extra',8,'','basis'],['medaillon','Medaillon','nek',10,'','basis'],['pet','Petje','hoofd',10,'','basis'],['leesbril','Leesbril','ogen',15,'','basis'],['bril','Zonnebril','ogen',25,'','basis'],['strik','Strik','nek',30,'','basis'],['rugzak','Rugzak','extra',35,'','basis'],['koks','Koksmuts','hoofd',30,'','basis'],
 ['feest','Feesthoedje','hoofd',25,'','feest'],['ballon','Ballon','extra',30,'','feest'],['hartjes','Hartjesbril','ogen',45,'','feest'],['sterbril','Sterrenbril','ogen',60,'','feest'],['taart','Verjaardagstaart','extra',0,'jarig','feest'],
 ['voetbal','Voetbal','extra',30,'','sport'],['koptel','Koptelefoon','hoofd',45,'','sport'],['zwem','Zwembril','ogen',0,'reeks','sport'],['oranjeshirt','Eigen shirt','shirt',50,'shirt','sport'],
 ['pixelbril','Pixelbril','ogen',50,'','gamer'],['gamerset','Gamer-headset','hoofd',70,'','gamer'],['blokhoed','Blokkenhoed','hoofd',90,'','gamer'],
 ['cowboy','Cowboyhoed','hoofd',80,'','avontuur'],['ooglap','Piratenooglap','ogen',70,'','avontuur'],['viking','Vikinghelm','hoofd',140,'','avontuur'],['cape','Cape','extra',90,'','avontuur'],['vleugels','Vleugels','extra',150,'','avontuur'],
 ['stropdas','Stropdas','nek',40,'','chic'],['ketting','Gouden ketting','nek',100,'','chic'],['kroon','Kroon','hoofd',120,'','chic'],['tiara','Tiara','hoofd',150,'','chic'],['vlinder','Vlinderdas','nek',0,'reeks','chic'],
 ['gewei','Rendiergewei','hoofd',20,'','winter'],['kerstsjaal','Kerstsjaal','nek',20,'','winter'],['oorwarmers','Oorwarmers','hoofd',30,'','winter'],['sneeuwbal','Sneeuwbal','extra',15,'','winter'],['muts','Wintermuts','hoofd',0,'leden:1','winter'],['sjaal','Sjaal','nek',0,'leden:3','winter'],
 ['narrenkap','Narrenkap','hoofd',30,'','carnaval'],['clownsneus','Clownsneus','ogen',15,'','carnaval'],['verenmasker','Verenmasker','ogen',40,'','carnaval'],
 ['konijn','Konijnenoren','hoofd',30,'','lente'],['paasei','Paasei','extra',15,'','lente'],['kuiken','Kuikentje','hoofd',35,'','lente'],['bloem','Bloem','hoofd',0,'kist','lente'],
 ['oranjepruik','Oranje pruik','hoofd',25,'','koning'],['vlaggetje','Vlaggetje','extra',15,'','koning'],
 ['zonnehoed','Zonnehoed','hoofd',25,'','zomer'],['zwemband','Zwemband','extra',20,'','zomer'],['ijsje','IJsje','extra',15,'','zomer'],
 ['herfstblad','Herfstblad','hoofd',15,'','herfst'],['regenhoed','Regenhoed','hoofd',30,'','herfst'],['paraplu','Paraplu','extra',25,'','herfst'],
 ['pompoen','Pompoenhoed','hoofd',25,'','halloween'],['heks','Heksenhoed','hoofd',40,'','halloween'],['vleermuis','Vleermuis','hoofd',30,'','halloween'],
 ['kerstmuts','Kerstmuts','hoofd',25,'','kerst'],['kerstbal','Kerstbal','extra',12,'','kerst'],['kerststok','Zuurstok','extra',18,'','kerst'],['krans','Kerstkrans','nek',35,'','kerst'],['kerstster','Kersterretje','hoofd',50,'','kerst'],['kerstlicht','Kerstlichtjes','nek',80,'','kerst'],
 ['confettihoed','Feestpuntmuts','hoofd',30,'','nieuwjaar'],['sterretje','Sterretje','extra',15,'','nieuwjaar'],['vuurpijl','Vuurpijl','extra',25,'','nieuwjaar'],['nieuwjaarsbril','Nieuwjaarsbril','ogen',60,'','nieuwjaar'],
 ['halo','Gouden halo','hoofd',150,'','zeldzaam'],['raket','Raketrugzak','extra',200,'','zeldzaam'],['diamantkroon','Diamanten kroon','hoofd',250,'','zeldzaam'],['sterrenregen','Sterrenregen','extra',250,'','zeldzaam'],
 ['hoed','Afstudeerhoed','hoofd',0,'kist','bijzonder'],['ster','Ster','hoofd',0,'reeks','bijzonder'],['medaille','Ledenmedaille','nek',0,'leden:6','bijzonder'],
 ['gloed','Gouden gloed','extra',200,'','zeldzaam'],['regenboog','Regenboogboog','hoofd',220,'','zeldzaam'],['draak','Drakenvleugeltjes','extra',300,'','zeldzaam'],
 ['schild','Slimmerik-schild','extra',0,'goed:100','bijzonder'],['bliksem','Bliksemband','hoofd',0,'goed:500','bijzonder'],['gamepad','Spellenmeester','extra',0,'spellen:3','bijzonder'],['lauwer','Lauwerkrans','hoofd',0,'dagen:30','bijzonder'],['trofee','Gouden trofee','extra',0,'dagen:100','bijzonder'],
 ['gstrik','Gouden strik','hoofd',0,'set:basis','bijzonder'],['confetti','Feestconfetti','extra',0,'set:feest','bijzonder'],['beker','Gouden beker','extra',0,'set:sport','bijzonder'],['gcontroller','Gouden controller','extra',0,'set:gamer','bijzonder'],['kompas','Gouden kompas','nek',0,'set:avontuur','bijzonder'],['monocle','Gouden monocle','ogen',0,'set:chic','bijzonder'],
 ['bh_mint','Muntbehang','behang',10,'','kamer'],['bh_roze','Roze behang','behang',12,'','kamer'],['bh_streep','Streepjesbehang','behang',20,'','kamer'],['bh_sterren','Sterrenbehang','behang',45,'','kamer'],['bh_nacht','Sterrennacht','behang',130,'','kamer'],['bh_ruimte','Ruimtebehang','behang',380,'','kamer'],
 ['vl_tegel','Kiezelvloer','vloer',10,'','kamer'],['vl_gras','Grasvloer','vloer',25,'','kamer'],['vl_parket','Parket','vloer',60,'','kamer'],['vl_wolk','Lelievloer','vloer',40,'','kamer'],
 ['m_bloem','Bloemenposter','muur',5,'','kamer'],['m_kikker','Kikkerfoto','muur',8,'','kamer'],['m_klok','Klok','muur',15,'','kamer'],['m_kaart','Wereldkaart','muur',30,'','kamer'],['m_ster','Sterrenposter','muur',60,'','kamer'],['m_regenboog','Regenboogschilderij','muur',120,'','kamer'],
 ['l_papier','Papieren lamp','plafond',8,'','kamer'],['l_lamp','Gele lamp','plafond',20,'','kamer'],['l_disco','Discobol','plafond',100,'','kamer'],['l_kroon','Kroonluchter','plafond',480,'','kamer'],['l_slinger','Lichtjesslinger','plafond',120,'','kamer'],
 ['z_zak','Zitzak','links',15,'','kamer'],['z_stoel','Fauteuil','links',40,'','kamer'],['z_bank','Bank','links',90,'','kamer'],['z_bed','Kikkerbed','links',180,'','kamer'],
 ['r_plant','Plantje','rechts',5,'','kamer'],['r_cactus','Cactus','rechts',10,'','kamer'],['r_boeken','Boekenkast','rechts',50,'','kamer'],['r_aqua','Aquarium','rechts',150,'','kamer'],['r_piano','Piano','rechts',250,'','kamer'],
 ['bh_strand','Strandbehang','behang',40,'','kamer'],['bh_onder','Onderwaterbehang','behang',150,'','kamer'],['vl_zand','Zandvloer','vloer',30,'','kamer'],['m_krans','Kerstkrans aan de muur','muur',20,'','kamer'],['r_boom','Kerstboom','rechts',60,'','kamer'],['r_pop','Sneeuwpop','rechts',35,'','kamer'],['r_slak','Slakje','rechts',25,'','kamer'],
 ['r_lelie','Waterlelie','rechts',5,'','kamer'],['r_riet','Riet','rechts',8,'','kamer'],['r_eend','Badeendje','rechts',12,'','kamer'],['r_parasol','Parasol','rechts',25,'','kamer'],['r_vuur','Kampvuurtje','rechts',30,'','kamer'],['r_tent','Tentje','rechts',60,'','kamer'],['r_boot','Roeibootje','rechts',70,'','kamer'],['z_hangmat','Hangmat','links',90,'','kamer'],['l_lantaarn','Lantaarn','plafond',20,'','kamer'],['l_vuurvlieg','Vuurvliegjes','plafond',60,'','kamer'],['m_bord','Houten bord','muur',5,'','kamer'],['k_lelie','Lelieblad','kleed',8,'','kamer'],['k_picknick','Picknickkleed','kleed',20,'','kamer'],['duikbril','Duikbril','ogen',30,'','avontuur'],['visserspet','Visserspet','hoofd',35,'','avontuur'],['kapitein','Kapiteinspet','hoofd',55,'','avontuur'],['r_anker','Anker','rechts',15,'','kamer'],['r_zeester','Zeester','rechts',6,'','kamer'],['r_koraal','Koraal','rechts',20,'','kamer'],['r_schatkist','Schatkist','rechts',45,'','kamer'],['r_vuurtoren','Vuurtoren','rechts',90,'','kamer'],['z_strandstoel','Strandstoel','links',25,'','kamer'],['l_kwal','Kwallamp','plafond',70,'','kamer'],['vl_planken','Houten planken','vloer',15,'','kamer'],['vl_ijs','IJsvloer','vloer',30,'','kamer'],['snorkel','Snorkel','ogen',30,'','avontuur'],['schelpen','Schelpenketting','nek',20,'','avontuur'],['surfplank','Surfplank','extra',40,'','avontuur'],['laarsjes','Regenlaarsjes','extra',25,'','avontuur'],['zwemvliezen','Zwemvliezen','extra',25,'','avontuur'],['r_draakboot','Drakenboot','rechts',520,'','kamer'],['r_fontein','Fontein','rechts',560,'','kamer'],['l_sterrenhemel','Sterrenhemel','plafond',500,'','kamer'],['z_troon','Lelietroon','links',600,'','kamer'],['r_brug','Regenboogbrug','rechts',700,'','kamer'],['snapback','Snapback','hoofd',60,'','sport'],['neonbril','Neonbril','ogen',90,'','gamer'],['sneakers','Sneakers','extra',120,'','sport'],['skateboard','Skateboard','extra',160,'','sport'],['gkoptel','Gouden koptelefoon','hoofd',220,'','gamer'],['laserogen','Laserogen','ogen',900,'','gamer'],['jetpack','Jetpack','extra',1000,'','avontuur'],['r_arcade','Arcadekast','rechts',300,'','kamer'],['r_skate','Skatehelling','rechts',120,'','kamer'],['vuurkroon','Vuurkroon','hoofd',600,'','avontuur'],['ninjaband','Ninjaband','hoofd',650,'','avontuur'],['robotpak','Robotpak','extra',750,'','gamer'],['draakogen','Draakogen','ogen',800,'','avontuur'],['rcape','Regenboogcape','extra',900,'','avontuur'],['galaxy','Galaxy-aura','extra',1000,'','gamer'],['l_ufo','Ufo','plafond',800,'','kamer'],['r_kasteel','Kasteel','rechts',700,'','kamer'],['r_vulkaan','Vulkaan','rechts',850,'','kamer'],['l_wolk','Wolkenkasteel','plafond',900,'','kamer'],['r_waterval','Regenboogwaterval','rechts',1000,'','kamer'],['z_schatkamer','Schatkamer','links',1200,'','kamer'],['eikel','Eikeldopje','hoofd',60,'','avontuur'],['lcape','Lelieblad-cape','extra',120,'','avontuur'],['libelbril','Libellenbril','ogen',180,'','avontuur'],['rietkroon','Rietkroon','hoofd',350,'','avontuur'],['z_sardien','Sardineblik-bed','links',90,'','kamer'],['z_padstoel','Paddenstoel-poef','links',140,'','kamer'],['r_duikplank','Bamboe-duikplank','rechts',220,'','kamer'],['l_gloei','Gloeiwormpjes','plafond',260,'','kamer'],['r_grammofoon','Rietgrammofoon','rechts',320,'','kamer'],['k_koi','Koivijver','kleed',450,'','kamer'],['k_rond','Rond kleed','kleed',10,'','kamer'],['k_ster','Sterrenkleed','kleed',35,'','kamer'],['k_regen','Regenboogkleed','kleed',90,'','kamer']];
// [id, naam, kleur, van, tot (MM-DD) of null = altijd, korte uitleg]
/* behang past niet bij een eiland in de vijver: weg uit de winkel en uit Jouw eiland */
ITEMS.splice(0,ITEMS.length,...ITEMS.filter(i=>i[2]!=='behang'));
const THEMAS=[
 ['winter','Winter','#7EC8FF','12-01','02-28','Alleen in de winter'],['kerst','Kerst','#2FA35B','12-15','12-31','Alleen rond Kerst'],['nieuwjaar','Oud en nieuw','#7B5CE0','12-28','01-05','Alleen rond de jaarwisseling'],['carnaval','Carnaval','#E53935','01-25','02-20','Alleen rond carnaval'],['lente','Lente','#FFB3CF','03-15','04-30','Alleen in de lente'],['koning','Koningsdag','#FF7A00','04-20','05-05','Alleen rond Koningsdag'],
 ['zomer','Zomer','#FFC531','06-15','08-31','Alleen in de zomer'],['herfst','Herfst','#E8792B','09-22','11-30','Alleen in de herfst'],['halloween','Halloween','#7B5CE0','10-15','11-05','Alleen rond Halloween'],
 ['basis','Basis','#2FC468',null,null,'Altijd te ruilen'],['zeldzaam','Zeldzaam','#FFB300',null,null,'Heel bijzonder en duur'],['feest','Feest','#E8559A',null,null,'Altijd te ruilen'],['sport','Sport','#17964A',null,null,'Altijd te ruilen'],['gamer','Gamer','#5B3FC4',null,null,'Altijd te ruilen'],['avontuur','Avontuur','#8A5A2B',null,null,'Altijd te ruilen'],['chic','Chic','#C7A400',null,null,'Altijd te ruilen'],['kamer','Jouw eiland','#00B5B8',null,null,'Stoere spullen voor Jouw eiland'],['bijzonder','Bijzonder','#0B4A57',null,null,'Verdien je met reeksen, slim oefenen en complete sets']];
const KLEUREN=[['#2FC468','Lichtgroen',20],['#FF8A5B','Mango',40],['#FF7AB8','Roze',60],['#00B5B8','Turquoise',80],['#8E5CE6','Paars',100],['#4A5A63','Nacht',140],['#C7A400','Goud',250]];
const MAANDEN=['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
const md=d=>String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const thOpen=th=>{if(!th||!th[3])return true;const n=md(new Date()),f=th[3],t=th[4];return f<=t?n>=f&&n<=t:n>=f||n<=t};
const thOf=k=>THEMAS.find(t=>t[0]===((ITEMS.find(i=>i[0]===k)||[])[5]));
const SHIRTKL=['E53935','FFFFFF','0E2A33','2B7DE9','FFC531','17964A','FF7A00','7B5CE0','8B1A1A','6EC6FF'];
const slotOf=k=>k.startsWith('shirt_')?'shirt':((ITEMS.find(x=>x[0]===k)||[])[2]||'extra');
const outfitArr=p=>String(p.outfit||'').split('+').filter(Boolean);
const balanceOf=p=>Math.max(0,starsOf(p)-(p.spent||0));
/* ---------- Kikkerhuis: de kamer ---------- */
const rmDots=(c,r,gx,gy)=>{let o='';for(let y=10,i=0;y<96;y+=gy,i++)for(let x=(i%2?gx/2:0)+8;x<200;x+=gx)o+=`<circle cx="${x}" cy="${y}" r="${r}"/>`;return `<g fill="${c}">${o}</g>`};
const rmStar=(x,y,s,c,d)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-6l1.8 3.7 4.1.6-3 2.9.7 4.1L0 3.2l-3.6 2.1.7-4.1-3-2.9 4.1-.6z" fill="${c}">${d!=null?`<animate attributeName="opacity" values="1;.2;1" dur="2.2s" begin="${d}s" repeatCount="indefinite"/>`:''}</path>`;
const rmStars=(c,gx,gy,s,anim)=>{let o='',n=0;for(let y=12,i=0;y<92;y+=gy,i++)for(let x=(i%2?gx/2:0)+10;x<200;x+=gx)o+=rmStar(x,y,s,c,anim?(n++%5)*.45:null);return o};
const rmStripes=(a,b)=>{let o=`<rect width="200" height="96" fill="${a}"/>`;for(let x=0;x<200;x+=20)o+=`<rect x="${x}" width="10" height="96" fill="${b}"/>`;return o};
const rmPoster=(inner,fr)=>`<g transform="translate(24 12)"><rect width="46" height="38" rx="3" fill="${fr||'#fff'}" stroke="${fr?'#B8860B':'#C9A36A'}" stroke-width="3"/>${inner}</g>`;
const RM={
 bh_mint:`<rect width="200" height="96" fill="#CFF1DC"/>${rmDots('#B3E6C9',4,24,20)}`,
 bh_roze:`<rect width="200" height="96" fill="#FFD9E8"/>${rmDots('#fff',3.5,22,18)}`,
 bh_streep:rmStripes('#FFF3CF','#FFE08A'),
 bh_sterren:`<rect width="200" height="96" fill="#DCEBFF"/>${rmStars('#FFC531',34,26,.7)}`,
 bh_nacht:`<rect width="200" height="96" fill="#1D2A5C"/>${rmStars('#fff',40,28,.55,1)}<circle cx="172" cy="22" r="11" fill="#FFF3B0"/><circle cx="177" cy="19" r="9" fill="#1D2A5C"/>`,
 bh_ruimte:`<rect width="200" height="96" fill="#120F36"/>${rmStars('#fff',44,30,.45,1)}<circle cx="168" cy="62" r="13" fill="#FF8A5B"/><ellipse cx="168" cy="62" rx="22" ry="5" fill="none" stroke="#FFC531" stroke-width="2.4" transform="rotate(-18 168 62)"/><circle cx="26" cy="74" r="8" fill="#7EC8FF"/><circle cx="100" cy="20" r="5" fill="#E8559A"/>`,
 vl_tegel:`<rect y="96" width="200" height="44" fill="#B7B0A3"/>${Array.from({length:34},(_,i)=>`<ellipse cx="${(i*37)%196+4}" cy="${100+((i*23)%38)}" rx="${6+(i%3)*2}" ry="${3.4+(i%2)}" fill="${["#D8D2C6","#9E978A","#C6BFB1"][i%3]}"/>`).join("")}`,
 vl_gras:`<rect y="96" width="200" height="44" fill="#7ED08A"/><path d="M12 112l2-7 2 7M60 126l2-7 2 7M110 108l2-7 2 7M150 122l2-7 2 7M184 110l2-7 2 7M34 134l2-7 2 7M90 135l2-7 2 7M170 136l2-7 2 7" stroke="#4FAE62" stroke-width="2" fill="none" stroke-linecap="round"/>`,
 vl_parket:`<rect y="96" width="200" height="44" fill="#B87F48"/><path d="M0 107H200M0 118H200M0 129H200M30 96v11M90 96v11M150 96v11M60 107v11M120 107v11M180 107v11M30 118v11M90 118v11M150 118v11M60 129v11M120 129v11M180 129v11" stroke="#946336" stroke-width="1.6"/>`,
 vl_wolk:`<rect y="96" width="200" height="44" fill="#3FA25E"/><g fill="#58C27F" stroke="#2A8A50" stroke-width="1.2"><ellipse cx="34" cy="110" rx="28" ry="9"/><ellipse cx="104" cy="104" rx="26" ry="8"/><ellipse cx="170" cy="112" rx="28" ry="9"/><ellipse cx="62" cy="128" rx="30" ry="9"/><ellipse cx="136" cy="130" rx="28" ry="8"/></g><g fill="#FF8AB8"><circle cx="40" cy="108" r="3"/><circle cx="108" cy="102" r="2.6"/><circle cx="174" cy="110" r="3"/><circle cx="66" cy="126" r="2.6"/></g>`,
 m_bloem:rmPoster('<rect x="4" y="4" width="38" height="30" fill="#FFF3D0"/><path d="M23 33V19" stroke="#2FC468" stroke-width="2.4"/><path d="M23 28c-5-1-7-4-7-6 4 0 7 2 7 6z" fill="#2FC468"/><g fill="#FF5AA5"><circle cx="23" cy="12" r="3.6"/><circle cx="18" cy="16" r="3.6"/><circle cx="28" cy="16" r="3.6"/><circle cx="20" cy="20" r="3.6"/><circle cx="26" cy="20" r="3.6"/></g><circle cx="23" cy="16" r="3" fill="#FFC531"/>'),
 m_kikker:rmPoster('<rect x="4" y="4" width="38" height="30" fill="#E3F6E8"/><ellipse cx="23" cy="22" rx="12" ry="10" fill="#2FC468"/><circle cx="17" cy="13" r="5" fill="#fff"/><circle cx="29" cy="13" r="5" fill="#fff"/><circle cx="17" cy="13" r="2.2" fill="#0E2A33"/><circle cx="29" cy="13" r="2.2" fill="#0E2A33"/><path d="M16 24q7 5 14 0" stroke="#0E2A33" stroke-width="1.8" fill="none" stroke-linecap="round"/>'),
 m_klok:`<g transform="translate(24 12)"><circle cx="23" cy="19" r="18" fill="#fff" stroke="#8A5A2B" stroke-width="3.4"/><g stroke="#0E2A33" stroke-width="1.8" stroke-linecap="round"><path d="M23 5v3M23 30v3M9 19h3M34 19h3"/></g><line x1="23" y1="19" x2="23" y2="8" stroke="#0E2A33" stroke-width="2" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 23 19" to="360 23 19" dur="60s" repeatCount="indefinite"/></line><line x1="23" y1="19" x2="23" y2="12" stroke="#E53935" stroke-width="2.6" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="90 23 19" to="450 23 19" dur="720s" repeatCount="indefinite"/></line><circle cx="23" cy="19" r="2" fill="#0E2A33"/></g>`,
 m_kaart:rmPoster('<rect x="4" y="4" width="38" height="30" fill="#8FD0F5"/><path d="M8 10c5-3 9 0 11 4s-3 8-6 6-7-6-5-10zM24 8c4-2 9 0 10 4s-2 5-4 8-6 2-6-4 0-6 0-8zM27 24c3 0 7 1 8 4-3 2-8 2-8-4z" fill="#7ED08A"/>'),
 m_ster:rmPoster('<rect x="4" y="4" width="38" height="30" fill="#1D2A5C"/>'+rmStar(23,19,2.4,'#FFD84D')+rmStar(11,10,.8,'#fff',0)+rmStar(36,26,.8,'#fff',.8)+rmStar(35,9,.6,'#fff',1.4)),
 m_regenboog:rmPoster('<rect x="4" y="4" width="38" height="30" fill="#E8F6FF"/><g fill="none" stroke-width="2.6"><path d="M9 30c0-16 28-16 28 0" stroke="#E53935"/><path d="M12 30c0-12 22-12 22 0" stroke="#FF9A1F"/><path d="M15 30c0-8 16-8 16 0" stroke="#2FC468"/></g><g fill="#fff"><ellipse cx="10" cy="31" rx="6" ry="3"/><ellipse cx="36" cy="31" rx="6" ry="3"/></g>','#FFD84D'),
 l_papier:`<path d="M130 0V20" stroke="#9AA8AE" stroke-width="1.6"/><circle cx="130" cy="32" r="13" fill="#fff" stroke="#E3E8EA" stroke-width="2"/><path d="M130 19v26M120 24c4 6 4 14 0 20M140 24c-4 6-4 14 0 20" stroke="#E3E8EA" stroke-width="1.4" fill="none"/>`,
 l_lamp:`<path d="M130 0V16" stroke="#9AA8AE" stroke-width="1.6"/><path d="M114 38l7-22h18l7 22z" fill="#FFC531" stroke="#E0A300" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="130" cy="42" rx="20" ry="6" fill="#FFF3B0" opacity=".7"><animate attributeName="opacity" values=".7;.35;.7" dur="2.4s" repeatCount="indefinite"/></ellipse>`,
 l_disco:`<path d="M130 0V16" stroke="#9AA8AE" stroke-width="1.6"/><circle cx="130" cy="30" r="14" fill="#D5DEE3" stroke="#9AA8AE" stroke-width="1.6"/><path d="M118 24h24M116 31h28M118 38h24M124 17v26M130 16v28M136 17v26" stroke="#fff" stroke-width="1" opacity=".8"/><g fill="#FFD84D"><circle cx="100" cy="60" r="3"><animate attributeName="opacity" values="0;1;0" dur="1.6s" repeatCount="indefinite"/></circle><circle cx="162" cy="52" r="3"><animate attributeName="opacity" values="0;1;0" dur="1.6s" begin=".5s" repeatCount="indefinite"/></circle><circle cx="148" cy="78" r="3"><animate attributeName="opacity" values="0;1;0" dur="1.6s" begin="1s" repeatCount="indefinite"/></circle><circle cx="110" cy="82" r="3"><animate attributeName="opacity" values="0;1;0" dur="1.6s" begin=".8s" repeatCount="indefinite"/></circle></g>`,
 l_kroon:`<path d="M130 0V14" stroke="#B8860B" stroke-width="2"/><path d="M108 22c0 10 10 14 22 14s22-4 22-14z" fill="#FFD84D" stroke="#B8860B" stroke-width="1.8"/><path d="M112 22v-6M130 22v-9M148 22v-6" stroke="#B8860B" stroke-width="2.4"/><g fill="#FFF3B0"><path d="M112 14q-3-4 0-7 3 3 0 7z"><animate attributeName="opacity" values="1;.4;1" dur="1.3s" repeatCount="indefinite"/></path><path d="M130 11q-3-4 0-7 3 3 0 7z"><animate attributeName="opacity" values="1;.4;1" dur="1.3s" begin=".4s" repeatCount="indefinite"/></path><path d="M148 14q-3-4 0-7 3 3 0 7z"><animate attributeName="opacity" values="1;.4;1" dur="1.3s" begin=".8s" repeatCount="indefinite"/></path></g><g fill="#BFEAFF" stroke="#5BB8E8" stroke-width="1"><path d="M114 36l-3 9 3 4 3-4z"/><path d="M126 38l-3 11 3 4 3-4z"/><path d="M138 38l-3 11 3 4 3-4z"/><path d="M148 36l-3 9 3 4 3-4z"/></g>`,

 l_slinger:`<path d="M130 0V19" stroke="#5A3A1C" stroke-width="1.6"/><path d="M92 6Q130 34 168 6" fill="none" stroke="#5A3A1C" stroke-width="1.6"/>${[[100,13,"#FF5A36"],[110,19,"#FFC531"],[120,24,"#2FC468"],[130,25,"#7EC8FF"],[140,24,"#FF8AB8"],[150,19,"#FFC531"],[160,13,"#FF5A36"]].map(([x,y,c],i)=>`<circle cx="${x}" cy="${y+3}" r="3.4" fill="${c}"><animate attributeName="opacity" values="1;.45;1" dur="${1.6+i*.15}s" repeatCount="indefinite"/></circle>`).join("")}`,
 z_zak:`<ellipse cx="38" cy="124" rx="34" ry="4" fill="rgba(0,0,0,.12)"/><path d="M8 124c-6-22 8-40 30-40s36 18 30 40z" fill="#FF8A5B"/><path d="M20 100c4-6 12-9 22-8" stroke="#FFB48F" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
 z_stoel:`<ellipse cx="38" cy="125" rx="34" ry="4" fill="rgba(0,0,0,.12)"/><rect x="16" y="74" width="44" height="34" rx="12" fill="#7B5CE0"/><rect x="8" y="92" width="12" height="30" rx="6" fill="#6746C8"/><rect x="56" y="92" width="12" height="30" rx="6" fill="#6746C8"/><rect x="12" y="102" width="52" height="20" rx="8" fill="#9C7DF0"/><path d="M14 124v4M62 124v4" stroke="#4A3299" stroke-width="3" stroke-linecap="round"/>`,
 z_bank:`<ellipse cx="40" cy="126" rx="38" ry="4" fill="rgba(0,0,0,.12)"/><rect x="8" y="76" width="68" height="30" rx="12" fill="#2B7DE9"/><rect x="2" y="92" width="14" height="32" rx="7" fill="#1A5BB8"/><rect x="68" y="92" width="14" height="32" rx="7" fill="#1A5BB8"/><rect x="10" y="100" width="64" height="22" rx="8" fill="#4A98F5"/><rect x="50" y="86" width="14" height="14" rx="4" fill="#FFC531" transform="rotate(12 57 93)"/>`,
 z_bed:`<ellipse cx="40" cy="126" rx="38" ry="4" fill="rgba(0,0,0,.12)"/><rect x="2" y="68" width="9" height="56" rx="3" fill="#8A5A2B"/><rect x="6" y="104" width="70" height="18" rx="4" fill="#A8743A"/><rect x="8" y="90" width="68" height="18" rx="7" fill="#fff"/><rect x="30" y="88" width="46" height="22" rx="7" fill="#2FC468"/><path d="M36 92v14M44 92v14M52 92v14M60 92v14M68 92v14" stroke="#17964A" stroke-width="1.4"/><rect x="11" y="82" width="22" height="13" rx="6" fill="#FFE08A"/>`,
 r_plant:`<ellipse cx="172" cy="124" rx="18" ry="3.5" fill="rgba(0,0,0,.12)"/><path d="M160 106h24l-3 18h-18z" fill="#C9822B"/><g fill="#2FC468" stroke="#17964A" stroke-width="1"><ellipse cx="166" cy="92" rx="5" ry="12" transform="rotate(-24 166 92)"/><ellipse cx="172" cy="88" rx="5" ry="14"/><ellipse cx="178" cy="92" rx="5" ry="12" transform="rotate(24 178 92)"/></g>`,
 r_cactus:`<ellipse cx="172" cy="124" rx="18" ry="3.5" fill="rgba(0,0,0,.12)"/><rect x="166" y="76" width="13" height="34" rx="6.5" fill="#2FC468" stroke="#17964A" stroke-width="1.4"/><path d="M166 94h-5a4 4 0 0 1-4-4V84M179 98h5a4 4 0 0 0 4-4V88" stroke="#17964A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M166 94h-5a4 4 0 0 1-4-4V84M179 98h5a4 4 0 0 0 4-4V88" stroke="#2FC468" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M160 108h24l-3 16h-18z" fill="#FF8A5B"/><circle cx="172" cy="74" r="2.6" fill="#FF5AA5"/>`,
 r_boeken:`<ellipse cx="170" cy="126" rx="26" ry="3.5" fill="rgba(0,0,0,.12)"/><rect x="146" y="48" width="48" height="76" rx="3" fill="#A8743A"/><rect x="150" y="52" width="40" height="22" fill="#7C5326"/><rect x="150" y="78" width="40" height="22" fill="#7C5326"/><rect x="150" y="104" width="40" height="16" fill="#7C5326"/><g><rect x="152" y="56" width="6" height="18" fill="#E53935"/><rect x="159" y="58" width="6" height="16" fill="#2B7DE9"/><rect x="166" y="55" width="7" height="19" fill="#FFC531"/><rect x="174" y="60" width="6" height="14" fill="#2FC468"/><rect x="181" y="57" width="6" height="17" fill="#8E5CE6"/><rect x="152" y="84" width="8" height="16" fill="#FF8A5B"/><rect x="161" y="82" width="6" height="18" fill="#17964A"/><rect x="168" y="85" width="7" height="15" fill="#E8559A"/><circle cx="182" cy="94" r="6" fill="#7EC8FF"/><rect x="153" y="108" width="14" height="12" rx="2" fill="#FFE08A"/></g>`,
 r_aqua:`<ellipse cx="170" cy="126" rx="26" ry="3.5" fill="rgba(0,0,0,.12)"/><rect x="148" y="102" width="44" height="22" rx="3" fill="#8A5A2B"/><rect x="148" y="62" width="44" height="42" rx="6" fill="#BFE9FF" stroke="#fff" stroke-width="2.4"/><rect x="150" y="76" width="40" height="26" rx="3" fill="#6EC6F5" opacity=".75"/><path d="M158 100c0-8 2-14 4-18M162 100c1-6 4-10 7-12" stroke="#2FC468" stroke-width="2.6" fill="none" stroke-linecap="round"/><g><animateTransform attributeName="transform" type="translate" values="0 0;14 -3;0 0" dur="5s" repeatCount="indefinite"/><ellipse cx="164" cy="88" rx="6" ry="3.6" fill="#FF8A4C"/><path d="M158 88l-4-3v6z" fill="#FF8A4C"/><circle cx="167" cy="87" r=".9" fill="#0E2A33"/></g><circle cx="182" cy="82" r="1.8" fill="#fff" opacity=".8"><animate attributeName="cy" values="96;70" dur="2.6s" repeatCount="indefinite"/></circle>`,
 r_piano:`<ellipse cx="168" cy="127" rx="30" ry="3.5" fill="rgba(0,0,0,.12)"/><path d="M142 72h54v6H142z" fill="#3A3A48"/><rect x="144" y="78" width="50" height="22" rx="3" fill="#2B2B35"/><rect x="142" y="98" width="54" height="8" rx="2" fill="#3A3A48"/><rect x="144" y="100" width="50" height="9" fill="#fff"/><path d="M152 100v9M160 100v9M168 100v9M176 100v9M184 100v9" stroke="#C9D2D6" stroke-width="1"/><g fill="#0E2A33"><rect x="150" y="100" width="4" height="5"/><rect x="158" y="100" width="4" height="5"/><rect x="174" y="100" width="4" height="5"/><rect x="182" y="100" width="4" height="5"/></g><path d="M146 108v16M192 108v16" stroke="#2B2B35" stroke-width="5" stroke-linecap="round"/><g fill="#8E5CE6"><path d="M158 64q2-8 8-8v-9"><animate attributeName="opacity" values="0;1;0" dur="2.4s" repeatCount="indefinite"/></path></g><circle cx="158" cy="64" r="3.4" fill="#8E5CE6"><animate attributeName="opacity" values="0;1;0" dur="2.4s" repeatCount="indefinite"/></circle><circle cx="186" cy="60" r="3.4" fill="#E8559A"><animate attributeName="opacity" values="0;1;0" dur="2.4s" begin="1.2s" repeatCount="indefinite"/></circle>`,

 bh_strand:`<rect width="200" height="96" fill="#BFE9FF"/><rect y="58" width="200" height="38" fill="#6EC6F5"/><path d="M0 66q12-6 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0" stroke="#fff" stroke-width="2" fill="none"/><circle cx="168" cy="24" r="11" fill="#FFD84D"/><g fill="#fff"><ellipse cx="40" cy="22" rx="16" ry="5"/><ellipse cx="52" cy="18" rx="10" ry="4"/></g>`,
 bh_onder:`<rect width="200" height="96" fill="#2B7DE9"/><rect width="200" height="96" fill="#7EC8FF" opacity=".25"/><g fill="#fff" opacity=".6"><circle cx="30" cy="70" r="3"><animate attributeName="cy" values="80;10" dur="5s" repeatCount="indefinite"/></circle><circle cx="120" cy="80" r="2.4"><animate attributeName="cy" values="90;12" dur="6.5s" repeatCount="indefinite"/></circle><circle cx="170" cy="60" r="3.4"><animate attributeName="cy" values="85;8" dur="4.2s" repeatCount="indefinite"/></circle></g><path d="M20 96c0-14 4-22 8-26M26 96c1-10 5-16 10-20" stroke="#2FC468" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="96" cy="46" rx="11" ry="6" fill="#FF8A5B"/><path d="M106 46l9-6v12z" fill="#FF8A5B"/><circle cx="90" cy="45" r="1.6" fill="#0E2A33"/>`,
 vl_zand:`<rect y="96" width="200" height="44" fill="#F2D9A0"/><g fill="#E3C27A"><circle cx="20" cy="108" r="1.8"/><circle cx="70" cy="122" r="1.8"/><circle cx="120" cy="110" r="1.8"/><circle cx="160" cy="130" r="1.8"/><circle cx="40" cy="134" r="1.8"/><circle cx="184" cy="114" r="1.8"/></g><path d="M100 126l5-6 3 4 4-5 4 7z" fill="#FF8AB8" stroke="#E8559A" stroke-width="1"/>`,
 m_krans:`<g transform="translate(24 12)"><circle cx="23" cy="20" r="17" fill="none" stroke="#17964A" stroke-width="8"/><circle cx="23" cy="20" r="17" fill="none" stroke="#2FC468" stroke-width="3" stroke-dasharray="3 4"/><circle cx="12" cy="28" r="2.6" fill="#E53935"/><circle cx="34" cy="28" r="2.6" fill="#E53935"/><path d="M23 38l-6 9 6-3 6 3z" fill="#E53935"/></g>`,
 r_boom:`<ellipse cx="172" cy="126" rx="22" ry="3.5" fill="rgba(0,0,0,.12)"/><rect x="168" y="112" width="8" height="12" fill="#8A5A2B"/><path d="M172 46l-20 34h12l-18 30h52l-18-30h12z" fill="#17964A"/><path d="M172 54l-14 24h10l-14 26h36l-14-26h10z" fill="#2FC468"/><path d="M172 38l2.4 5 5.4.8-4 3.8 1 5.4-4.8-2.6-4.8 2.6 1-5.4-4-3.8 5.4-.8z" fill="#FFD84D"/><circle cx="165" cy="82" r="3" fill="#E53935"><animate attributeName="opacity" values="1;.4;1" dur="1.6s" repeatCount="indefinite"/></circle><circle cx="180" cy="96" r="3" fill="#FFC531"><animate attributeName="opacity" values="1;.4;1" dur="1.6s" begin=".5s" repeatCount="indefinite"/></circle><circle cx="162" cy="104" r="3" fill="#7EC8FF"><animate attributeName="opacity" values="1;.4;1" dur="1.6s" begin="1s" repeatCount="indefinite"/></circle>`,
 r_pop:`<ellipse cx="172" cy="126" rx="20" ry="3.5" fill="rgba(0,0,0,.12)"/><circle cx="172" cy="108" r="16" fill="#fff" stroke="#DCEBF5" stroke-width="2"/><circle cx="172" cy="84" r="11" fill="#fff" stroke="#DCEBF5" stroke-width="2"/><circle cx="169" cy="82" r="1.6" fill="#0E2A33"/><circle cx="175" cy="82" r="1.6" fill="#0E2A33"/><path d="M172 85l7 2-7 2z" fill="#FF8A4C"/><circle cx="172" cy="104" r="1.8" fill="#0E2A33"/><circle cx="172" cy="111" r="1.8" fill="#0E2A33"/><path d="M161 74h22l-3-8h-16z" fill="#E53935"/>`,
 r_slak:`<ellipse cx="172" cy="124" rx="18" ry="3" fill="rgba(0,0,0,.12)"/><path d="M150 122c14 4 36 4 40 0 0-6-6-8-12-8h-24c-4 0-4 8-4 8z" fill="#FFC9A8"/><circle cx="170" cy="106" r="13" fill="#FF8A5B"/><path d="M170 106m-8 0a8 8 0 1 1 8 8" stroke="#E0663B" stroke-width="2.4" fill="none"/><path d="M152 114l-3-12M157 113l-1-12" stroke="#FFC9A8" stroke-width="2.4" stroke-linecap="round"/><circle cx="149" cy="101" r="2" fill="#0E2A33"/><circle cx="156" cy="100" r="2" fill="#0E2A33"/>`,
 r_lelie:`<ellipse cx="172" cy="125" rx="20" ry="3.5" fill="rgba(0,0,0,.12)"/><ellipse cx="172" cy="121" rx="20" ry="6" fill="#2FA25E"/><path d="M172 121V92" stroke="#2A8A50" stroke-width="3"/><path d="M172 121q-9-10-8-20M172 121q9-8 8-16" stroke="#2A8A50" stroke-width="2.4" fill="none"/><g fill="#FF8AB8"><ellipse cx="172" cy="84" rx="4" ry="9"/><ellipse cx="165" cy="88" rx="4" ry="8" transform="rotate(-35 165 88)"/><ellipse cx="179" cy="88" rx="4" ry="8" transform="rotate(35 179 88)"/></g><circle cx="172" cy="90" r="3" fill="#FFC531"/><ellipse cx="160" cy="98" rx="5" ry="2.4" fill="#58C27F"/>`,
 r_riet:`<ellipse cx="172" cy="125" rx="20" ry="3.5" fill="rgba(0,0,0,.12)"/><g stroke="#6B8E3A" stroke-width="3" stroke-linecap="round" fill="none"><path d="M160 124Q158 100 162 76"/><path d="M168 124Q168 94 170 64"/><path d="M176 124Q178 98 176 70"/><path d="M184 124Q188 104 186 84"/></g><g fill="#7A4B22"><ellipse cx="162" cy="72" rx="3.2" ry="8"/><ellipse cx="170" cy="60" rx="3.2" ry="8"/><ellipse cx="176" cy="66" rx="3.2" ry="8"/><ellipse cx="186" cy="80" rx="3.2" ry="7"/></g>`,
 r_eend:`<ellipse cx="172" cy="125" rx="16" ry="3.5" fill="rgba(0,0,0,.12)"/><ellipse cx="172" cy="123" rx="17" ry="3" fill="#8ED6EE" opacity=".6"/><ellipse cx="170" cy="115" rx="14" ry="9" fill="#FFD84D"/><path d="M160 112q6 8 16 2" stroke="#E0A300" stroke-width="2" fill="none"/><circle cx="180" cy="102" r="7.5" fill="#FFD84D"/><path d="M186 103l7 2-7 3z" fill="#FF8A4C"/><circle cx="182" cy="100" r="1.6" fill="#0E2A33"/><path d="M158 110l-5-5 1 8z" fill="#FFD84D"/>`,
 r_parasol:`<ellipse cx="172" cy="125" rx="18" ry="3.5" fill="rgba(0,0,0,.12)"/><rect x="171" y="76" width="3" height="48" fill="#8A5A2B"/><path d="M146 84a26 22 0 0 1 52 0z" fill="#fff"/><path d="M146 84a26 22 0 0 1 17-20l-4 20z M172 62v22h12l-2-21z M198 84a26 22 0 0 0-10-17l-6 17z" fill="#FF5A36"/><circle cx="172" cy="61" r="2.4" fill="#8A5A2B"/>`,
 r_vuur:`<ellipse cx="172" cy="125" rx="22" ry="3.5" fill="rgba(0,0,0,.12)"/><g fill="#8C8A84"><ellipse cx="154" cy="122" rx="5" ry="3.4"/><ellipse cx="164" cy="125" rx="5" ry="3.4"/><ellipse cx="180" cy="125" rx="5" ry="3.4"/><ellipse cx="190" cy="122" rx="5" ry="3.4"/></g><rect x="156" y="115" width="32" height="7" rx="3.5" fill="#6B4320" transform="rotate(-12 172 118)"/><rect x="156" y="115" width="32" height="7" rx="3.5" fill="#8A5A2B" transform="rotate(12 172 118)"/><path d="M172 116c-12-4-10-18-2-26 0 8 6 8 6 16 4-4 4-10 2-14 10 8 10 20-6 24z" fill="#FF8A4C"><animate attributeName="opacity" values="1;.8;1" dur=".7s" repeatCount="indefinite"/></path><path d="M172 116c-6-2-5-9-1-13 1 4 4 4 3 9z" fill="#FFD84D"/>`,
 r_tent:`<ellipse cx="172" cy="125" rx="26" ry="3.5" fill="rgba(0,0,0,.12)"/><path d="M144 124L172 74l28 50z" fill="#FF8A4C"/><path d="M172 74l28 50h-14z" fill="#E8682A"/><path d="M172 98l-10 26h20z" fill="#7A3A12"/><path d="M172 74v-9" stroke="#8A5A2B" stroke-width="2"/><path d="M172 65l9 3-9 3z" fill="#2FC468"/>`,
 r_boot:`<ellipse cx="172" cy="125" rx="26" ry="3.5" fill="rgba(0,0,0,.12)"/><path d="M144 106h56l-8 18h-40z" fill="#8A5A2B"/><path d="M146 111h52" stroke="#FFC531" stroke-width="3"/><path d="M152 118h40" stroke="#6B4320" stroke-width="1.4"/><path d="M158 106l24-22" stroke="#C99B63" stroke-width="3" stroke-linecap="round"/><ellipse cx="184" cy="82" rx="3" ry="7" fill="#C99B63" transform="rotate(40 184 82)"/><rect x="168" y="96" width="16" height="4" rx="2" fill="#C99B63"/>`,
 z_hangmat:`<ellipse cx="40" cy="125" rx="40" ry="3.5" fill="rgba(0,0,0,.12)"/><rect x="6" y="78" width="6" height="48" rx="3" fill="#8A5A2B"/><rect x="68" y="78" width="6" height="48" rx="3" fill="#8A5A2B"/><path d="M10 84Q40 118 70 84Q40 104 10 84z" fill="#FFC531" stroke="#E0A300" stroke-width="1.6"/><path d="M12 86Q40 112 68 86" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>`,
 l_lantaarn:`<path d="M130 0V14" stroke="#5A3A1C" stroke-width="1.6"/><path d="M120 18l4-6h12l4 6z" fill="#5A3A1C"/><rect x="122" y="18" width="16" height="24" rx="4" fill="#FF8A4C"/><rect x="125" y="21" width="10" height="18" rx="3" fill="#FFF3B0"><animate attributeName="opacity" values="1;.65;1" dur="1.8s" repeatCount="indefinite"/></rect><rect x="122" y="42" width="16" height="3" rx="1.5" fill="#5A3A1C"/><ellipse cx="130" cy="30" rx="26" ry="22" fill="#FFF3B0" opacity=".18"><animate attributeName="opacity" values=".22;.1;.22" dur="1.8s" repeatCount="indefinite"/></ellipse>`,
 l_vuurvlieg:`${[[96,34,0],[118,58,.6],[138,26,1.1],[160,48,.3],[178,30,1.5],[108,78,.9],[150,72,1.8]].map(([x,y,d])=>`<g><circle cx="${x}" cy="${y}" r="7" fill="#FFF3A0" opacity=".22"><animate attributeName="opacity" values=".1;.35;.1" dur="2.4s" begin="${d}s" repeatCount="indefinite"/></circle><circle cx="${x}" cy="${y}" r="2.2" fill="#FFE55C"><animate attributeName="opacity" values=".4;1;.4" dur="2.4s" begin="${d}s" repeatCount="indefinite"/><animate attributeName="cy" values="${y};${y-5};${y}" dur="4s" begin="${d}s" repeatCount="indefinite"/></circle></g>`).join("")}`,
 m_bord:`${rmPoster('<rect x="4" y="4" width="38" height="30" fill="#D9A864"/><path d="M4 14h38M4 24h38" stroke="#B3803F" stroke-width="1.4"/><text x="23" y="23.5" font-size="9.5" font-weight="800" text-anchor="middle" fill="#5A3A1C">Vijver</text>')}`,
 k_lelie:`<ellipse cx="100" cy="128" rx="46" ry="8.4" fill="#2A8A50"/><ellipse cx="100" cy="127" rx="42" ry="7" fill="#43BC74"/><path d="M100 127H140M100 127L134 122M100 127L134 132M100 127L66 122M100 127L66 132" stroke="#2A8A50" stroke-width="1.2" fill="none"/>`,
 k_picknick:`<defs><clipPath id="pkc"><ellipse cx="100" cy="128" rx="50" ry="9"/></clipPath></defs><ellipse cx="100" cy="128" rx="50" ry="9" fill="#fff"/><g clip-path="url(#pkc)" fill="#E53935" opacity=".85"><rect x="50" y="122" width="100" height="5"/><rect x="50" y="132" width="100" height="5"/>${[56,76,96,116,136].map(x=>`<rect x="${x}" y="118" width="10" height="20"/>`).join("")}</g>`,
 r_anker:`<ellipse cx="172" cy="125" rx="18" ry="3.5" fill="rgba(0,0,0,.12)"/><g stroke="#3D4B52" stroke-width="4.5" fill="none" stroke-linecap="round"><path d="M172 80v42"/><path d="M158 90h28"/><path d="M152 108q6 16 20 16t20-16"/></g><circle cx="172" cy="76" r="5" fill="none" stroke="#3D4B52" stroke-width="3.4"/><path d="M152 108l-4-5M192 108l4-5" stroke="#3D4B52" stroke-width="4.5" stroke-linecap="round"/>`,
 r_zeester:`<ellipse cx="172" cy="125" rx="14" ry="3.5" fill="rgba(0,0,0,.12)"/><path d="M172 100l5 10 11 1-8 8 2 11-10-6-10 6 2-11-8-8 11-1z" fill="#FF8A5B" stroke="#E8682A" stroke-width="1.6" stroke-linejoin="round"/><g fill="#FFD3B8"><circle cx="172" cy="112" r="1.8"/><circle cx="166" cy="116" r="1.4"/><circle cx="178" cy="116" r="1.4"/></g>`,
 r_koraal:`<ellipse cx="172" cy="125" rx="20" ry="3.5" fill="rgba(0,0,0,.12)"/><g stroke="#FF6F91" stroke-width="5" fill="none" stroke-linecap="round"><path d="M172 124V96M172 112l-12-12v-12M172 106l12-10v-14M160 100l-8-6"/></g><g fill="#FF8FAE"><circle cx="160" cy="86" r="4"/><circle cx="184" cy="80" r="4"/><circle cx="172" cy="94" r="4"/><circle cx="152" cy="93" r="3.4"/></g>`,
 r_schatkist:`<ellipse cx="172" cy="125" rx="22" ry="3.5" fill="rgba(0,0,0,.12)"/><rect x="150" y="104" width="44" height="20" rx="3" fill="#8A5A2B"/><path d="M150 106a22 14 0 0 1 44 0z" fill="#A66E34"/><rect x="150" y="104" width="44" height="4" fill="#C9A227"/><rect x="167" y="108" width="10" height="9" rx="2" fill="#FFC531" stroke="#B8860B" stroke-width="1.2"/><g fill="#FFD84D"><circle cx="160" cy="100" r="3"/><circle cx="170" cy="98" r="3.4"/><circle cx="181" cy="99" r="3"/><circle cx="188" cy="102" r="2.6"/></g>`,
 r_vuurtoren:`<ellipse cx="172" cy="125" rx="18" ry="3.5" fill="rgba(0,0,0,.12)"/><path d="M160 124l4-52h16l4 52z" fill="#fff"/><path d="M162 108h20l1.4-14h-23zM164 84h16l1-12h-18z" fill="#E53935"/><rect x="161" y="62" width="22" height="10" rx="2" fill="#3D4B52"/><rect x="165" y="52" width="14" height="10" fill="#FFF3B0"><animate attributeName="opacity" values="1;.55;1" dur="1.6s" repeatCount="indefinite"/></rect><path d="M163 52l9-10 9 10z" fill="#E53935"/>`,
 z_strandstoel:`<ellipse cx="40" cy="125" rx="30" ry="3.5" fill="rgba(0,0,0,.12)"/><path d="M14 124l12-44h6l-8 44z M60 124L48 84h-6l8 40z" fill="#8A5A2B"/><path d="M20 80q20 8 40 0l4 34q-24 8-48 0z" fill="#fff"/><g fill="#2B7DE9"><path d="M22 84q18 6 36 0l1 8q-19 6-38 0z"/><path d="M24 104q16 5 32 0l.6 8q-16 5-33 0z"/></g>`,
 l_kwal:`<path d="M130 0V18" stroke="#7B5CE0" stroke-width="1.4"/><path d="M110 40a20 18 0 0 1 40 0z" fill="#C9A8FF"><animate attributeName="opacity" values=".95;.65;.95" dur="2.2s" repeatCount="indefinite"/></path><path d="M114 40q2 12-2 22M122 40q-2 14 2 26M130 40v26M138 40q2 12-2 22M146 40q-2 14 2 22" stroke="#B48CFF" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="130" cy="46" rx="30" ry="24" fill="#C9A8FF" opacity=".16"/>`,
 vl_planken:`<rect y="96" width="200" height="44" fill="#B9854A"/>${[0,1,2,3].map(i=>`<rect y="${98+i*10}" width="200" height="1.6" fill="#8A5A2B"/>`).join("")}${[30,90,150,60,120].map((x,i)=>`<rect x="${x}" y="${98+(i%4)*10}" width="1.6" height="10" fill="#8A5A2B"/>`).join("")}`,
 vl_ijs:`<rect y="96" width="200" height="44" fill="#CDEEFF"/><path d="M20 108l30 10M120 102l40 14M60 126l30-8M150 130l26-6" stroke="#fff" stroke-width="2" opacity=".8" stroke-linecap="round"/><ellipse cx="60" cy="110" rx="26" ry="3" fill="#fff" opacity=".6"/><ellipse cx="150" cy="122" rx="30" ry="3" fill="#fff" opacity=".5"/>`,
 r_draakboot:`<ellipse cx="172" cy="125" rx="24" ry="3.5" fill="rgba(0,0,0,.12)"/><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -2.4;0 0" dur="2.6s" repeatCount="indefinite"/><path d="M142 106h60l-8 18h-44z" fill="#2FA35B"/><path d="M146 111h52" stroke="#FFC531" stroke-width="3"/><path d="M142 106q-6-6-4-20 8 2 8 10l4 6z" fill="#2FA35B"/><circle cx="141" cy="90" r="1.8" fill="#fff"/><path d="M137 84l-4-6 7 2z" fill="#FF5A36"/><path d="M168 106V74" stroke="#8A5A2B" stroke-width="2.4"/><path d="M168 76l22 14h-22z" fill="#FF8A4C"/><path d="M168 80l-14 14h14z" fill="#FFC531"/></g>`,
 r_fontein:`<ellipse cx="172" cy="125" rx="24" ry="3.5" fill="rgba(0,0,0,.12)"/><ellipse cx="172" cy="118" rx="26" ry="7" fill="#9FB4BC"/><ellipse cx="172" cy="116" rx="22" ry="5" fill="#7EC8FF"/><rect x="168" y="96" width="8" height="20" fill="#B8C7CD"/><ellipse cx="172" cy="96" rx="12" ry="3.4" fill="#B8C7CD"/><g stroke="#BFEAFF" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M172 94Q172 70 172 66"><animate attributeName="opacity" values="1;.5;1" dur="1.2s" repeatCount="indefinite"/></path><path d="M172 94Q160 72 150 96"><animate attributeName="opacity" values=".5;1;.5" dur="1.2s" repeatCount="indefinite"/></path><path d="M172 94Q184 72 194 96"><animate attributeName="opacity" values=".5;1;.5" dur="1.2s" repeatCount="indefinite"/></path></g>`,
 l_sterrenhemel:`${[[96,18,5],[112,40,4],[130,12,6],[146,34,4.4],[162,16,5],[178,42,4],[120,62,3.6],[154,58,4],[188,20,3.6]].map(([x,y,r],i)=>`<g><path d="M${x} 0V${y-r}" stroke="#7A6A3A" stroke-width=".8"/><path d="M${x} ${y-r}l${r*.3} ${r*.7} ${r*.8} .1-${r*.6} ${r*.5} ${r*.2} ${r*.8}-${r*.7}-${r*.45}-${r*.7} ${r*.45} ${r*.2}-${r*.8}-${r*.6}-${r*.5} ${r*.8}-.1z" fill="#FFD84D"><animate attributeName="opacity" values="1;.55;1" dur="${1.6+i*.2}s" repeatCount="indefinite"/></path></g>`).join("")}`,
 z_troon:`<ellipse cx="40" cy="125" rx="34" ry="3.5" fill="rgba(0,0,0,.12)"/><ellipse cx="40" cy="120" rx="32" ry="6" fill="#2FA25E"/><rect x="18" y="66" width="44" height="50" rx="10" fill="#B8860B"/><path d="M18 76q22-18 44 0v-8q-22-16-44 0z" fill="#FFC531"/><rect x="24" y="86" width="32" height="28" rx="6" fill="#E53935"/><rect x="12" y="92" width="10" height="26" rx="4" fill="#FFC531"/><rect x="58" y="92" width="10" height="26" rx="4" fill="#FFC531"/><g fill="#FF8AB8"><circle cx="40" cy="74" r="3.4"/><circle cx="30" cy="72" r="2.6"/><circle cx="50" cy="72" r="2.6"/></g>`,
 r_brug:`<ellipse cx="172" cy="125" rx="24" ry="3.5" fill="rgba(0,0,0,.12)"/><g fill="none" stroke-width="4.4" stroke-linecap="round"><path d="M138 124a34 44 0 0 1 68 0" stroke="#E53935"/><path d="M143 124a29 38 0 0 1 58 0" stroke="#FFC531"/><path d="M148 124a24 32 0 0 1 48 0" stroke="#2FC468"/><path d="M153 124a19 26 0 0 1 38 0" stroke="#2B7DE9"/></g><ellipse cx="141" cy="123" rx="7" ry="3" fill="#fff"/><ellipse cx="203" cy="123" rx="7" ry="3" fill="#fff"/>`,
 r_arcade:`<ellipse cx="172" cy="125" rx="24" ry="3.5" fill="rgba(0,0,0,.12)"/><rect x="150" y="66" width="44" height="58" rx="5" fill="#2B3A7A"/><rect x="150" y="66" width="44" height="8" rx="4" fill="#E53935"/><rect x="155" y="78" width="34" height="24" rx="3" fill="#0E2A33"/><rect x="157" y="80" width="30" height="20" rx="2" fill="#2BFFB0"><animate attributeName="opacity" values=".9;.55;.9" dur="1.4s" repeatCount="indefinite"/></rect><rect x="162" y="86" width="5" height="5" fill="#0E2A33"/><rect x="174" y="92" width="5" height="5" fill="#0E2A33"/><circle cx="162" cy="110" r="3.4" fill="#FFC531"/><circle cx="172" cy="110" r="3.4" fill="#FF3DCB"/><rect x="180" y="107" width="8" height="5" rx="2" fill="#7EC8FF"/>`,
 r_skate:`<ellipse cx="172" cy="125" rx="24" ry="3.5" fill="rgba(0,0,0,.12)"/><path d="M146 124h52V96q-30 0-52 28z" fill="#8C9AA0"/><path d="M146 124q22-28 52-28" fill="none" stroke="#5E6C72" stroke-width="3"/><path d="M158 118l36-18" stroke="#FFC531" stroke-width="3" stroke-dasharray="6 5"/><rect x="198" y="96" width="3" height="28" fill="#5E6C72"/>`,
 l_ufo:`<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="3s" repeatCount="indefinite"/><path d="M118 34h24l22 90H96z" fill="#BFFFB0" opacity=".2"><animate attributeName="opacity" values=".28;.12;.28" dur="2s" repeatCount="indefinite"/></path><ellipse cx="130" cy="22" rx="12" ry="9" fill="#7EC8FF" opacity=".85"/><ellipse cx="130" cy="30" rx="28" ry="8" fill="#9AA8AE" stroke="#6F7E86" stroke-width="1.6"/><g fill="#FFD84D"><circle cx="110" cy="31" r="2"><animate attributeName="opacity" values="1;.3;1" dur="1.2s" begin="0.0s" repeatCount="indefinite"/></circle><circle cx="120" cy="31" r="2"><animate attributeName="opacity" values="1;.3;1" dur="1.2s" begin="0.2s" repeatCount="indefinite"/></circle><circle cx="130" cy="31" r="2"><animate attributeName="opacity" values="1;.3;1" dur="1.2s" begin="0.4s" repeatCount="indefinite"/></circle><circle cx="140" cy="31" r="2"><animate attributeName="opacity" values="1;.3;1" dur="1.2s" begin="0.6s" repeatCount="indefinite"/></circle><circle cx="150" cy="31" r="2"><animate attributeName="opacity" values="1;.3;1" dur="1.2s" begin="0.8s" repeatCount="indefinite"/></circle></g></g>`,
 r_kasteel:`<ellipse cx="172" cy="125" rx="26" ry="3.5" fill="rgba(0,0,0,.12)"/><rect x="152" y="88" width="40" height="36" fill="#B8C0C8"/><rect x="144" y="70" width="14" height="54" fill="#A4ADB6"/><rect x="186" y="70" width="14" height="54" fill="#A4ADB6"/><g fill="#A4ADB6"><rect x="144" y="65" width="4" height="6"/><rect x="151" y="65" width="4" height="6"/><rect x="186" y="65" width="4" height="6"/><rect x="193" y="65" width="4" height="6"/><rect x="158" y="83" width="5" height="6"/><rect x="170" y="83" width="5" height="6"/><rect x="182" y="83" width="5" height="6"/></g><path d="M165 124v-14a7 7 0 0 1 14 0v14z" fill="#5A3A1C"/><rect x="149" y="80" width="4" height="8" rx="2" fill="#33454B"/><rect x="191" y="80" width="4" height="8" rx="2" fill="#33454B"/><path d="M172 66v-16" stroke="#6B4320" stroke-width="2"/><path d="M172 50l14 4-14 5z" fill="#E53935"><animate attributeName="d" values="M172 50l14 4-14 5z;M172 50l12 2-12 7z;M172 50l14 4-14 5z" dur="1.6s" repeatCount="indefinite"/></path>`,
 r_vulkaan:`<ellipse cx="172" cy="125" rx="32" ry="3.5" fill="rgba(0,0,0,.12)"/><path d="M136 124L164 72h16l28 52z" fill="#6B4A3A"/><path d="M164 72h16l3 8h-22z" fill="#3A2A22"/><path d="M168 76q-3 20-12 44h10q4-24 6-44zM176 76q3 16 8 44h-10q-2-22-2-44z" fill="#FF5A1F" opacity=".9"><animate attributeName="opacity" values=".9;.6;.9" dur="1.4s" repeatCount="indefinite"/></path><circle cx="172" cy="72" r="5" fill="#FFD84D"><animate attributeName="r" values="5;6.4;5" dur="1s" repeatCount="indefinite"/></circle><g fill="#8C8A84"><circle cx="168" cy="62" r="4.0" opacity=".6"><animate attributeName="cy" values="66;40" dur="2.6s" begin="0.0s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0" dur="2.6s" begin="0.0s" repeatCount="indefinite"/></circle><circle cx="172" cy="62" r="5.0" opacity=".6"><animate attributeName="cy" values="66;40" dur="3.0s" begin="0.8s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0" dur="3.0s" begin="0.8s" repeatCount="indefinite"/></circle><circle cx="176" cy="62" r="6.0" opacity=".6"><animate attributeName="cy" values="66;40" dur="3.4s" begin="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0" dur="3.4s" begin="1.6s" repeatCount="indefinite"/></circle></g>`,
 l_wolk:`<g><animateTransform attributeName="transform" type="translate" values="0 0;3 0;0 0" dur="5s" repeatCount="indefinite"/><g fill="#fff"><ellipse cx="124" cy="34" rx="22" ry="11"/><ellipse cx="144" cy="30" rx="18" ry="11"/><ellipse cx="108" cy="38" rx="14" ry="8"/><ellipse cx="136" cy="40" rx="24" ry="8"/></g><path d="M112 46h14v5h-14zM122 56h14v5h-14zM132 66h14v5h-14z" fill="#E6EEF5" stroke="#C5D3DE" stroke-width="1"/><path d="M118 22v-8M132 22v-12" stroke="#8A5A2B" stroke-width="1.6"/><path d="M118 14l8 2-8 3zM132 10l8 2-8 3z" fill="#FF8AB8"/></g>`,
 r_waterval:`<ellipse cx="172" cy="125" rx="26" ry="3.5" fill="rgba(0,0,0,.12)"/><path d="M146 124V62q26-8 52 0v62z" fill="#7C8A92"/><path d="M146 62q26-8 52 0" stroke="#5E6C72" stroke-width="2" fill="none"/><defs><linearGradient id="wvg" x1="0" x2="1"><stop offset="0" stop-color="#E53935"/><stop offset=".25" stop-color="#FFC531"/><stop offset=".5" stop-color="#2FC468"/><stop offset=".75" stop-color="#2B7DE9"/><stop offset="1" stop-color="#8E5CE6"/></linearGradient></defs><rect x="156" y="62" width="32" height="56" fill="url(#wvg)" opacity=".9"/><g stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"><path d="M160 66v10"><animate attributeName="d" values="M160 64v8;M160 104v8" dur="1.2s" begin="0.0s" repeatCount="indefinite"/></path><path d="M168 66v10"><animate attributeName="d" values="M168 64v8;M168 104v8" dur="1.2s" begin="0.2s" repeatCount="indefinite"/></path><path d="M176 66v10"><animate attributeName="d" values="M176 64v8;M176 104v8" dur="1.2s" begin="0.5s" repeatCount="indefinite"/></path><path d="M184 66v10"><animate attributeName="d" values="M184 64v8;M184 104v8" dur="1.2s" begin="0.8s" repeatCount="indefinite"/></path></g><ellipse cx="172" cy="120" rx="22" ry="6" fill="#BFEAFF"/>`,
 z_schatkamer:`<ellipse cx="40" cy="125" rx="40" ry="3.5" fill="rgba(0,0,0,.12)"/><path d="M2 124Q14 96 40 88Q66 96 78 124z" fill="#E0A300"/><path d="M8 124Q20 100 40 94Q60 100 72 124z" fill="#FFC531"/><g fill="#FFE08A" stroke="#B8860B" stroke-width="1"><circle cx="16" cy="118" r="4.6"/><circle cx="30" cy="112" r="4.6"/><circle cx="46" cy="116" r="4.6"/><circle cx="60" cy="110" r="4.6"/><circle cx="70" cy="120" r="4.6"/><circle cx="24" cy="104" r="4.6"/><circle cx="52" cy="102" r="4.6"/></g><path d="M30 94l5-12 5 7 5-9 5 9 5-7 4 12z" fill="#FF8A1F" stroke="#B8860B" stroke-width="1.2"/><g fill="#fff"><path d="M18 98l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="0.0s" repeatCount="indefinite"/></path><path d="M58 92l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="0.6s" repeatCount="indefinite"/></path><path d="M68 108l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="1.2s" repeatCount="indefinite"/></path><path d="M34 106l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="0.9s" repeatCount="indefinite"/></path></g>`,
 z_sardien:`<ellipse cx="40" cy="125" rx="36" ry="3.5" fill="rgba(0,0,0,.12)"/><rect x="6" y="104" width="68" height="20" rx="5" fill="#B8C4CC" stroke="#8A98A2" stroke-width="1.6"/><rect x="10" y="100" width="60" height="10" rx="4" fill="#FF8AB8"/><rect x="10" y="94" width="22" height="10" rx="5" fill="#fff" stroke="#E6EEF5" stroke-width="1"/><path d="M6 110l-6-8 10 4z" fill="#9AA8AE"/><rect x="40" y="108" width="28" height="14" rx="3" fill="#FFE08A" opacity=".5"/><path d="M12 116h56" stroke="#8A98A2" stroke-width="1.2" opacity=".6"/>`,
 z_padstoel:`<ellipse cx="40" cy="125" rx="30" ry="3.5" fill="rgba(0,0,0,.12)"/><path d="M30 124q-2-18 2-28h16q4 10 2 28z" fill="#F6E7CF"/><path d="M10 100Q10 70 40 70Q70 70 70 100Q40 108 10 100z" fill="#E53935"/><g fill="#fff"><circle cx="26" cy="86" r="4.4"/><circle cx="44" cy="80" r="5"/><circle cx="58" cy="92" r="3.8"/><circle cx="38" cy="95" r="3"/></g>`,
 r_duikplank:`<ellipse cx="172" cy="125" rx="22" ry="3.5" fill="rgba(0,0,0,.12)"/><rect x="152" y="96" width="10" height="28" rx="3" fill="#B9904E"/><g><animateTransform attributeName="transform" type="rotate" values="0 156 96;-3 156 96;0 156 96" dur="2.4s" repeatCount="indefinite"/><rect x="148" y="90" width="46" height="8" rx="3" fill="#D9B46C" stroke="#A67C3A" stroke-width="1.4"/><path d="M158 90v8M168 90v8M178 90v8M188 90v8" stroke="#A67C3A" stroke-width="1.2"/></g><path d="M162 110h-10M162 118h-10" stroke="#A67C3A" stroke-width="2"/>`,
 l_gloei:`<path d="M70 4Q100 30 126 14T182 20" stroke="#6B4320" stroke-width="2" fill="none"/><g><path d="M84 15 v10" stroke="#6B4320" stroke-width="1"/><circle cx="84" cy="29" r="9" fill="#B7FF6A" opacity=".25"><animate attributeName="opacity" values=".12;.4;.12" dur="2.2s" begin="0.0s" repeatCount="indefinite"/></circle><ellipse cx="84" cy="29" rx="3" ry="4.4" fill="#C8FF7A"><animate attributeName="opacity" values=".5;1;.5" dur="2.2s" begin="0.0s" repeatCount="indefinite"/></ellipse></g><g><path d="M100 24 v10" stroke="#6B4320" stroke-width="1"/><circle cx="100" cy="38" r="9" fill="#B7FF6A" opacity=".25"><animate attributeName="opacity" values=".12;.4;.12" dur="2.2s" begin="0.5s" repeatCount="indefinite"/></circle><ellipse cx="100" cy="38" rx="3" ry="4.4" fill="#C8FF7A"><animate attributeName="opacity" values=".5;1;.5" dur="2.2s" begin="0.5s" repeatCount="indefinite"/></ellipse></g><g><path d="M116 22 v10" stroke="#6B4320" stroke-width="1"/><circle cx="116" cy="36" r="9" fill="#B7FF6A" opacity=".25"><animate attributeName="opacity" values=".12;.4;.12" dur="2.2s" begin="1.1s" repeatCount="indefinite"/></circle><ellipse cx="116" cy="36" rx="3" ry="4.4" fill="#C8FF7A"><animate attributeName="opacity" values=".5;1;.5" dur="2.2s" begin="1.1s" repeatCount="indefinite"/></ellipse></g><g><path d="M132 16 v10" stroke="#6B4320" stroke-width="1"/><circle cx="132" cy="30" r="9" fill="#B7FF6A" opacity=".25"><animate attributeName="opacity" values=".12;.4;.12" dur="2.2s" begin="0.3s" repeatCount="indefinite"/></circle><ellipse cx="132" cy="30" rx="3" ry="4.4" fill="#C8FF7A"><animate attributeName="opacity" values=".5;1;.5" dur="2.2s" begin="0.3s" repeatCount="indefinite"/></ellipse></g><g><path d="M150 18 v10" stroke="#6B4320" stroke-width="1"/><circle cx="150" cy="32" r="9" fill="#B7FF6A" opacity=".25"><animate attributeName="opacity" values=".12;.4;.12" dur="2.2s" begin="1.6s" repeatCount="indefinite"/></circle><ellipse cx="150" cy="32" rx="3" ry="4.4" fill="#C8FF7A"><animate attributeName="opacity" values=".5;1;.5" dur="2.2s" begin="1.6s" repeatCount="indefinite"/></ellipse></g><g><path d="M168 19 v10" stroke="#6B4320" stroke-width="1"/><circle cx="168" cy="33" r="9" fill="#B7FF6A" opacity=".25"><animate attributeName="opacity" values=".12;.4;.12" dur="2.2s" begin="0.9s" repeatCount="indefinite"/></circle><ellipse cx="168" cy="33" rx="3" ry="4.4" fill="#C8FF7A"><animate attributeName="opacity" values=".5;1;.5" dur="2.2s" begin="0.9s" repeatCount="indefinite"/></ellipse></g>`,
 r_grammofoon:`<ellipse cx="172" cy="125" rx="16" ry="3.5" fill="rgba(0,0,0,.12)"/><path d="M169 124V84" stroke="#4FA56B" stroke-width="5" stroke-linecap="round"/><path d="M164 112q-8-4-10 4M174 104q8-4 10 4" stroke="#4FA56B" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M158 84Q154 56 176 50Q190 70 180 86z" fill="#FF8AB8" stroke="#E0558F" stroke-width="1.6"/><ellipse cx="172" cy="84" rx="12" ry="4" fill="#E0558F"/><g fill="none" stroke="#FFC531" stroke-width="2" stroke-linecap="round"><path d="M186 44 q4 -4 8 0"><animate attributeName="opacity" values="0;1;0" dur="2s" begin="0.0s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;4 -14" dur="2s" begin="0.0s" repeatCount="indefinite"/></path><path d="M186 42 q4 -4 8 0"><animate attributeName="opacity" values="0;1;0" dur="2s" begin="0.6s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;4 -14" dur="2s" begin="0.6s" repeatCount="indefinite"/></path><path d="M186 40 q4 -4 8 0"><animate attributeName="opacity" values="0;1;0" dur="2s" begin="1.2s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;4 -14" dur="2s" begin="1.2s" repeatCount="indefinite"/></path></g><g fill="#FFC531"><path d="M190 40v-8l6-2v8"/><circle cx="189" cy="40" r="2"/><circle cx="195" cy="38" r="2"/></g>`,
 k_koi:`<ellipse cx="100" cy="128" rx="56" ry="10" fill="#1F6E8C"/><ellipse cx="100" cy="127" rx="50" ry="8" fill="#4FB7DC"/><ellipse cx="100" cy="127" rx="44" ry="6" fill="#7FD3EE" opacity=".6"/><g><animateTransform attributeName="transform" type="translate" values="-18 0;18 0;-18 0" dur="7s" repeatCount="indefinite"/><ellipse cx="96" cy="127" rx="9" ry="3.4" fill="#FF8A1F"/><path d="M87 127l-6-3v6z" fill="#FF8A1F"/><circle cx="102" cy="126" r="1" fill="#0E2A33"/><ellipse cx="94" cy="126" rx="3" ry="1.6" fill="#fff"/></g><g><animateTransform attributeName="transform" type="translate" values="16 0;-16 0;16 0" dur="9s" repeatCount="indefinite"/><ellipse cx="104" cy="129" rx="8" ry="3" fill="#fff"/><path d="M112 129l6-3v6z" fill="#fff"/><ellipse cx="102" cy="128" rx="3" ry="1.6" fill="#E53935"/></g>`,
 k_rond:`<ellipse cx="100" cy="128" rx="50" ry="9" fill="#FF8A5B"/><ellipse cx="100" cy="128" rx="40" ry="6.4" fill="#FFB48F"/>`,
 k_ster:`<ellipse cx="100" cy="128" rx="50" ry="9" fill="#5B8DEF"/><ellipse cx="100" cy="128" rx="42" ry="6.8" fill="#7BA5F5"/>${rmStar(100,128,1.6,'#FFD84D')}`,
 k_regen:`<ellipse cx="100" cy="128" rx="52" ry="9.5" fill="#E53935"/><ellipse cx="100" cy="128" rx="45" ry="8" fill="#FF9A1F"/><ellipse cx="100" cy="128" rx="38" ry="6.5" fill="#FFD43B"/><ellipse cx="100" cy="128" rx="31" ry="5" fill="#2FC468"/><ellipse cx="100" cy="128" rx="24" ry="3.6" fill="#2B7DE9"/>`
};
/* levend raam: seizoen en tijdstip uit de klok van het apparaat */
let rwN=0;
function liveWin(live){const d=new Date(),m=d.getMonth()+1,h=d.getHours(),night=h>=19||h<7,sz=(m===12||m<=2)?'w':m<=5?'l':m<=8?'z':'h',id='rwc'+(++rwN);
 const an=(cls,delay,dur)=>live?` class="${cls}" style="animation-delay:${delay}s;animation-duration:${dur}s"`:'';
 let sky=night?'#14234A':sz==='w'?'#CFE4F5':sz==='z'?'#9ED8FF':sz==='h'?'#C9D6DE':'#BFE6FF',b='';
 if(night){b+='<circle cx="181" cy="25" r="5" fill="#FFF4C2"/><circle cx="183.6" cy="23.6" r="4.4" fill="#14234A"/>';[[163,21,0],[169,31,.7],[176,37,1.4],[186,35,.3],[162,38,1.1]].forEach(([x,y,dl])=>{b+=`<circle cx="${x}" cy="${y}" r="1"${an('rwtw',dl,2.6)} fill="#FFF4C2"/>`})}
 else{if(sz==='z'||sz==='l')b+=`<circle cx="181" cy="24" r="${sz==='z'?5.5:4}" fill="#FFD84D"/>`;
  if(sz!=='z'||true)b+=`<ellipse cx="166" cy="33" rx="7" ry="3" fill="${sz==='h'?'#AEBBC4':'#fff'}"/><ellipse cx="171" cy="31" rx="5" ry="3" fill="${sz==='h'?'#AEBBC4':'#fff'}"/>`;
  if(sz==='l')b+='<circle cx="163" cy="40" r="1.6" fill="#FF8AB8"/><circle cx="170" cy="39" r="1.6" fill="#FFB3CF"/><circle cx="184" cy="40" r="1.6" fill="#FF8AB8"/><rect x="158" y="40" width="30" height="2" fill="#7FD17F"/>'}
 if(sz==='w'){[[161,0,3.2],[167,1.1,3.8],[173,.5,3.4],[179,1.8,4],[185,.9,3.6],[164,2.2,4.2]].forEach(([x,dl,du])=>{b+=`<circle cx="${x}" cy="16" r="1.15"${an('rwfall',dl,du)} fill="#fff"/>`})}
 if(sz==='h'&&!night){[[162,0,4],[170,1.4,4.6],[178,.6,4.2],[185,2.1,5]].forEach(([x,dl,du])=>{b+=`<ellipse cx="${x}" cy="16" rx="1.9" ry="1.1" transform="rotate(30 ${x} 16)"${an('rwfall',dl,du)} fill="${x%2?'#E8782A':'#D9A21B'}"/>`})}
 const sill=sz==='w'?'<path d="M152 46q4-4.5 9-2.4t9-1.2 9 1.2 9-.4 6 2.8z" fill="#fff"/>':'';
 return `<g class="rwin" style="cursor:pointer"><rect x="154" y="12" width="38" height="34" rx="3" fill="#fff"/><clipPath id="${id}"><rect x="158" y="16" width="30" height="26"/></clipPath><g clip-path="url(#${id})"><rect x="158" y="16" width="30" height="26" fill="${sky}"/>${b}<g class="rwfly" opacity="0" transform="translate(186 20) scale(.3)" pointer-events="none">${fly().replace(/<svg[^>]*>|<\/svg>/g,'')}</g></g><path d="M173 16v26M158 29h30" stroke="#fff" stroke-width="2.4"/>${sill}</g>`}
/* zones: Jouw eiland groeit mee met de vliegjes die je vangt */
const ZONES=[['hoek','Jouw eiland',0],['terras','Steiger aan het water',100],['kelder','Onder water',300]];
const zoneOpen=(p,z)=>starsOf(p)>=z[2];
const zoneOf=p=>{const z=ZONES.find(x=>x[0]===p.zone);return z&&zoneOpen(p,z)?z[0]:'hoek'};
function zoneSVG(zn,live){const id='zg'+(++rwN),st=(d,t)=>live?` style="animation-delay:${d}s;animation-duration:${t}s"`:'';
 if(zn==='hoek'||zn==='terras'){const d=new Date(),h=d.getHours(),m=d.getMonth()+1,night=h>=19||h<7,wint=m===12||m<=2,top=night?'#14234A':'#9ED8FF',bot=night?'#2B3F7A':'#EAF8FF',wat=night?'#1B5C78':'#4FB6D6',wat2=night?'#14485F':'#3FA5C8',rip=night?'#2C7C9A':'#8ED6EE';
  const sky=night?'<circle cx="176" cy="24" r="8" fill="#FFF4C2"/><circle cx="180" cy="21.5" r="7" fill="#14234A"/>'+[[120,16],[140,30],[60,22],[28,34],[96,38]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="1.1" fill="#FFF4C2"${live?` class="rwtw"`:''}${st(i*.5,2.6)}/>`).join(''):'<circle cx="176" cy="24" r="9" fill="#FFD84D"/><ellipse cx="124" cy="22" rx="16" ry="5" fill="#fff"/><ellipse cx="136" cy="19" rx="10" ry="5" fill="#fff"/><ellipse cx="42" cy="30" rx="12" ry="4" fill="#fff" opacity=".9"/>';
  const snow=wint?[[20,0,3.2],[52,1.1,3.8],[88,.5,3.4],[128,1.8,4],[160,.9,3.6],[190,2.2,4.2]].map(([x,dl,du])=>`<circle cx="${x}" cy="10" r="1.3"${live?` class="rwfall"`:''}${st(dl,du)} fill="#fff"/>`).join(''):'';
  const pad=(x,y,rx)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx*.32}" fill="#2FA25E"/><path d="M${x} ${y}l${rx*.7} ${-rx*.2}" stroke="${wat}" stroke-width="1.6"/>`;
  const skyOnly=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect width="200" height="96" fill="url(#${id})"/>${sky}${snow}`;
  const after=`<path d="M0 62q8-6 14-2t12-3 12 4 12-3 12 2 12-4 14 3 12-2 14 2 12-3 12 3 12-2 14 2 12-1V70H0z" fill="${night?'#1F6B4A':'#6FC98A'}"/><rect y="64" width="200" height="32" fill="${wat}"/><path d="M0 74q10-4 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0M0 86q10-4 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="${rip}" stroke-width="1.6"/>${pad(30,80,10)}${pad(170,86,9)}${pad(124,72,7)}<path d="M10 70v-15M15 70v-19M20 70v-13M186 70v-16M191 70v-12" stroke="${night?'#3C6B35':'#6B8E3A'}" stroke-width="2" stroke-linecap="round"/><ellipse cx="15" cy="51" rx="1.8" ry="3.6" fill="#7A4B22"/><ellipse cx="186" cy="54" rx="1.8" ry="3.6" fill="#7A4B22"/>${live?`<g pointer-events="none"><g><animateTransform attributeName="transform" type="translate" values="-14 46;60 38;110 50;170 40;214 48" dur="16s" repeatCount="indefinite"/><ellipse cx="0" cy="0" rx="4.6" ry="1.1" fill="${night?'#7EC8FF':'#2B7DE9'}"/><ellipse cx="-1" cy="-1.6" rx="3" ry="1.2" fill="#fff" opacity=".7"><animate attributeName="ry" values="1.2;.3;1.2" dur=".18s" repeatCount="indefinite"/></ellipse></g><g><animateTransform attributeName="transform" type="translate" values="84 90;92 70;100 90" dur="7s" begin="2s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".3 .6 .4 1;.6 0 .7 .4"/><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;.05;.1;.9;.95;1" dur="7s" begin="2s" repeatCount="indefinite"/><ellipse rx="4" ry="2" fill="#FFB347"/><path d="M-4 0l-3-2.4v4.8z" fill="#FFB347"/></g></g>`:''}`;
  const win=`<g class="rwin" style="cursor:pointer"><circle cx="176" cy="24" r="20" fill="#fff" opacity="0"/><g class="rwfly" opacity="0" transform="translate(186 20) scale(.3)" pointer-events="none">${fly().replace(/<svg[^>]*>|<\/svg>/g,'')}</g></g>`;
  const water=`<rect y="96" width="200" height="44" fill="${wat2}"/><path d="M0 102q12-4 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0M0 138q12-4 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0" fill="none" stroke="${rip}" stroke-width="1.4"/>${pad(14,132,10)}${pad(188,104,8)}`;
  if(zn==='terras'){
   const post=x=>`<rect x="${x}" y="132" width="9" height="8" rx="1.5" fill="#4A2F16"/>`;
   return {isle:1,sky:skyOnly,after,water:water.replace(pad(14,132,10),'').replace(pad(188,104,8),pad(184,100,7)),
    raftPath:`<rect x="4" y="110" width="192" height="30" rx="4" fill="#6B4320"/>${post(16)}${post(96)}${post(176)}`,
    raftTop:`<rect x="4" y="104" width="192" height="30" rx="4" fill="#C99B63"/><path d="M4 114H196M4 124H196" stroke="#A97B45" stroke-width="1.4"/><path d="M40 104v10M110 104v10M170 104v10M20 114v10M80 114v10M140 114v10M190 114v10M50 124v10M120 124v10M176 124v10" stroke="#A97B45" stroke-width="1.2"/><circle cx="12" cy="109" r="1.4" fill="#6B4320"/><circle cx="188" cy="129" r="1.4" fill="#6B4320"/>`,
    clip:'<rect x="4" y="104" width="192" height="30" rx="4"/>',win}}
  const rx=92,ry=17,cy=118;
  return {isle:1,sky:skyOnly,after,water,raftPath:`<ellipse cx="100" cy="${cy+4}" rx="${rx}" ry="${ry}" fill="#8A5A2B"/>`,
   raftTop:`<ellipse cx="100" cy="${cy}" rx="${rx}" ry="${ry}" fill="#C99B63"/><path d="M34 109q66 9 132 0M24 118q76 10 152 0M34 127q66 8 132 0" fill="none" stroke="#A97B45" stroke-width="1.4"/><path d="M62 103v28M100 102v31M138 103v28" stroke="#A97B45" stroke-width="1.2"/>`,
   clip:`<ellipse cx="100" cy="${cy}" rx="${rx}" ry="${ry}"/>`,win}}
 if(zn==='kelder'){const fish=(y,c,cl)=>`<g class="${cl}"${st(0,cl==='zfish'?15:22)}><g transform="translate(0 ${y})${cl==='zfish2'?' scale(-1 1)':''}"><ellipse cx="0" cy="0" rx="7" ry="4" fill="${c}"/><path d="M-6 0l-6-4v8z" fill="${c}"/><circle cx="3" cy="-1" r=".9" fill="#0E2A33"/></g></g>`;
  const sky=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A97B0"/><stop offset="1" stop-color="#0B3F4F"/></linearGradient></defs><rect width="200" height="96" fill="url(#${id})"/><path d="M-6 100A106 104 0 0 1 206 100" fill="none" stroke="#fff" stroke-width="3" opacity=".3"/><path d="M100 -4V96M48 8Q20 40 14 96M152 8Q180 40 186 96" fill="none" stroke="#fff" stroke-width="1.6" opacity=".22"/><polygon points="30,0 52,0 84,96 40,96" fill="#fff" opacity=".07"/><polygon points="92,0 108,0 150,96 112,96" fill="#fff" opacity=".06"/>${fish(38,'#FF8A4C','zfish')}${fish(62,'#FFD84D','zfish2')}${[[60,80,0],[96,86,1.6],[140,82,3]].map(([x,y,d])=>`<circle cx="${x}" cy="${y}" r="2" fill="none" stroke="#fff" stroke-width="1"${live?` class="zbub"`:''}${st(d,5)}/>`).join('')}`;
  const after='<path d="M12 98q-7-14 0-26t0-22M20 98q5-10 0-20M184 98q6-14 0-26t0-20M192 98q-5-10 0-18" fill="none" stroke="#2FA25E" stroke-width="3" stroke-linecap="round"/><path d="M118 98q-6-12 0-22" fill="none" stroke="#2FA25E" stroke-width="2.4" stroke-linecap="round"/>';
  return {isle:1,sky,after,water:'<rect y="96" width="200" height="44" fill="#0F5468"/>',
   raftPath:'<ellipse cx="100" cy="122" rx="94" ry="17" fill="#B89F66"/>',
   raftTop:'<ellipse cx="100" cy="118" rx="94" ry="17" fill="#D8C28A"/><path d="M30 112q35-5 70 0t70 0M26 124q37-5 74 0t74 0" stroke="#C4AC72" fill="none" stroke-width="1.6"/><circle cx="40" cy="126" r="2.2" fill="#C4AC72"/><circle cx="160" cy="110" r="2" fill="#C4AC72"/><circle cx="104" cy="130" r="2.6" fill="#C4AC72"/><path d="M168 126l3-4 3 4z M30 112l2-3 2 3z" fill="#E9A8A0"/>',
   clip:'<ellipse cx="100" cy="118" rx="94" ry="17"/>',
   win:`<g class="rwin" style="cursor:pointer"><circle cx="176" cy="24" r="20" fill="#fff" opacity="0"/><g class="rwfly" opacity="0" transform="translate(186 20) scale(.3)" pointer-events="none">${fly().replace(/<svg[^>]*>|<\/svg>/g,'')}</g></g>`}}
 return null}
function roomSVG(room,o={}){room=room||{};if(room.behang){room={...room};delete room.behang}const nightNow=(()=>{const h=new Date().getHours();return h>=18||h<7})();const LIGHTS=new Set(['l_lantaarn','l_kwal','l_kroon','l_slinger','r_vuur','l_sterrenhemel']);const g=s=>{const k=room[s];if(!k)return'';if(k==='l_vuurvlieg'&&!nightNow&&!o.still)return'';const a=RM[k]||'';return a?`<g class="ri ri-${s}${LIGHTS.has(k)&&!nightNow?' rday':''}" data-k="${k}">${a}</g>`:''};
 const ZS=o.p?zoneSVG(zoneOf(o.p),!o.still):null;
 const fg=o.p&&!o.nofrog?frog(o.p.c,60,'blij',o.p.outfit||'').replace('<svg class="fk"','<svg class="fk" x="70" y="74"'):'';
 if(ZS&&ZS.isle){
  /* eiland: alles staat op een vlot in de vijver, op schaal met de kikker */
  const sky=ZS.sky,hor=ZS.after;
  const cid='rfc'+(++rwN),fl=room.vloer&&RM[room.vloer];
  const top=fl?`<clipPath id="${cid}">${ZS.clip}</clipPath><g clip-path="url(#${cid})">${fl}</g><g fill="none" stroke="#8A5A2B" stroke-width="2.4">${ZS.clip}</g>`:ZS.raftTop;
  const sc=(k,ax,dx,sv)=>room[k]?`<g transform="translate(${ax+dx} 126) scale(${sv}) translate(${-ax} -126)">${g(k)}</g>`:'';
  const pole=room.muur?'<rect x="45" y="46" width="4.4" height="68" rx="2" fill="#8A5A2B"/><rect x="43" y="108" width="8.4" height="5" rx="2" fill="#6B4320"/>':'';
  const arm=room.plafond?'<path d="M188 114V2H128" stroke="#8A5A2B" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="184" y="108" width="8" height="5" rx="2" fill="#6B4320"/>':'';
  return `<svg class="rm" viewBox="0 0 200 140" role="img" aria-label="Het eiland van je kikker">${sky}${hor}${ZS.water}${ZS.raftPath}${top}${room.raam===0?'':ZS.win}${pole}${g('muur')}${arm}${g('plafond')}${g('kleed')}${sc('links',40,8,.82)}${sc('rechts',172,-8,.82)}${fg}</svg>`}
 const wall=room.behang&&RM[room.behang]||(ZS&&ZS.wall)||'<rect width="200" height="96" fill="#FFF1D6"/>';
 const floor=room.vloer&&RM[room.vloer]||(ZS&&ZS.floor)||'<rect y="96" width="200" height="44" fill="#E8C48A"/><path d="M0 108H200M0 122H200M40 96v12M120 96v12M80 108v14M160 108v14" stroke="#D6AE70" stroke-width="1.4"/>';
 return `<svg class="rm" viewBox="0 0 200 140" role="img" aria-label="Het huis van je kikker">${wall}${floor}${ZS?'<rect y="92" width="200" height="5" fill="#fff" opacity=".85"/>':'<rect y="92" width="200" height="5" fill="#fff" opacity=".85"/>'}${room.raam===0?'':ZS?ZS.win:liveWin(!!o.p)}${g('muur')}${g('plafond')}${g('kleed')}${g('links')}${g('rechts')}${fg}</svg>`}
function dagDeals(p){const dk=todayKey();const h=str=>{let x=0;for(let i=0;i<str.length;i++)x=(x*31+str.charCodeAt(i))>>>0;return x};
  const el=ITEMS.filter(it=>{const [k,,,price,how,th]=it;if(how||price<5||price>=400||th==='zeldzaam'||ownsItem(p,it))return false;const t=THEMAS.find(x=>x[0]===th);return !t||!t[3]||thOpen(t)});
  const pick=l=>l.map(it=>[h(it[0]+dk),it[0]]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  const t1=pick(el.filter(i=>i[3]<=30)),t2=pick(el.filter(i=>i[3]>30&&i[3]<=100)),t3=pick(el.filter(i=>i[3]>100));
  const out=[t1[0],t2[0],t3[0]].filter(Boolean);for(const k of pick(el)){if(out.length>=3)break;if(!out.includes(k))out.push(k)}return out}
function priceOf(p,it){return it[3]}
function walletInit(p){if(p.walletV===2)return;if(p.walletV===1&&!p.inv){p.inv=(p.owned||[]).filter(k=>ITEMS.some(i=>i[0]===k)||String(k).startsWith('kleur'))}const st=starsOf(p);const old=[...(p.unlocked||[])];
  // wie al spullen had volgens het oude systeem, houdt die gratis
  const OLDPRICE={pet:10,bril:25,strik:40,koptel:60,cape:90,kroon:150,feest:35,konijn:75,koks:120,cowboy:140,heks:180,tiara:220,viking:260,leesbril:15,hartjes:70,sterbril:95,ooglap:110,stropdas:50,ketting:130,rugzak:45,ballon:55,vleugels:300,pixelbril:65,gamerset:85,blokhoed:100,voetbal:40};
  Object.entries(OLDPRICE).forEach(([k,c])=>{if(st>=c)old.push(k)});if(st>=50)old.push('oranjeshirt');
  p.inv=[...new Set([...(p.inv||[]),...old])];p.spent=p.spent||0;p.walletV=2;save()}
/* niveaus: Gewoon, Mooi, Zeldzaam, Legendarisch */
const TIERS=[['Gewoon','#8FA3AB'],['Mooi','#2B7DE9'],['Zeldzaam','#8E5CE6'],['Legendarisch','#E0A300']];
const TOV={r_vuurtoren:2,diamantkroon:3,sterrenregen:3,gloed:3,regenboog:3,draak:3,halo:2,raket:2,r_piano:3,l_disco:2,m_regenboog:2,z_bed:2,vleugels:2,zwem:1,vlinder:1,taart:1,oranjeshirt:1,muts:1,sjaal:1,schild:1,gamepad:1,bliksem:2,lauwer:2,ster:2,hoed:2,medaille:2,trofee:3,gstrik:2,confetti:2,beker:2,gcontroller:2,kompas:2,monocle:2};
const ZAFF={hoek:['z_padstoel','l_gloei','r_grammofoon','z_sardien','r_lelie','r_riet','r_eend','r_parasol','r_vuur','r_tent','z_hangmat','l_lantaarn','l_vuurvlieg','m_bord','k_picknick','vl_wolk','r_vuurtoren','r_fontein','l_slinger'],terras:['r_duikplank','k_koi','r_boot','r_vuurtoren','z_strandstoel','vl_planken','r_anker','r_draakboot','r_fontein','r_tent','z_hangmat','l_lantaarn','r_brug'],kelder:['k_koi','z_sardien','r_koraal','r_zeester','r_schatkist','r_anker','l_kwal','r_aqua','z_bed','l_kroon','k_lelie','l_sterrenhemel','r_draakboot']};
function pasList(p){const want=ZAFF[p.zone||'hoek']||[];return ITEMS.filter(i=>want.includes(i[0])&&!ownsItem(p,i)&&['buy','save'].includes(itemState(p,i).state)).sort((a,b)=>a[3]-b[3]).slice(0,6)}
const ORIGP={};
const tierOf=it=>{const o=TOV[it[0]];if(o!=null)return o;const pr=ORIGP[it[0]]||it[3];return pr>=400?3:pr>=150?2:pr>=30?1:0};

/* Aanbod van vandaag: elke dag één ding 30% goedkoper. Rustig, zonder klok of 'bijna op'. */
const DEALK=(()=>{try{const pool=ITEMS.filter(i=>i[3]>=40&&!i[4]&&['kamer','basis','avontuur','sport','chic','gamer','feest'].includes(i[5]));if(!pool.length)return null;const d=Math.floor(Date.now()/864e5);const it=pool[(d*7+3)%pool.length];ORIGP[it[0]]=it[3];it[3]=Math.max(1,Math.round(it[3]*.7));return it[0]}catch(e){return null}})();
const NEWKEYS=new Set(['eikel','lcape','libelbril','rietkroon','z_sardien','z_padstoel','r_duikplank','l_gloei','r_grammofoon','k_koi','vuurkroon','ninjaband','robotpak','draakogen','rcape','galaxy','l_ufo','r_kasteel','r_vulkaan','l_wolk','r_waterval','z_schatkamer','r_draakboot','r_fontein','l_sterrenhemel','z_troon','r_brug','laserogen','jetpack','neonbril','r_arcade']);
const NEWVER='2026-12-05b',NEWTILL=Date.parse('2026-12-20');
const isNew=it=>Date.now()<NEWTILL&&NEWKEYS.has(it[0]);
const PRAAT_HI=['Welkom bij De Vijver!','Leuk dat je er weer bent!','Kijk gerust rond!','Zie je iets moois?'];
const PRAAT_PAS=['Oooh, dat staat je goed!','Kijk eens wat een mooie kikker!','Past super bij jou!','Wat zie je er leuk uit!'];
const dagenOf=p=>new Set((p.rounds||[]).map(r=>dayOf(r.t))).size;
const goedOf=p=>(p.log||[]).filter(x=>x.ok).length;
const spellenOf=p=>Object.values(p.games||{}).filter(v=>v>0).length;
function earnProg(p,how){const [t,v]=how.split(':');const N=+v;
  if(t==='goed')return{have:Math.min(N,goedOf(p)),need:N,t:`Beantwoord ${N} vragen goed`};
  if(t==='dagen')return{have:Math.min(N,dagenOf(p)),need:N,t:`Oefen op ${N} dagen`};
  if(t==='spellen')return{have:Math.min(N,spellenOf(p)),need:N,t:`Speel ${N} verschillende spellen`};
  if(t==='set'){const th=THEMAS.find(x=>x[0]===v),s=themeStats(p,th);return{have:s.have,need:s.n,t:`Verzamel alles van ${th[1]}`}}
  return{have:0,need:1,t:''}}
const EARNRE=/^(goed|dagen|spellen|set):/;
function ownsItem(p,it){const [k,,,,how]=it;if((p.inv||[]).includes(k)||(p.unlocked||[]).includes(k))return true;if(how&&how.startsWith('leden:'))return(p.memberMonths||0)>=+how.split(':')[1];if(how&&EARNRE.test(how)){const e=earnProg(p,how);return e.have>=e.need}return false}
function earnNew(p){const out=[];ITEMS.forEach(it=>{const how=it[4];if(!how||!EARNRE.test(how)||(p.unlocked||[]).includes(it[0]))return;if(ownsItem(p,it)){p.unlocked=[...(p.unlocked||[]),it[0]];out.push(it)}});if(out.length)save();return out}
function themeStats(p,th){const its=ITEMS.filter(i=>i[5]===th[0]);return{n:its.length,have:its.filter(i=>ownsItem(p,i)).length}}
let shopTab='nu',shopSort='std',shopCat='alle';let kastView='album',kastTheme=null,kastSlot='hoofd',kastSel=null,kastMsg='';
const isOn=(p,it)=>it[5]==='kamer'?((p.room||{})[it[2]]===it[0]):(outfitArr(p).includes(it[0])||(it[0]==='oranjeshirt'&&outfitArr(p).some(x=>x.startsWith('shirt_'))));
const outfitWith=(p,k)=>slotOf(k)==='shirt'?(p.outfit||''):[...outfitArr(p).filter(x=>slotOf(x)!==slotOf(k)),k].join('+');
const thumbOf=(p,it,sz,sil)=>it[5]==='kamer'?`<span class="kroomth kz-${it[2]}">${roomSVG({[it[2]]:it[0]},{p,still:1,nofrog:1})}</span>`:frog(sil?'#9AA8AE':p.c,sz,'blij',it[0]==='oranjeshirt'?'shirt_FF7A00_FFFFFF':(sil?it[0]:outfitWith(p,it[0])));
function itemState(p,it){const [k,n,slot,price,how]=it;const th=thOf(k),mine=ownsItem(p,it),on=isOn(p,it),bal=balanceOf(p),fur=it[5]==='kamer';let state,lbl,prog=null;
  if(mine){state='mine';lbl=k==='oranjeshirt'?'Van jou · maak hem bij Shirt':fur?(on?'Staat in Jouw eiland · tik om weg te halen':'Van jou · tik om te plaatsen'):on?'Aan · tik om af te doen':'Van jou · tik om aan te doen'}
  else if(how==='kist'){state='lock';lbl='Zit in een schatkist'}else if(how==='reeks'){state='lock';lbl='Bij een lange reeks'}else if(how==='jarig'){state='bday';lbl='Op je verjaardag'}else if(how&&how.startsWith('leden')){state='lock';lbl=`Na ${how.split(':')[1]} maand${how.split(':')[1]==='1'?'':'en'} lid`}
  else if(how&&EARNRE.test(how)){state='lock';const e=earnProg(p,how);lbl=`${e.t} <b class="num">${e.have}/${e.need}</b>`;prog=e.have/e.need}
  else if(!thOpen(th)){state='season';lbl=`Te ruilen vanaf ${+th[3].slice(3)} ${MAANDEN[+th[3].slice(0,2)-1]}`}
  else{state=bal>=price?'buy':'save';const was=k===DEALK&&ORIGP[k]?`<s class="kwas">${ORIGP[k]}</s> `:'';lbl=bal>=price?`Ruil voor ${was}<b class="num">${price}</b>`:`Nog <b class="num">${price-bal}</b> <span class="kst">${fly()}</span>`;prog=state==='save'?bal/price:null}
  return{state,lbl,prog,mine,on}}
function itemCard(p,it,mini){const [k,n]=it;const S=itemState(p,it);const tr=tierOf(it),TR=TIERS[tr];const nw=isNew(it)&&!S.mine;const sil=S.state==='season'||(mini&&!S.mine);
  return `<button class="kitem tr${tr} st-${S.state}${S.on?' on':''}${mini?' mini':''}${tr===3&&!S.mine?' rare':''}" style="--tr:${TR[1]}" data-o="${k}" data-state="${S.state}" aria-pressed="${S.on}">${!S.mine&&!mini&&k===DEALK?'<em class="knew">Vandaag -30%</em>':nw&&!mini?'<em class="knew">Nieuw</em>':''}${sil?`<span class="sil">${thumbOf(p,it,mini?52:74,true)}</span>`:thumbOf(p,it,mini?52:74)}<b${n.length>11?' class="long"':''}>${esc(shy(n))}</b>${mini?'':`<small>${S.lbl}</small>`}${tr>=2&&!mini&&!S.mine?`<em class="ktier">${TR[0]}</em>`:''}${S.state==='buy'&&!mini?'<i class="kbuy">Bekijk</i>':''}${S.prog!=null&&!mini?`<i class="kbar"><i style="width:${Math.round(Math.min(1,S.prog)*100)}%"></i></i>`:''}</button>`}
function kdetHTML(p){if(!kastSel)return'';const it=ITEMS.find(i=>i[0]===kastSel);if(!it)return'';const S=itemState(p,it);if(S.mine||S.state==='bday'){kastSel=null;return''}
  const tr=tierOf(it),TR=TIERS[tr],fur=it[5]==='kamer',bal=balanceOf(p),price=it[3],need=price-bal;
  /* eilandspullen los op een zacht vlak, kikkerspullen op de kikker */
  const pv=fur?(RM[it[0]]?`<svg class="rm kiso" viewBox="0 0 200 140" role="img" aria-label="${esc(it[1])}"><g class="kisog">${RM[it[0]]}</g></svg>`:thumbOf(p,it,96)):frog(p.c,84,'blij',outfitWith(p,it[0]));
  const wish=p.wish===it[0],canWish=S.state==='buy'||S.state==='save';
  const dB=$('#dailyBtn'),canJump=!!(dB&&!dB.disabled);const near=S.state==='save'&&need>0&&need<=10&&canJump;
  const sm=it[0]===DEALK&&ORIGP[it[0]]&&!S.mine?`Vandaag 30% korting, anders ${ORIGP[it[0]]} vliegjes.`:S.state==='buy'?'Je hebt genoeg vliegjes!':S.state==='save'?(near?`Nog ${need}! Maak een sprong en hij is van jou.`:wish?'Op je wensenlijst. Je ziet hem op je beginscherm.':'Zet hem op je wensenlijst en spaar ervoor.'):S.lbl;
  const pct=Math.max(4,Math.min(100,Math.round(bal/Math.max(1,price)*100)));
  const main=S.state==='buy'?`<button class="big sun kdbuy" data-do="buy">Ruil ${it[0]===DEALK&&ORIGP[it[0]]?`<s class="kwas">${ORIGP[it[0]]}</s> `:''}<b class="num">${price}</b> <span class="kst">${fly()}</span></button>`:S.state==='save'?`<div class="kspaar" role="progressbar" aria-valuemin="0" aria-valuemax="${price}" aria-valuenow="${bal}"><i class="kfill" style="width:${pct}%"></i><span class="ksl"><span class="kst">${fly()}</span><b class="num">${bal}</b> van <b class="num">${price}</b></span><em>nog <b class="num">${need}</b></em></div>`:'';
  const heart=canWish?`<button class="kheart${wish?' on':''}" data-do="wish" aria-pressed="${wish}" aria-label="${wish?'Van mijn wensenlijst halen':'Op mijn wensenlijst zetten'}"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="${wish?'#FF5A8A':'none'}" stroke="#FF5A8A" stroke-width="2" stroke-linejoin="round"/></svg></button>`:'';
  const tier=tr>=2?`<span class="ktier" role="img" aria-label="${TR[0]}">${'★'.repeat(tr+1)} ${TR[0]}</span>`:'';
  return `<div class="kscrim" data-do="x" aria-hidden="true"></div><div class="kdet${tr===3?' kleg':''}" id="kdet" style="--tr:${TR[1]}"><i class="kgrip" aria-hidden="true"></i><div class="kdp${fur?' room':''}">${pv}${tr===3?'<i class="ksp2" style="left:10px;top:12px"></i><i class="ksp2" style="right:12px;top:22px;animation-delay:.7s"></i><i class="ksp2" style="right:22px;bottom:12px;animation-delay:1.3s"></i>':''}</div><div class="kdi"><b>${esc(shy(it[1]))}</b>${tier}<small>${sm}</small></div><div class="kda">${main}${heart}</div>${near?'<button class="kjump" data-do="jump" type="button">Spring en vang vliegjes</button>':''}<button class="kdx" data-do="x" aria-label="Sluiten"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`}
/* eilandspul los in beeld: past de kijkdoos om de tekening */
function kFitIso(){document.querySelectorAll('#kast .kiso').forEach(sv=>{try{const g=sv.querySelector('.kisog'),b=g.getBBox();if(!b.width||!b.height)return;const w=sv.parentNode.clientWidth||112,hh=sv.parentNode.clientHeight||96,pad=10,r=w/hh;let bw=b.width+pad*2,bh=b.height+pad*2;if(bw/bh<r)bw=bh*r;else bh=bw/r;const cx=b.x+b.width/2,cy=b.y+b.height/2;sv.setAttribute('viewBox',`${(cx-bw/2).toFixed(1)} ${(cy-bh/2).toFixed(1)} ${bw.toFixed(1)} ${bh.toFixed(1)}`)}catch(e){}})}
function kStarRain(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const w=document.createElement('div');w.className='kstars';for(let i=0;i<30;i++){const s=document.createElement('i');s.style.cssText=`left:${Math.random()*100}%;--d:${(1.4+Math.random()*1.4).toFixed(2)}s;--dl:${(Math.random()*.5).toFixed(2)}s;--s:${Math.round(10+Math.random()*14)}px`;w.appendChild(s)}document.body.appendChild(w);setTimeout(()=>w.remove(),3400)}
/* animaties pauzeren als de kaart uit beeld is */
let kIO=null;function kObserve(){try{if(!('IntersectionObserver' in window))return;if(kIO)kIO.disconnect();kIO=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('kpause',!e.isIntersecting)),{rootMargin:'60px'});document.querySelectorAll('#kast .kitem.rare,#kast .kitem.tr2').forEach(el=>kIO.observe(el))}catch(e){}}
function kSwipeClose(){const d=document.getElementById('kdet');if(!d)return;let y0=null,dy=0;const st=e=>{if(e.target.closest('button'))return;y0=e.touches[0].clientY;dy=0};const mv=e=>{if(y0==null)return;dy=Math.max(0,e.touches[0].clientY-y0);d.style.transition='none';d.style.transform=`translateY(${dy}px)`};const en=()=>{if(y0==null)return;y0=null;d.style.transition='transform .2s';if(dy>70){d.style.transform='translateY(120%)';setTimeout(()=>{kastSel=null;openKast()},160)}else d.style.transform=''};d.addEventListener('touchstart',st,{passive:true});d.addEventListener('touchmove',mv,{passive:true});d.addEventListener('touchend',en)}
function wishCard(p,it){const bal=balanceOf(p),pr=it[3],can=bal>=pr;return `<button class="kwishc${can?' kan':''}" data-sel="${it[0]}" type="button"><span class="kwf">${thumbOf(p,it,54)}</span><span class="kwt"><b>${can?'Je wens ligt klaar!':'Jouw wens'}</b><small>${esc(it[1])}${can?' · tik om te ruilen':` · nog <span class="num">${pr-bal}</span> ${vl(pr-bal)}`}</small><span class="rsb"><i style="width:${Math.min(100,Math.round(bal/pr*100))}%"></i></span></span></button>`}
function wishBar(p){const it=p.wish&&ITEMS.find(i=>i[0]===p.wish);if(!it||ownsItem(p,it))return'';const th=thOf(it[0]);if(th[3]&&!thOpen(th))return'';const bal=balanceOf(p),pr=it[3],can=bal>=pr;
  return `<button class="wishbar${can?' kan':''}" data-wish="${it[0]}" type="button"><span class="wbf">${thumbOf(p,it,46)}</span><span class="wbt"><b>${can?'Je kunt je wens ruilen!':'Jouw wens'}</b><small>${esc(it[1])}${can?'':` · nog <span class="num">${pr-bal}</span> ${vl(pr-bal)}`}</small><span class="rsb"><i style="width:${Math.min(100,Math.round(bal/pr*100))}%"></i></span></span></button>`}
function shopFx(pr,it){const pv=document.querySelector('#kast .kprev');if(!pv)return;const f=pv.querySelector('.fk');if(f){f.classList.remove('pop');void f.offsetWidth;f.classList.add('pop');if(window.Kikker)try{Kikker.show(f)}catch(e){}}
  const w=document.createElement('span');w.className='kmin num';w.textContent='-'+pr;pv.appendChild(w);setTimeout(()=>w.remove(),1100);
  for(let i=0;i<9;i++){const sp=document.createElement('i');sp.className='kspark';const a=i/9*Math.PI*2;sp.style.setProperty('--dx',Math.round(Math.cos(a)*54)+'px');sp.style.setProperty('--dy',Math.round(Math.sin(a)*40)+'px');sp.style.background=['#FFC531','#FF8A4C','#7EE2A3','#7EC8FF'][i%4];pv.appendChild(sp);setTimeout(()=>sp.remove(),900)}
  try{party(it[3]>=300?90:35)}catch(e){}toast(it[5]==='kamer'?`${it[1]} staat in Jouw eiland!`:`${it[1]} staat al aan je kikker!`)}

const STK=[['👏','Knap!'],['🔥','Vuur!'],['💪','Sterk!'],['🎉','Feest!'],['😎','Cool!'],['❤️','Lief!'],['🐸','Kikker!'],['⭐','Top!']];
const KLASERR={al_gestuurd:'Je hebt vandaag al een sticker naar hem of haar gestuurd.',te_veel:'Genoeg voor vandaag. Morgen weer.',stickers_off:'Stickers staan uit in jouw klas.',not_allowed:'Dat kan niet.'};
const kerr=e=>{const m=(e&&e.message)||'';for(const k in KLASERR)if(m.includes(k))return KLASERR[k];return errText(e)};
function openKlas(){const p=P();if(!sb||!p||!p.key)return;$('#klas').classList.add('on');klasLoad()}
async function klasLoad(sel){const p=P(),box=$('#klasBody');box.innerHTML='<p class="small">Even laden...</p>';
  const {data:d,error}=await sb.rpc('sprong_klas_view',{p_key:p.key});if(error){box.innerHTML=`<p class="small">${esc(errText(error))}</p>`;return}
  if(!d.aan){box.innerHTML=`<div class="kl-empty"><div class="kl-fr">${frog(p.c,96,'blij',p.outfit||'')}</div><b>Zie je klasgenoten hier nog niet?</b><p>Hier zie je de kikkers en huisjes van vrienden en klasgenoten. Jij zelf blijft veilig: ze zien alleen je bijnaam, je kikker en je huisje.</p><p>Je ouder moet dit eerst aanzetten. Vraag het maar: <i>Ouders: kies je kind, dan Koppelen en klas, dan Klasvijver.</i></p><p class="small">Geen chat, geen foto's, geen eigen tekst. Alleen vaste stickers.</p></div>`;return}
  const pct=Math.min(100,Math.round(d.minuten/Math.max(1,d.doel)*100));
  const nieuw=(d.nieuw||[]);
  let h='';
  if(nieuw.length)h+=`<div class="kl-new">${nieuw.map(n=>`<span><em>${(STK[n.kind-1]||STK[7])[0]}</em> ${esc(n.van)}: ${(STK[n.kind-1]||STK[7])[1]}</span>`).join('')}</div>`;
  if(d.klas_on&&d.aantal>0)h+=`<div class="kl-goal"><div><b>Klasdoel van de week</b><small>${esc(d.klas||'')}: samen ${d.doel} minuten oefenen</small></div><i class="kbar bigbar"><i style="width:${pct}%"></i></i><span class="num">${d.minuten} / ${d.doel} min</span></div>`;
  else if(p.className&&!d.klas_on)h+=`<p class="small kl-note">Je leerkracht heeft de klas nog niet aangezet.</p>`;
  const maten=d.maten||[];
  if(sel){const m=maten.find(x=>x.id===sel);if(m){h+=klasDetail(d,m)}}
  else{
    h+=maten.length?`<div class="kl-grid">${maten.map(m=>`<button class="kl-card" data-id="${m.id}">${frog(m.baseC||m.c||'#17964A',70,'blij',m.outfit||'')}<b>${esc(m.naam)}</b>${m.vriend?'<small>vriend</small>':''}</button>`).join('')}</div>`:`<p class="small kl-note">Nog niemand te zien. Zodra klasgenoten of vrienden meedoen, staan ze hier.</p>`;
    h+=`<div class="kl-fr2"><b>Vrienden</b><p class="small">Je vriendcode: <span class="kl-code num">${esc(d.mijn_code||'...')}</span><br>Geef hem aan een vriend of vriendin buiten de app. De ouders van jullie allebei moeten het goedvinden.</p><div class="inrow"><input class="fld" id="klFc" maxlength="6" placeholder="Code van vriend" autocomplete="off" aria-label="Code van vriend"><button class="btn2" id="klFa">Vraag aan</button></div></div>`;
  }
  box.innerHTML=h;
  if(!d.mijn_code)sb.rpc('sprong_friend_code',{p_key:p.key}).then(r=>{if(r.data){const c=box.querySelector('.kl-code');if(c)c.textContent=r.data}});
  if(nieuw.length)sb.rpc('sprong_sticker_seen',{p_key:p.key});
  box.querySelectorAll('.kl-card').forEach(b=>b.onclick=()=>{sTap();klasLoad(b.dataset.id)});
  const fa=$('#klFa');if(fa)fa.onclick=async()=>{const c=$('#klFc').value.trim();if(c.length<6){toast('Een vriendcode heeft 6 tekens.');return}fa.disabled=true;const {data:r,error:e}=await sb.rpc('sprong_friend_add',{p_key:p.key,p_code:c});fa.disabled=false;if(e){toast(kerr(e));return}toast(r==='aangevraagd'?'Gelukt! Nu moeten jullie ouders het goedkeuren.':r==='bestaat'?'Jullie zijn al gekoppeld.':'Die code klopt niet.');$('#klFc').value=''};
  const bk=box.querySelector('.kl-back');if(bk)bk.onclick=()=>klasLoad();
  box.querySelectorAll('.kl-st').forEach(b=>b.onclick=async()=>{b.disabled=true;const {error:e}=await sb.rpc('sprong_sticker_send',{p_key:p.key,p_to:b.dataset.to,p_kind:+b.dataset.k});if(e){toast(kerr(e));b.disabled=false;return}sGood();toast('Sticker verstuurd!');klasLoad()});
  const rm=box.querySelector('.kl-rm');if(rm)rm.onclick=async()=>{if(!confirm('Vriend verwijderen?'))return;await sb.rpc('sprong_friend_remove',{p_key:p.key,p_other:rm.dataset.id});klasLoad()};
}
function klasDetail(d,m){const stOn=d.stickers_on!==false;
  return `<button class="kl-back" type="button">&larr; Terug</button><div class="kl-det"><div class="kroomwrap">${roomSVG(m.room||{},{})}<div class="kl-frog">${frog(m.baseC||m.c||'#17964A',92,'blij',m.outfit||'')}</div></div><h4>${esc(m.naam)}</h4>${stOn?`<p class="small">Stuur een sticker. Een per dag per persoon.</p><div class="kl-stk">${STK.map((x,i)=>`<button class="kl-st" data-to="${m.id}" data-k="${i+1}" aria-label="${x[1]}"><em>${x[0]}</em><small>${x[1]}</small></button>`).join('')}</div>`:''}${m.vriend?`<button class="kl-rm" data-id="${m.id}" type="button">Geen vriend meer</button>`:''}</div>`}
$('#klasX').onclick=()=>{$('#klas').classList.remove('on')};
async function klasParent(p){const el=$('#klasAct');if(!el)return;
  const {data:k}=await sb.from('sprong_kids').select('klas_zichtbaar').eq('id',p.remoteId).maybeSingle();const on=!!(k&&k.klas_zichtbaar);
  const {data:fr}=await sb.rpc('sprong_friends_pending',{p_kid:p.remoteId});
  el.innerHTML=`<b>Klasvijver en vrienden</b><div class="small">Zet je dit aan, dan kan ${esc(p.name)} de kikker en het huisje van klasgenoten en goedgekeurde vrienden zien. Zij zien die van ${esc(p.name)}. Zichtbaar zijn alleen de bijnaam, de kikker met kleding en het huisje. Geen echte naam, geen scores, geen foto's, geen chat. Kinderen sturen alleen vaste stickers (max 10 per dag). Uitzetten kan altijd, dan verdwijnt alles meteen.</div>
  <label class="srow"><span>Zichtbaar voor klas en vrienden</span><input type="checkbox" id="klasOn" ${on?'checked':''}></label>
  <div id="klasFr">${(fr||[]).map(f=>`<div class="kl-pend"><span><b>${esc(f.naam)}</b> (groep ${f.groep||'?'}) wil vrienden worden met ${esc(p.name)}.${f.mijn_ok?' Jij hebt ja gezegd, wachten op de andere ouder.':''}</span>${f.mijn_ok?'':`<button class="btn2 dark" data-f="${f.id}" data-ok="1">Goedkeuren</button>`}<button class="btn2 red" data-f="${f.id}" data-ok="">${f.mijn_ok?'Intrekken':'Weigeren'}</button></div>`).join('')}</div>`;
  const sw=$('#klasOn');if(sw)sw.onchange=async()=>{const {data,error}=await sb.rpc('sprong_kid_klas_set',{p_kid:p.remoteId,p_visible:sw.checked});if(error||!data){toast('Opslaan lukte niet.');sw.checked=!sw.checked;return}toast(sw.checked?'Aan. '+p.name+' doet mee.':'Uit. Alles is weg.');klasParent(p)};
  el.querySelectorAll('#klasFr button').forEach(b=>b.onclick=async()=>{const {error}=await sb.rpc('sprong_friend_decide',{p_kid:p.remoteId,p_friend:+b.dataset.f,p_ok:!!b.dataset.ok});if(error){toast(errText(error));return}klasParent(p)});
}
function popRoom(slot){const w=document.querySelector('#kast .kroomwrap');if(w){w.classList.remove('pop');void w.offsetWidth;w.classList.add('pop');try{SFX.plons()}catch(e){}if(slot){const g=w.querySelector('.ri-'+slot);if(g){g.classList.remove('rdrop');void g.getBoundingClientRect();g.classList.add('rdrop')}}}}
function kopen(p,k){const it=ITEMS.find(i=>i[0]===k);if(!it)return;const pr=it[3];if(balanceOf(p)<pr){toast('Nog even sparen.');return}
  const fur=it[5]==='kamer';p.spent=(p.spent||0)+pr;p.inv=[...(p.inv||[]),k];if(p.wish===k)p.wish='';
  if(fur)p.room={...(p.room||{}),[it[2]]:k};else{const a=outfitArr(p).filter(x=>slotOf(x)!==slotOf(k));a.push(k);p.outfit=a.join('+')}
  save();SFX.munt();kastSel=null;
  const th=THEMAS.find(t=>t[0]===it[5]);const {n,have}=themeStats(p,th);p.thDone=p.thDone||[];const nw=earnNew(p);
  if(have===n&&!p.thDone.includes(th[0])){p.thDone.push(th[0]);p.bonus=(p.bonus||0)+10;save();$('#kast').classList.remove('on');const rw=nw.find(x=>x[4]==='set:'+th[0]);cele(`Thema ${th[1]} compleet!`,`Je hebt alles van dit thema verzameld. Je vangt <b>10 extra vliegjes</b>${rw?` en een uniek spulletje: <b>${esc(rw[1])}</b>!`:'.'}`,rw?rw[0]:(fur?'':k));R.home();return}
  kastView=fur?'kamer':(kastTheme?'album':kastView);kastMsg=pick(['Dankjewel! Hij zit al aan.','Wat een mooie keuze! Hij zit al aan.','Die is helemaal van jou!']);openKast();R.home();shopFx(pr,it);if(fur)popRoom(it[2]);try{party(70)}catch(e){}if(tierOf(it)===3){try{kStarRain();if(navigator.vibrate)navigator.vibrate([40,40,90])}catch(e){}}}

const dayMs=864e5,midnight=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate())};
const mdDate=(s,after)=>{const n=midnight();let d=new Date(n.getFullYear(),+s.slice(0,2)-1,+s.slice(3));if(after?d<n:d<n)d=new Date(n.getFullYear()+1,+s.slice(0,2)-1,+s.slice(3));return d};
const seasLeft=th=>Math.round((mdDate(th[4])-midnight())/dayMs)+1;
const daysTo=th=>Math.round((mdDate(th[3])-midnight())/dayMs);
const eggsDue=p=>Math.max(0,Math.floor(dagenOf(p)/5)-(p.eggsOpen||0));
const eggNext=p=>5-(dagenOf(p)%5);
function openEgg(p){if(!eggsDue(p))return;const pool=ITEMS.filter(it=>!it[4]&&it[3]>=5&&it[3]<=150&&!ownsItem(p,it)&&(()=>{const th=thOf(it[0]);return !th[3]||thOpen(th)})());
  p.eggsOpen=(p.eggsOpen||0)+1;
  if(!pool.length){p.bonus=(p.bonus||0)+15;save();$('#kast').classList.remove('on');cele('Verrassingsei!','Je hebt al heel veel. Daarom vang je <b>15 vliegjes</b>.',null);R.home();return}
  const it=pick(pool);p.inv=[...(p.inv||[]),it[0]];if(p.wish===it[0])p.wish='';save();SFX.munt();$('#kast').classList.remove('on');
  cele('Verrassingsei!',`Er zat iets in voor jou: <b>${esc(it[1])}</b>!`,it[5]==='kamer'?null:it[0]);R.home()}
function eggCard(p){const due=eggsDue(p);const done=dagenOf(p)%5;
  if(due)return `<button class="kegg on" data-egg="1" type="button"><span class="kegi" aria-hidden="true"><svg viewBox="0 0 48 60" width="44" height="54"><path d="M24 3c10 0 19 20 19 33 0 12-8 21-19 21S5 48 5 36C5 23 14 3 24 3z" fill="#FFF3C4" stroke="#E0A300" stroke-width="2.4"/><path d="M8 34l8-6 8 6 8-6 8 6" fill="none" stroke="#FF8A4C" stroke-width="2.6" stroke-linejoin="round"/><circle cx="17" cy="42" r="2.6" fill="#7EC8FF"/><circle cx="31" cy="44" r="2.6" fill="#FF8AB8"/></svg></span><span class="kegt"><b>Je hebt een verrassingsei!</b><small>Tik om te kijken wat erin zit${due>1?` (${due} eieren)`:''}</small></span></button>`;
  return `<div class="kegg"><span class="kegi" aria-hidden="true"><svg viewBox="0 0 48 60" width="34" height="42"><path d="M24 3c10 0 19 20 19 33 0 12-8 21-19 21S5 48 5 36C5 23 14 3 24 3z" stroke-width="2.4"/><path d="M8 34l8-6 8 6 8-6 8 6" fill="none" stroke="#FFB98A" stroke-width="2.4" stroke-linejoin="round"/><circle cx="17" cy="43" r="2.4" fill="#9CD3FF"/><circle cx="31" cy="45" r="2.4" fill="#FFA6C9"/></svg></span><span class="kegt"><b>Verrassingsei</b><small>Nog ${eggNext(p)} ${eggNext(p)===1?'dag':'dagen'} oefenen voor je volgende ei</small><i class="kbar"><i style="width:${done*20}%"></i></i></span></div>`}
const SBHEAD={winter:'gewei',kerst:'kerstmuts',nieuwjaar:'confettihoed',carnaval:'narrenkap',lente:'konijn',koning:'oranjepruik',zomer:'zonnehoed',herfst:'regenhoed',halloween:'heks'};
function seasonBanner(p){const open=THEMAS.filter(t=>t[3]&&thOpen(t)&&SBHEAD[t[0]]);if(!open.length)return '';open.sort((a,b)=>seasLeft(a)-seasLeft(b));const th=open[0],s=themeStats(p,th),dl=seasLeft(th);
  const snow=th[0]==='winter'||th[0]==='kerst'?' snow':'';
  return `<button class="sbanner${snow}${s.have===s.n?' vol':''}" data-th="${th[0]}" type="button" style="--tc:${th[2]}"><span class="sbf">${frog(p.c,76,'blij',SBHEAD[th[0]])}</span><span class="sbt"><small>Nu in De Vijver</small><b>${th[1]}</b><span class="sbd">${dl<=1?'Laatste dag!':`Nog ${dl} dagen`}</span><span class="sbp"><i class="thbar"><i style="width:${s.have/s.n*100}%"></i></i><em class="num">${s.have} van ${s.n}</em></span>${s.have?'':'<span class="sbhint">Verzamel ze allemaal. Tik om te kijken!</span>'}</span></button>`}
function openShopFilter(){
  const old=document.getElementById('tkPick');if(old)old.remove();
  const CATS=[['alle','Alles'],['kikker','Kikker'],['eiland','Eiland'],['steiger','Steiger'],['water','Onder water']],SORTS=[['std','Per niveau'],['prijs','Goedkoopst'],['nieuw','Nieuw'],['mijn','Mijn spullen']];
  const m=document.createElement('div');m.id='tkPick';m.className='tkpick';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Filter');
  const chips=(list,cur,attr)=>list.map(([k,n])=>`<button type="button" class="fchip" ${attr}="${k}" aria-pressed="${k===cur}">${n}</button>`).join('');
  const draw=()=>{m.querySelector('#fcCat').innerHTML=chips(CATS,shopCat,'data-fc');m.querySelector('#fcSort').innerHTML=chips(SORTS,shopSort,'data-fs');const n=document.querySelectorAll('#kastBody .kitem').length,rs=m.querySelector('#fcReset'),dn=m.querySelector('#fcDone');rs.disabled=shopCat==='alle'&&shopSort==='std';const fl=!rs.disabled;dn.textContent=!fl?'Klaar':n?`Toon ${n} ${n===1?'ding':'spullen'}`:'Niets gevonden';dn.classList.toggle('leeg',fl&&!n)};
  m.innerHTML=`<div class="tkbd"></div><div class="tksh"><div class="tkhd"><b>Filter</b><button type="button" class="icon-btn tkx" aria-label="Sluiten"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="tkg" style="margin-top:4px">Soort</div><div class="fchips" id="fcCat"></div><div class="tkg">Sorteren</div><div class="fchips" id="fcSort"></div><div class="fcact"><button type="button" class="btn2" id="fcReset">Wis filters</button><button type="button" class="btn2 dark" id="fcDone">Klaar</button></div></div>`;
  document.body.appendChild(m);document.body.classList.add('tkopen');draw();
  const close=()=>{m.remove();document.body.classList.remove('tkopen');document.removeEventListener('keydown',kd)};const kd=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',kd);
  const re=()=>{const box=document.querySelector('#kast .box'),y=box?box.scrollTop:0;openKast();if(box)box.scrollTop=y;draw()};
  m.onclick=e=>{if(e.target.closest('.tkbd,.tkx,#fcDone')){close();return}const c=e.target.closest('[data-fc]'),s2=e.target.closest('[data-fs]');if(c){shopCat=c.dataset.fc;sTap();re()}else if(s2){shopSort=s2.dataset.fs;sTap();re()}else if(e.target.closest('#fcReset')){shopCat='alle';shopSort='std';sTap();re()}};
  requestAnimationFrame(()=>m.classList.add('on'));
}
function openKast(){const p=P();walletInit(p);const bal=balanceOf(p);const on=outfitArr(p);
  const shirtNow=on.find(x=>x.startsWith('shirt_'))||'shirt_'+(p.shirtC||['E53935','FFFFFF']).join('_');
  let body='';let say='';
  const buyNow=it=>{if(ownsItem(p,it)||it[4]||!(it[3]>0))return false;const th=thOf(it[0]);return !th[3]||thOpen(th)};
  if(kastView==='album'&&!kastTheme){
    const H=k=>`<button class="hlp" data-help="${k}" aria-label="Uitleg">?</button>`;
    const card=th=>{const {n,have}=themeStats(p,th),open=thOpen(th),seas=!!th[3];const cover=ITEMS.find(i=>i[5]===th[0]);const sub=th[0]==='bijzonder'?'Verdienen':seas?(open?'Nu te ruilen!':(daysTo(th)<=60?`Over ${daysTo(th)} dagen`:`Vanaf ${+th[3].slice(3)} ${MAANDEN[+th[3].slice(0,2)-1].slice(0,3)}`)):'';
      const cv=th[0]==='kamer'?`<span class="kroomth">${roomSVG({muur:'m_bloem',links:'z_stoel',kleed:'k_rond',rechts:'r_plant'},{p,still:1})}</span>`:frog(seas&&!open&&!have?'#9AA8AE':p.c,56,'blij',cover[0]==='oranjeshirt'?'shirt_FF7A00_FFFFFF':cover[0]);
      return `<button class="thcard${seas&&open?' nu':''}${have===n?' vol':''}${seas&&!open?' later':''}" data-th="${th[0]}" style="--tc:${th[2]}"><span class="thf">${cv}</span><span class="tht"><b>${th[1]}</b>${sub?`<small>${sub}</small>`:''}<i class="thbar"><i style="width:${have/n*100}%"></i></i><em class="num">${have} van ${n}</em></span>${have===n?'<span class="thdone">Compleet!</span>':''}</button>`};
    const nu=THEMAS.filter(t=>t[3]&&thOpen(t)),altijd=THEMAS.filter(t=>!t[3]&&t[0]!=='bijzonder'&&t[0]!=='zeldzaam'),bijz=THEMAS.filter(t=>t[0]==='bijzonder'),later=THEMAS.filter(t=>t[3]&&!thOpen(t)).sort((x,y)=>{const n=md(new Date());const k=t=>(t[3]>=n?'0':'1')+t[3];return k(x)<k(y)?-1:1});
    const sec=(t,k,list)=>list.length?`<h4 class="thsec">${t}${H(k)}</h4><div class="thgrid">${list.map(card).join('')}</div>`:'';
    let seenR=new Set();const rowOf=(t,sub,list)=>{list=list.filter(i=>!seenR.has(i[0]));list.forEach(i=>seenR.add(i[0]));return list.length?`<h4 class="thsec${t==='Legendarisch'?' lg':''}">${t==='Legendarisch'?'★ ':''}${t}${sub?`<span class="kdl">${sub}</span>`:''}</h4><div class="krow">${list.map(i=>itemCard(p,i)).join('')}</div>`:'';}
    const dl=dagDeals(p).map(k=>ITEMS.find(i=>i[0]===k)).filter(Boolean);const open=ITEMS.filter(buyNow),asc=(a,b)=>a[3]-b[3];
    const kun=open.filter(i=>i[3]<=bal&&!dl.includes(i)&&tierOf(i)<3).sort((a,b)=>b[3]-a[3]).slice(0,6),bijna=open.filter(i=>i[3]>bal&&i[3]<=bal+40&&!dl.includes(i)).sort(asc).slice(0,5),klein=open.filter(i=>tierOf(i)===0&&!dl.includes(i)&&!kun.includes(i)&&!bijna.includes(i)).sort(asc).slice(0,6),zz=open.filter(i=>tierOf(i)===2).sort(asc),lg=open.filter(i=>tierOf(i)===3).sort(asc);
    const wi=p.wish&&ITEMS.find(i=>i[0]===p.wish);p.dealSeen=todayKey();p.newSeen=NEWVER;
    const tabs=`<div class="ktabs sub shoptabs" role="tablist">${[['nu','Nu'],['alles','Alles']].map(([k,n])=>`<button role="tab" data-stab="${k}" aria-selected="${k===shopTab}">${n}</button>`).join('')}</div>`;
    seenR=new Set();const nuBody=seasonBanner(p)+eggCard(p)+rowOf('Dit kun je nu ruilen',`je hebt ${bal} ${vl(bal)}`,kun)+rowOf('Bijna genoeg vliegjes','nog even vangen',bijna)+rowOf('Vandaag in De Vijver','Morgen weer anders',dl)+rowOf('Past bij je '+({hoek:'eiland',terras:'steiger',kelder:'plekje onder water'}[p.zone||'hoek']||'eiland'),'',pasList(p))+rowOf('Klein en leuk',klein.length?`vanaf ${klein[0][3]} vliegjes`:'',klein)+(later.length?`<h4 class="thsec">Komt straks${H('later')}</h4><div class="krow th">${later.slice(0,3).map(card).join('')}</div>`:'');
    seenR=new Set();const allBody=rowOf('Dit kun je nu ruilen',`je hebt ${bal} ${vl(bal)}`,kun)+rowOf('Bijna genoeg vliegjes','nog even vangen',bijna)+rowOf('Zeldzaam'+H('tiers'),'',zz)+rowOf('Legendarisch','',lg)+sec('Seizoen','seizoen',nu)+sec("Thema's",'album',altijd)+sec('Verdienen','verdienen',bijz)+(later.length>3?`<h4 class="thsec">Komt later dit jaar${H('later')}</h4><div class="krow th">${later.slice(3).map(card).join('')}</div>`:'');
    const wishTop=wi&&buyNow(wi)&&!ownsItem(p,wi)?wishCard(p,wi):'';const flat=()=>{const CAT={eiland:ZAFF.hoek,steiger:ZAFF.terras,water:ZAFF.kelder};let l=ITEMS.filter(i=>ownsItem(p,i)===(shopSort==='mijn'));if(shopCat==='kikker')l=l.filter(i=>i[5]!=='kamer');else if(CAT[shopCat])l=l.filter(i=>CAT[shopCat].includes(i[0]));if(shopSort==='std'&&shopCat!=='alle'){const can=i=>itemState(p,i).state==='buy'?0:1;l=l.filter(i=>!i[4]||shopSort==='mijn').sort((a,b)=>can(a)-can(b)||a[3]-b[3])}if(shopSort==='prijs')l=l.filter(i=>!i[4]).sort((a,b)=>a[3]-b[3]);if(shopSort==='nieuw')l=l.filter(i=>isNew(i));return l.length?`<div class="kast">${l.map(i=>itemCard(p,i)).join('')}</div>`:'<p class="small" style="text-align:center;margin:16px 0">Hier is niets te zien.</p>'};
    const nFilt=(shopCat!=='alle'?1:0)+(shopSort!=='std'?1:0);const filt=shopTab==='alles'?`<button type="button" class="kfilt${nFilt?' on':''}" id="kFilt" aria-haspopup="dialog"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4"/></svg>Filter${nFilt?`<i>${nFilt}</i>`:''}</button>`:'';
    const dB=$('#dailyBtn'),canJump=dB&&!dB.disabled;const earn=kun.length?'':`<div class="earncard"><span class="eci" aria-hidden="true">${fly()}</span><div><b>${bal===0?'Nog geen vliegjes':'Nog even sparen'}</b><small>${canJump?'Maak een sprong, dan vang je vliegjes om te ruilen.':'Je sprong van vandaag is klaar. Morgen vang je weer vliegjes.'}</small></div>${canJump?'<button class="btn2 dark" id="kEarn" type="button">Spring!</button>':''}</div>`;
    body=`<div class="kfrow">${tabs}${filt}</div>`+wishTop+earn+(shopTab==='nu'?nuBody:(shopSort==='std'&&shopCat==='alle'?allBody:flat()));
    const wb=wi&&buyNow(wi)?(bal>=wi[3]?'Je wens ligt klaar! Wil je hem ruilen?':`Nog ${wi[3]-bal} ${vl(wi[3]-bal)} voor je wens.\nJe kunt het!`):nextBuy(p).can?'Kijk, hier kun je al iets van ruilen!':pick(PRAAT_HI);say=wb;
  }else if(kastView==='album'){const th=THEMAS.find(t=>t[0]===kastTheme);const {n,have}=themeStats(p,th);
    body=`<div class="thhead" style="--tc:${th[2]}"><button class="ghost thback" data-back="1">← Album</button><div><b>${th[1]}</b><small>${th[3]?(thOpen(th)?'Nu te ruilen! ':'')+th[5]+(th[3]?` (${+th[3].slice(3)} ${MAANDEN[+th[3].slice(0,2)-1]} tot ${+th[4].slice(3)} ${MAANDEN[+th[4].slice(0,2)-1]})`:''):th[5]}</small></div><em class="num">${have}/${n}</em></div>
      <div class="kast">${ITEMS.filter(i=>i[5]===th[0]).map(i=>itemCard(p,i)).join('')}</div>${have===n?'<p class="small" style="text-align:center;margin-top:10px">Je hebt dit thema compleet! Je ving er 10 extra vliegjes voor.</p>':''}`;say='Kijk eens rond!';
  }else if(kastView==='aan'){const mineIt=ITEMS.filter(i=>ownsItem(p,i)&&i[2]===kastSlot&&i[0]!=='oranjeshirt');
    body=`<p class="small kintro">Hier staan de spullen die van jou zijn. Tik op een spulletje om het aan of uit te doen.</p><div class="ktabs sub">${[['hoofd','Hoofd'],['ogen','Ogen'],['nek','Nek'],['extra','Extra']].map(([k,n])=>`<button data-slot="${k}" aria-selected="${k===kastSlot}">${n}</button>`).join('')}</div><div class="kast">${mineIt.length?mineIt.map(i=>itemCard(p,i)).join(''):'<p class="small" style="grid-column:1/-1">Hier heb je nog niks. Kijk in De Vijver wat je kunt ruilen.</p>'}</div>`;say='Wat staat je goed?';
  }else if(kastView==='kamer'){const mineF=ITEMS.filter(i=>i[5]==='kamer'&&ownsItem(p,i));const SL=[['vloer','Vlot'],['muur','Op een paal'],['plafond','Licht'],['links','Zitten of slapen'],['rechts','Erbij'],['kleed','Mat']];
    {const seen=p.zonesSeen||(p.zonesSeen=['hoek']);const fresh=ZONES.filter(z=>zoneOpen(p,z)&&!seen.includes(z[0]));if(fresh.length){p.zonesSeen=[...seen,...fresh.map(z=>z[0])];save();setTimeout(()=>cele('Nieuwe zone!',`Je ving genoeg vliegjes voor <b>${esc(fresh[fresh.length-1][1])}</b>. Je vindt hem boven in Jouw eiland.`),500)}}
    const ZN={hoek:['eiland','Jouw eiland','Je eiland'],terras:['steiger','Jouw steiger','Je steiger'],kelder:['water','Jouw plekje onder water','Je plekje onder water']};const zc=ZONES.map(z=>{const open=zoneOpen(p,z),on=zoneOf(p)===z[0];return `<button class="kzone${on?' on':''}${open?'':' lock'}" data-zone="${z[0]}" type="button"${open?'':' disabled'}><b>${z[0]==='hoek'?'Eiland':z[0]==='terras'?'Steiger':'Onder water'}</b><small>${open?(on?'Hier ben je':'Tik om te gaan'):`Nog ${z[2]-starsOf(p)} ${vl(z[2]-starsOf(p))}`}</small></button>`}).join('');
    body=`<div class="kzones" role="group" aria-label="Zones">${zc}</div><div class="kroomwrap">${roomSVG(p.room||{},{p})}</div><p class="small kintro">Dit is ${ZN[zoneOf(p)][1]}. Tik op een spulletje van jou om het neer te zetten. Tik nog een keer om het weg te halen.</p>`+(mineF.length?'':`<p class="small">Je hebt nog niks in Jouw eiland. <button class="linkb" data-th="kamer">Kijk in De Vijver</button></p>`)+SL.map(([s,t])=>{const l=mineF.filter(i=>i[2]===s);return l.length?`<h4 class="thsec">${t}</h4><div class="krow">${l.map(i=>itemCard(p,i)).join('')}</div>`:''}).join('')+(mineF.length?`<p class="small" style="margin-top:6px"><button class="linkb" data-th="kamer">Meer spullen in De Vijver</button></p>`:'');say=({hoek:mineF.length?'Wat een mooi eiland!':'Je eiland is nog wel leeg!',terras:mineF.length?'Wat een mooie steiger!':'Je steiger is nog wel leeg!',kelder:mineF.length?'Wat is het mooi onder water!':'Het is nog wel leeg onder water!'})[zoneOf(p)];
  }else if(kastView==='coll'){const all=ITEMS,hv=all.filter(i=>ownsItem(p,i)).length;
    const chips=TIERS.map((t,i)=>{const l=all.filter(x=>tierOf(x)===i);return `<span class="kchip" style="--tr:${t[1]}"><i></i>${t[0]} <b class="num">${l.filter(x=>ownsItem(p,x)).length}/${l.length}</b></span>`}).join('');
    const order=[...THEMAS.filter(t=>!t[3]),...THEMAS.filter(t=>t[3])];
    body=`<div class="kcoll"><div class="kct"><b class="num">${hv}</b><span>van ${all.length} spullen verzameld</span></div><i class="kbar bigbar"><i style="width:${Math.round(hv/all.length*100)}%"></i></i><div class="kchips">${chips}</div></div>`+order.map(th=>{const s=themeStats(p,th);const rw=ITEMS.find(i=>i[4]==='set:'+th[0]);const l=ITEMS.filter(i=>i[5]===th[0]&&!(i[4]||'').startsWith('set:'));
      return `<h4 class="thsec" style="--tc:${th[2]}">${th[1]}<em class="kcn num">${s.have}/${s.n}</em>${s.have===s.n?'<span class="kdone">Compleet</span>':''}</h4><div class="kgrid">${l.map(i=>itemCard(p,i,true)).join('')}${rw?`<div class="kreward"><small>Beloning</small>${itemCard(p,rw,true)}</div>`:''}</div>`}).join('');say=hv?`Je hebt al ${hv} ${hv===1?'spul':'spullen'}!`:'Hier komt jouw verzameling!';
  }else if(kastView==='shirt'){const [,a1,a2]=shirtNow.split('_');const has=ownsItem(p,ITEMS.find(i=>i[0]==='oranjeshirt'));const pick=(row,cur)=>`<div class="spick" data-row="${row}">${SHIRTKL.map(c=>`<button class="sw2${c===cur?' on':''}" data-c="${c}" style="background:#${c}" aria-label="Kleur"></button>`).join('')}</div>`;
    body=`<div class="shirtbox"><div class="shirtprev">${frog(p.c,120,'blij',shirtNow)}</div><div><b>Maak je eigen shirt</b><p class="small" style="margin:4px 0 8px">Kies de kleuren van je favoriete club of land.</p><div class="small">Shirt</div>${pick(1,a1)}<div class="small">Midden en kraag</div>${pick(2,a2)}<button class="big sun" id="shirtGo" style="margin-top:10px" ${!has&&bal<50?'disabled':''}>${!has?(bal>=50?'Ruil 50 vliegjes voor dit shirt':'Vang 50 vliegjes voor een shirt'):on.includes(shirtNow)?'Shirt uittrekken':'Shirt aantrekken'}</button></div></div>`;say='Wat staat je goed?';
  }else{body=`<div class="kast">${[['__base','Je eigen kleur',0],...KLEUREN].map(([k,n,c])=>{const col=k==='__base'?(p.baseC||p.c):k;const mine=k==='__base'||(p.inv||[]).includes('kleur'+k);const isOn=p.c===col;return `<button class="kitem${isOn?' on':''} st-${mine?'mine':bal>=c?'buy':'save'}" data-col="${col}" data-price="${c}" data-mine="${mine?1:''}">${frog(col,74,'blij',p.outfit||'')}<b>${n}</b><small>${mine?(isOn?'Aan':'Van jou · kies'):bal>=c?`Ruil voor <b class="num">${c}</b>`:`Nog <b class="num">${c-bal}</b> vliegjes`}</small></button>`}).join('')}</div>`;say='Wat staat je goed?'}
  if(kastMsg){say=kastMsg;kastMsg=''}
  $('#kastBody').innerHTML=`<div class="kprev">${frog(p.c,80,'blij',p.outfit||'')}<div><div class="kwallet"><span class="kwst">${fly()}</span><b class="num">${bal}</b><span>${vl(bal)}<span class="kx"> om te ruilen</span></span></div><div class="kbub">${esc(say)} <button class="hlp" data-help="sparen" aria-label="Uitleg">?</button></div>${kastView==='album'&&!kastTheme?(p.key?'<p class="small ksafe">Veilig bewaard bij je account.</p>':'<p class="small kwarn">Je spullen staan alleen op dit toestel. Met een account van je ouder raak je ze nooit kwijt.</p>'):''}</div></div>
   <div class="ktabs" role="tablist">${[['album','Ruilen'],['aan','Aankleden'],['kamer','Jouw eiland'],['coll','Verzameling'],['shirt','Shirt'],['kleur','Kleur']].map(([k,n])=>`<button role="tab" data-view="${k}" aria-selected="${k===kastView}">${n}</button>`).join('')}</div>${body}${kdetHTML(p)}`;
  $('#kastT').textContent='De Vijver';$('#kast').classList.add('on');$('#khStar').innerHTML=fly()+'<b class="num">'+bal+'</b>';{const kt=$('#kastBody .ktabs');if(kt){const f=()=>kt.classList.toggle('end',kt.scrollLeft+kt.clientWidth>=kt.scrollWidth-4);kt.onscroll=f;f()}}
  const B=$('#kastBody');
  B.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{kastView=b.dataset.view;kastTheme=null;kastSel=null;sTap();openKast()});
  B.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{shopCat=b.dataset.cat;sTap();openKast()});B.querySelectorAll('[data-sort]').forEach(b=>b.onclick=()=>{shopSort=b.dataset.sort;sTap();openKast()});B.querySelectorAll('[data-stab]').forEach(b=>b.onclick=()=>{shopTab=b.dataset.stab;sTap();openKast();$('#kast .box').scrollTop=0});
  B.querySelectorAll('[data-egg]').forEach(b=>b.onclick=()=>{openEgg(p)});
  {const kf=$('#kFilt');if(kf)kf.onclick=()=>{sTap();openShopFilter()}}
  {const ke=$('#kEarn');if(ke)ke.onclick=()=>{sTap();kastSel=null;$('#kast').classList.remove('on');syncKid(p);R.home();setTimeout(()=>{const d=$('#dailyBtn');if(d&&!d.disabled)d.click()},120)}}
  B.querySelectorAll('[data-zone]').forEach(b=>b.onclick=()=>{p.zone=b.dataset.zone;kastMsg=({hoek:'Terug op het eiland!',terras:'Wat een mooie steiger!',kelder:'Wow, kijk eens onder water!'})[p.zone]||'';save();sGood();openKast();popRoom()});
  B.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>{kastSlot=b.dataset.slot;sTap();openKast()});
  B.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{kastView='album';kastTheme=b.dataset.th;kastSel=null;sTap();openKast();B.scrollTop=0;$('#kast .box').scrollTop=0});
  B.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>{kastTheme=null;kastSel=null;sTap();openKast()});
  B.querySelectorAll('[data-sel]').forEach(b=>b.onclick=()=>{kastSel=b.dataset.sel;kastMsg=pick(PRAAT_PAS);sTap();openKast()});
  kFitIso();kSwipeClose();kObserve();
  B.querySelectorAll('[data-do]').forEach(b=>b.onclick=()=>{const d=b.dataset.do;if(d==='x'){kastSel=null;sTap();openKast();return}if(d==='jump'){sTap();kastSel=null;$('#kastX').onclick();setTimeout(()=>{const b=$('#dailyBtn');if(b&&!b.disabled)b.click()},300);return}if(d==='buy'){kopen(p,kastSel);return}
    if(d==='wish'){p.wish=p.wish===kastSel?'':kastSel;save();sTap();kastMsg=p.wish?'Ik leg hem apart voor je!':'Goed, hij ligt weer in De Vijver.';openKast();R.home()}});
  B.querySelectorAll('.spick .sw2').forEach(b=>b.onclick=()=>{const row=+b.closest('.spick').dataset.row;const [,a1,a2]=shirtNow.split('_');const nw=row===1?[b.dataset.c,a2]:[a1,b.dataset.c];p.shirtC=nw;let arr=outfitArr(p);if(arr.some(x=>x.startsWith('shirt_'))){arr=arr.filter(x=>!x.startsWith('shirt_'));arr.push('shirt_'+nw.join('_'));p.outfit=arr.join('+')}save();sTap();openKast();R.home()});
  {const sg=$('#shirtGo');if(sg)sg.onclick=()=>{const it=ITEMS.find(i=>i[0]==='oranjeshirt');if(!ownsItem(p,it)){if(balanceOf(p)<50)return;p.spent=(p.spent||0)+50;p.inv=[...(p.inv||[]),'oranjeshirt'];SFX.munt()}let arr=outfitArr(p);if(arr.includes(shirtNow))arr=arr.filter(x=>x!==shirtNow);else{arr=arr.filter(x=>slotOf(x)!=='shirt');arr.push(shirtNow)}p.outfit=arr.join('+');save();sGood();openKast();R.home()}}
  B.querySelectorAll('.kitem').forEach(b=>b.onclick=()=>{
    if(b.dataset.col){const c=+b.dataset.price;if(!b.dataset.mine){if(balanceOf(p)<c){toast('Nog even sparen.');return}p.spent=(p.spent||0)+c;p.inv=[...(p.inv||[]),'kleur'+b.dataset.col];SFX.munt()}if(!p.baseC)p.baseC=p.c;p.c=b.dataset.col;p.skin=p.c===p.baseC?null:p.c;save();openKast();R.home();return}
    const k=b.dataset.o,stt=b.dataset.state,it=ITEMS.find(i=>i[0]===k);
    if(stt==='bday'){if(Date.now()-(p.bdayT||0)<300*864e5&&(p.unlocked||[]).includes('taart')){toast('Fijne dag! Je taart staat al in je huis.');return}p.unlocked=[...new Set([...(p.unlocked||[]),'taart'])];p.bdayT=Date.now();save();$('#kast').classList.remove('on');cele('Hoera, gefeliciteerd!','Je kikker heeft een taart voor je gebakken.','taart');return}
    if(k==='oranjeshirt'){kastView='shirt';kastSel=null;openKast();return}
    if(stt==='mine'){
      if(it[5]==='kamer'){const r={...(p.room||{})};if(r[it[2]]===k)delete r[it[2]];else r[it[2]]=k;p.room=r;save();sGood();openKast();popRoom(r[it[2]]?it[2]:0);return}
      const slot=slotOf(k);let arr=outfitArr(p);if(arr.includes(k))arr=arr.filter(x=>x!==k);else{arr=arr.filter(x=>slotOf(x)!==slot);arr.push(k)}p.outfit=arr.join('+');save();sGood();openKast();R.home();const f=$('#kastBody .kprev .fk');if(f&&window.Kikker)Kikker.hop(f);return}
    kastSel=k;kastMsg=pick(PRAAT_PAS);sTap();openKast()})}
$('#kastX').onclick=()=>{kastSel=null;$('#kast').classList.remove('on');const p=P();if(p){syncKid(p);R.home()}};
// minigame: vliegjes vangen
let MG=null;
const MINI_GOAL=25;
function miniDay(p){const d=dayKey(Date.now());if(!p.miniDay||p.miniDay.d!==d)p.miniDay={d,c:0,g:0,s:{}};return p.miniDay}
function openMini(){const p=P();const box=$('#miniField');const md=miniDay(p);
  if(MG){clearInterval(MG.timer);MG=null}
  box.innerHTML=`<div class="mfrog">${frog(p.c,96,'blij',p.outfit||'')}</div><svg class="tongue" id="tongue"><line id="tline" x1="0" y1="0" x2="0" y2="0" stroke="#FF5A36" stroke-width="7" stroke-linecap="round"/></svg>
  <div class="mstart" id="mStart"><b>Vang de vliegjes</b><div class="mgoal${md.c>=MINI_GOAL?' done':''}"><span>Dagdoel: <b class="num">${Math.min(md.c,MINI_GOAL)}</b> van ${MINI_GOAL} gevangen</span><i><u style="width:${Math.min(100,md.c/MINI_GOAL*100)}%"></u></i></div>
  <button class="big sun" data-mode="vrij">Vrij vangen<small>20 seconden. Je record: ${p.miniBest||0}</small></button>
  <button class="big" data-mode="slim">Slim vangen<small>Vang het goede antwoord. Je record: ${p.miniBestS||0}</small></button></div>`;
  $('#mini').classList.add('on');$('#miniScore').textContent='0';$('#miniTime').textContent='';$('#miniEnd').hidden=true;
  const h=document.querySelector('.mhint');if(h)h.textContent='Kies hoe je wilt spelen.';
  box.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{sTap();startMini(b.dataset.mode)})}
function startMini(mode){const p=P();const box=$('#miniField');const md=miniDay(p);const slim=mode==='slim'&&window.TKGames&&TKGames.question;
  const st=$('#mStart');st&&st.remove();$('#miniEnd').hidden=true;if(MG)clearInterval(MG.timer);
  box.querySelectorAll('.fly,.mq,.mcombo,.mbar,.mpart').forEach(e=>e.remove());
  const total=slim?30:20;const G=window.gsap;const W=box.clientWidth,H=box.clientHeight;
  MG={n:0,left:total,total,mode:slim?'slim':'vrij',flies:[],combo:0,lastT:0,right:0,seen:new Set(),hist:[],q:null};
  $('#miniScore').textContent='0';$('#miniTime').textContent=total;
  const h=document.querySelector('.mhint');if(h)h.textContent=slim?'Vang het vliegje met het goede antwoord.':'Wespen en lieveheersbeestjes laat je met rust.';
  box.insertAdjacentHTML('beforeend',`<div class="mbar"><i id="mBarI"></i></div><div class="mcombo" id="mCombo" hidden></div>${slim?'<div class="mq" id="mQ"></div>':''}`);
  {const bar=$('#mBarI');bar.style.transition='none';bar.style.width='100%';void bar.offsetWidth;bar.style.transition='width '+total+'s linear';bar.style.width='0%'}
  const elapsed=()=>MG.total-MG.left;
  const target=()=>Math.min(7,3+Math.floor(elapsed()/6));
  const pickKind=()=>{const t=elapsed(),bad=t<4?0:.1+.18*t/20,r=Math.random();if(r<bad)return Math.random()<.6?'wesp':'lieve';if(r<bad+.12)return 'gold';return Math.random()<.06?'vuur':'normaal'};
  const floatTxt=(x,y,txt,col,big)=>{const d=document.createElement('div');d.textContent=txt;d.style.cssText='position:absolute;left:'+x+'px;top:'+y+'px;font:800 '+(big?30:22)+'px Baloo 2,Nunito,sans-serif;color:'+col+';pointer-events:none;text-shadow:0 2px 0 rgba(0,0,0,.25);z-index:6;white-space:nowrap';box.appendChild(d);if(G)G.to(d,{y:-54,opacity:0,duration:1,ease:'power1.out',onComplete:()=>d.remove()});else setTimeout(()=>d.remove(),1000)};
  const burst=(x,y,col)=>{for(let i=0;i<7;i++){const d=document.createElement('i');d.className='mpart';d.style.cssText='left:'+x+'px;top:'+y+'px;background:'+col;box.appendChild(d);const a=i/7*6.28+Math.random(),r=26+Math.random()*26;if(G)G.to(d,{x:Math.cos(a)*r,y:Math.sin(a)*r,opacity:0,scale:.3,duration:.5,ease:'power2.out',onComplete:()=>d.remove()});else setTimeout(()=>d.remove(),500)}};
  const drop=f=>{f._tw&&f._tw.kill();MG&&(MG.flies=MG.flies.filter(x=>x!==f))};
  const refill=()=>{if(!MG||MG.left<=0||slim)return;if(MG.flies.filter(x=>x._k!=='zwerm').length<target())spawn()};
  const isOk=x=>MG.q.okSet?MG.q.okSet.includes(x):x===MG.q.ok;
  const nextQ=()=>{if(!MG||MG.left<=0)return;const q=TKGames.question(Math.min(3,Math.floor(MG.right/4)),MG.seen,MG.hist);MG.hist.push(q.t);MG.seen.add(q.key);MG.q=q;$('#mQ').innerHTML='<b>'+q.q+'</b>'+(q.sub?'<small>'+q.sub+'</small>':'');const o=q.o.slice(0,4).sort(()=>Math.random()-.5);const pq=$('#mQ');pq.classList.toggle('long',q.q.length>26);MG.lanes={top:(pq.offsetHeight||60)+22,n:o.length};o.forEach((t,i)=>setTimeout(()=>spawn('lbl',t,i),i*130))};
  const setCombo=m=>{const c=$('#mCombo');if(!c)return;if(m>1){c.hidden=false;c.textContent='x'+m;if(G)G.fromTo(c,{scale:1.5},{scale:1,duration:.35,ease:'back.out(3)'})}else c.hidden=true};
  function spawn(kind,label,idx){if(!MG||MG.left<=0)return;const f=document.createElement('button');f.className='fly';const lbl=kind==='lbl';const k=lbl?'lbl':(typeof kind==='string'?kind:pickKind());f._k=k;f._lbl=label;
    f.setAttribute('aria-label',lbl?'Antwoord '+label:k==='wesp'?'Wesp, niet vangen':k==='lieve'?'Lieveheersbeestje, niet vangen':'Vliegje');
    const gold=k==='gold'||k==='vuur'||k==='zwerm';f._pts={normaal:1,gold:3,vuur:5,zwerm:2,wesp:-2,lieve:-1,lbl:0}[k];if(gold)f.classList.add('gold');if(k==='vuur')f.classList.add('vuur');if(k==='wesp'||k==='lieve')f.classList.add('bad');Math.random()<.5&&SFX.zoem();
    const wings='<g class="wl"><ellipse cx="13" cy="9" rx="9" ry="6" fill="#DDF3FF" opacity=".92" stroke="#fff" stroke-width=".8"/><path d="M6 9h14" stroke="#9CCBE0" stroke-width=".6"/></g><g class="wr"><ellipse cx="27" cy="9" rx="9" ry="6" fill="#DDF3FF" opacity=".92" stroke="#fff" stroke-width=".8"/><path d="M20 9h14" stroke="#9CCBE0" stroke-width=".6"/></g>';
    const bug='<svg viewBox="0 0 40 30">'+wings+'<ellipse cx="20" cy="19" rx="9" ry="8" fill="'+(gold?'#E0A300':'#0E2A33')+'"/><path d="M13 21q7 4 14 0" stroke="rgba(255,255,255,.22)" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="20" cy="13" r="5.5" fill="'+(gold?'#F2B600':'#16424F')+'"/><circle cx="17.3" cy="12.2" r="2.6" fill="#fff"/><circle cx="22.7" cy="12.2" r="2.6" fill="#fff"/><circle cx="17.6" cy="12.5" r="1.2" fill="#0E2A33"/><circle cx="22.4" cy="12.5" r="1.2" fill="#0E2A33"/></svg>';
    f.innerHTML=lbl?'<span class="lw">'+bug+'</span><b>'+label+'</b>':k==='wesp'?'<svg viewBox="0 0 40 30">'+wings+'<ellipse cx="20" cy="18" rx="10" ry="8" fill="#FFC531"/><path d="M14 11v14M20 10v16M26 11v14" stroke="#1B1B1B" stroke-width="3"/><path d="M12 14l4 2M28 14l-4 2" stroke="#C0261B" stroke-width="2.4" stroke-linecap="round"/><path d="M30 24l6 3" stroke="#1B1B1B" stroke-width="2.4" stroke-linecap="round"/></svg>':k==='lieve'?'<svg viewBox="0 0 40 30"><ellipse cx="20" cy="17" rx="11" ry="10" fill="#E5322D"/><path d="M20 7v20" stroke="#1B1B1B" stroke-width="2"/><circle cx="14" cy="14" r="2" fill="#1B1B1B"/><circle cx="26" cy="14" r="2" fill="#1B1B1B"/><circle cx="14" cy="21" r="2" fill="#1B1B1B"/><circle cx="26" cy="21" r="2" fill="#1B1B1B"/><circle cx="20" cy="6" r="4" fill="#1B1B1B"/></svg>':bug;
    if(lbl)f.classList.add('lbl');
    const t=elapsed(),r=Math.random();const fast=k==='gold'||k==='zwerm'||(!lbl&&!slim&&t>8&&r<.18),zig=!lbl&&!fast&&t>5&&r<.4,circ=!lbl&&!fast&&!zig&&t>9&&r<.6;
    const topMin=slim?74:6;let x0=60+Math.random()*(W-210),y0=topMin+Math.random()*(H*.5-topMin);if(fast)x0=W/2-29;
    let laneAmp=0;if(lbl&&MG.lanes&&idx!==undefined){const L=MG.lanes,avail=Math.max(L.n*56,H*.8-L.top),slot=Math.min(76,avail/L.n);laneAmp=Math.max(0,Math.min(8,(slot-58)/2));y0=L.top+idx*slot+(slot-58)/2;x0=24+Math.random()*Math.max(0,W-290)}
    f.style.left=x0+'px';f.style.top=y0+'px';box.appendChild(f);MG.flies.push(f);
    if(G){if(fast)f._tw=G.to(f,{x:(Math.random()<.5?-1:1)*W*.4,duration:.9+Math.random()*.4,repeat:-1,yoyo:true,ease:'sine.inOut'});
      else if(zig)f._tw=G.to(f,{keyframes:[{x:-70,y:30},{x:70,y:-10},{x:-50,y:60},{x:60,y:15}],duration:2.6,repeat:-1,ease:'sine.inOut'});
      else if(circ){const o={a:Math.random()*6.28};f._tw=G.to(o,{a:o.a+6.28,duration:2.4+Math.random(),repeat:-1,ease:'none',onUpdate:()=>G.set(f,{x:Math.cos(o.a)*70,y:Math.sin(o.a)*40})})}
      else if(lbl)f._tw=G.to(f,{x:()=>(Math.random()-.5)*60,y:()=>(Math.random()*2-1)*laneAmp,duration:2.6+Math.random()*1.2,repeat:-1,repeatRefresh:true,yoyo:true,ease:'sine.inOut'});
      else f._tw=G.to(f,{x:()=>(Math.random()-.5)*190,y:()=>(Math.random()-.5)*110,duration:1.2+Math.random(),repeat:-1,repeatRefresh:true,yoyo:true,ease:'sine.inOut'})}
    f.onpointerdown=e=>{e.preventDefault();if(f._got||!MG)return;f._got=true;const rc=f.getBoundingClientRect(),br=box.getBoundingClientRect();const fx=rc.left+rc.width/2-br.left,fy=rc.top+rc.height/2-br.top;const ox=W/2,oy=H-70;const l=$('#tline');l.setAttribute('x1',ox);l.setAttribute('y1',oy);
      if(G){G.fromTo(l,{attr:{x2:ox,y2:oy}},{attr:{x2:fx,y2:fy},duration:.09,yoyo:true,repeat:1,ease:'power2.out'});G.to(f,{scale:0,duration:.15,delay:.09,onComplete:()=>{f.remove()}});const fr=box.querySelector('.mfrog .fk');fr&&Kikker.hop(fr)}else f.remove();
      drop(f);let base=f._pts,good=base>0;if(lbl){good=isOk(label);base=good?3:-1}
      let pts=base;if(good){const now=performance.now();MG.combo=(now-MG.lastT<1400)?MG.combo+1:1;MG.lastT=now;const m=Math.min(3,1+Math.floor((MG.combo-1)/3));pts=base*m;setCombo(m);if(MG.combo>=2)SFX.combo(Math.min(MG.combo,9))}else{MG.combo=0;setCombo(1)}
      MG.n=Math.max(0,MG.n+pts);$('#miniScore').textContent=MG.n;
      if(good){MG.right++;if(!lbl||true){md.c++;if(md.c===MINI_GOAL&&!md.g){md.g=1;p.bonus=(p.bonus||0)+3;floatTxt(W/2-110,H*.28,'Dagdoel gehaald! +3 vliegjes','#FFE08A',1);save()}}}
      floatTxt(fx-14,fy-20,(pts>0?'+':'')+pts,pts>0?'#FFE08A':'#FF8A7A');burst(fx,fy,pts>0?'#FFE08A':'#FF8A7A');
      pts<0?(SFX.struikel&&SFX.struikel()):(MG.combo>=2?0:(f._pts>1?(SFX.klok(),SFX.slurp(),SFX.vonk()):(Math.random()<.2?SFX.kwaak():SFX.slurp())));
      if(lbl){box.classList.remove('okf','badf');void box.offsetWidth;box.classList.add(good?'okf':'badf');setTimeout(()=>box.classList.remove('okf','badf'),420);try{good?SFX.goed():SFX.fout()}catch(e){}f.style.background=good?'#BDF2CB':'#FFC9C2';
        if(good){MG.flies.slice().forEach(x=>{if(x._k==='lbl'){x._got=true;drop(x);G?G.to(x,{opacity:0,scale:.4,duration:.2,onComplete:()=>x.remove()}):x.remove()}});setTimeout(nextQ,450)}}else setTimeout(refill,250)};
    if(!lbl)setTimeout(()=>{if(f.isConnected&&!f._got){SFX.pop();drop(f);if(G)G.to(f,{opacity:0,duration:.3,onComplete:()=>f.remove()});else f.remove();refill()}},(k==='zwerm'?1900:2600)+Math.random()*1200)}
  if(slim)nextQ();else for(let i=0;i<3;i++)setTimeout(spawn,i*400);
  MG.timer=setInterval(()=>{if(!MG)return;MG.left--;$('#miniTime').textContent=MG.left;
    if(!slim){if(MG.left===MG.total-8){floatTxt(W/2-50,H*.3,'Zwerm! Vang ze snel','#FFE08A');for(let i=0;i<6;i++)setTimeout(()=>spawn('zwerm'),i*160)}refill()}
    if(MG.left<=0){clearInterval(MG.timer);box.querySelectorAll('.fly').forEach(f=>{f._tw&&f._tw.kill();f.remove()});MG.flies=[];setCombo(1);{const q=$('#mQ');q&&q.remove()}
      const key=slim?'miniBestS':'miniBest',pb=p[key]||0,best=Math.max(pb,MG.n),rec=MG.n>pb&&MG.n>0;p[key]=best;
      const thr=slim?[8,16,26]:[10,20,30],stars=thr.filter(x=>MG.n>=x).length,mk=slim?'slim':'vrij',prev=md.s[mk]||0,gain=Math.max(0,stars-prev);if(gain){md.s[mk]=stars;p.bonus=(p.bonus||0)+gain}save();
      const E=$('#miniEnd');E.hidden=false;
      E.innerHTML=`<div class="mstars">${[1,2,3].map(i=>`<span class="${i<=stars?'on':''}">★</span>`).join('')}</div><b id="miniEndT">${slim?`${MG.right} goed, ${MG.n} punten!`:`Je ving ${MG.n} ${MG.n===1?'vliegje':'vliegjes'}!`}</b><p class="small" id="miniEndP">${rec?'Nieuw record!':`Je record is ${best}.`}${gain?` Je vangt ${gain} ${vl(gain)}.`:''}${stars<3?` Nog ${thr[stars]-MG.n} voor ${stars+1} ${stars+1===1?'ster':'sterren'}.`:' Alle sterren gehaald!'}</p><p class="small">Dagdoel: ${Math.min(md.c,MINI_GOAL)} van ${MINI_GOAL} vliegjes${md.c>=MINI_GOAL?' (gehaald)':''}</p><div class="mbtns"><button class="big sun" id="miniAgain">Nog een keer</button><button class="big ghost" id="miniDone">Klaar</button></div>`;
      $('#miniDone').onclick=closeMini;$('#miniAgain').onclick=()=>{sTap();startMini(mk)};if(rec||stars)sGood()}},1000)}
function closeMini(){if(MG){clearInterval(MG.timer);MG=null}$('#miniField').innerHTML='';$('#mini').classList.remove('on');try{R.home()}catch(e){}}
$('#miniX').onclick=closeMini;$('#miniBtn').onclick=()=>{sTap();openMini()};$('#miniDone').onclick=closeMini;
$('#path').addEventListener('click',e=>{const ch=e.target.closest('.chest');if(ch){sTap();const p=P(),left=10-(routeCount(p)%10),sy=$('#frogSay');ch.classList.remove('wig');void ch.getBoundingClientRect();ch.classList.add('wig');if(sy){sy.textContent=`In de kist zit een verrassing: een spulletje voor je kikker of 10 vliegjes. Nog ${left} ${left===1?'sprong':'sprongen'}!`;sy.classList.add('show');clearTimeout(sy._t);sy._t=setTimeout(()=>sy.classList.remove('show'),5200)}try{SFX.munt()}catch(x){}return}if(e.target.closest('.pfrogtap')){sTap();openKast()}});$('#path').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('.pfrogtap')){e.preventDefault();sTap();openKast()}});$('#starChip').style.cursor='pointer';$('#starChip').onclick=()=>{sTap();openKast()};

{const wbx=$('#wishBar');if(wbx)wbx.addEventListener('click',e=>{const b=e.target.closest('[data-wish]');if(!b)return;sTap();kastView='album';kastTheme=null;kastSel=b.dataset.wish;openKast()})}
{const lk=$('#locks');if(lk)lk.addEventListener('click',e=>{const b=e.target.closest('[data-first]');if(!b)return;sTap();const a=b.dataset.first,pp=P();if(a==='spellen'){if(pp&&pp.gamesAfter&&!roundsToday(pp)){toast('Eerst je sprong van vandaag, dan gaan de spellen open.');return}window.TKStat&&TKStat.event('spellen');return window.TKGames&&TKGames.open()}if(a==='verhaal'){const v=verhaalNext(pp);return openVerhaal(v.id)}})}
$('#tiles').addEventListener('click',e=>{const b=e.target.closest('.tile');if(!b||b.disabled)return;sTap();const a=b.dataset.act;if(a==='kast')return openKast();if(a==='klas')return openKlas();if(a==='uitleg')return openUitlegList();if(a==='verhaal')return openVerhaal(b.dataset.id);if(a==='spellen'){if(P().gamesAfter&&!roundsToday(P())){toast('Eerst je sprong van vandaag, dan gaan de spellen open.');return}window.TKStat&&TKStat.event('spellen');return window.TKGames&&TKGames.open()}if(a==='verkeer'){window.TKStat&&TKStat.event('verkeer');return window.TKVerkeer&&TKVerkeer.open()}if(a==='themaLock')return toast('Het maandthema is voor leden. Vraag je ouder.');if(a==='proef'){const TV=toetsOf(P());$('#proefTxt').innerHTML=`<span class="pf"><i class="pfi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 9a3 3 0 1 1 4 2.8c-.7.4-1 .9-1 1.7M12 17.5v.1"/><circle cx="12" cy="12" r="9.5"/></svg></i><span><b>${TV.r+TV.t+(TV.lang*5)+TV.kort} vragen</b> in de vorm van ${P().toets?'de '+esc(TV.n):'de doorstroomtoets'}</span></span><span class="pf"><i class="pfi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2.5h4"/></svg></i><span><b>${TV.min} minuten</b> ${TV.adapt?'De vragen worden moeilijker of makkelijker, net als bij Route 8':'zoals bij de echte toets'}</span></span><span class="pf"><i class="pfi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><span><b>Uitslag aan het eind</b> zie je hoe het ging</span></span><span class="pfn">Zoek een rustige plek.</span>`;$('#proefModal').classList.add('on');return}start(a)});
$('#proefGo').onclick=()=>{$('#proefModal').classList.remove('on');start('proef')};
$('#proefCancel').onclick=()=>$('#proefModal').classList.remove('on');
const fnv=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')};
// aanmoediging met een echte stem (bestanden uit de stemmenmaker). Staat geluid uit of bestaat het bestand nog niet, dan blijft het stil.
const CHEERS={"goed": ["Lekker bezig!", "Top gedaan!", "Yes, dat is goed!", "Wat een kanjer!", "Zo mag ik het zien!", "Knap hoor!", "Goed zo, nog eentje!"], "reeks": ["Wat een mooie reeks!", "Je bent op dreef!", "Niet te stoppen!"], "hint": ["Goed gedaan, de hint hielp.", "Zie je wel, het lukt je."], "fout": ["Bijna, probeer het nog eens.", "Geen zorgen, daar leer je van.", "Rustig kijken, je kunt het."], "klaar": ["Klaar! Goed gedaan.", "Wat een mooie sprong vandaag!"], "spel": ["Klaar? Daar gaan we!", "Spring maar mee!", "Kwaak! Daar ga je."], "record": ["Een nieuw record! Wauw!", "Dat is je beste ooit!"]};
let cheerAt=0;
function cheer(kind,kans=1){if(!S.settings.sound||S.settings.voice===false||Math.random()>kans||Date.now()-cheerAt<5000)return;const l=CHEERS[kind];if(!l)return;const t=l[Math.floor(Math.random()*l.length)],h=fnv(t);if(!AUD.has(h))return;cheerAt=Date.now();try{const a=new Audio('../audio/'+h+'.mp3');a.volume=.9*volF();a.play().catch(()=>{})}catch(e){}}
let AUD=new Set(),audEl=null;fetch('../audio/index.json').then(r=>r.ok?r.json():[]).then(a=>{AUD=new Set(a)}).catch(()=>{});
function speakSegs(segs){try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}if(audEl){audEl.pause();audEl=null}
  let i=0;const nextSeg=()=>{if(i>=segs.length)return;const s=segs[i++];const h=fnv(s);
    if(AUD.has(h)){audEl=new Audio('../audio/'+h+'.mp3');audEl.volume=Math.min(1,.9*volF());audEl.onended=nextSeg;audEl.onerror=()=>{tts(s,nextSeg)};audEl.play().catch(()=>tts(s,nextSeg))}else tts(s,nextSeg)};
  nextSeg()}
window.TKVoice=()=>{try{const vs=speechSynthesis.getVoices().filter(v=>/^nl/i.test(v.lang));if(!vs.length)return null;const sc=v=>(/natural|neural|online|premium|enhanced|verbeterd/i.test(v.name)?8:0)+(/google|siri|microsoft/i.test(v.name)?3:0)+(/nl[-_]NL/i.test(v.lang)?2:0)+(v.localService?0:1);return vs.sort((a,b)=>sc(b)-sc(a))[0]}catch(e){return null}};try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}catch(e){}
function tts(txt,done){try{const ss=window.speechSynthesis;const u=new SpeechSynthesisUtterance(txt.replace(/\.\.\./g,' puntje puntje puntje '));u.lang='nl-NL';u.rate=.92;u.volume=volF();const v=TKVoice();if(v)u.voice=v;u.onend=done;ss.speak(u)}catch(e){done&&done()}}
function speak(){const it=Q&&Q.items[Q.i];if(!it)return;const segs=[];if(it.passage)segs.push(it.passage.t+'. '+it.passage.p);segs.push(it.q);if(!it.type&&!it.oh&&!it.kind)it.o.forEach(o=>segs.push(o));speakSegs(segs)}
const staticTexts=()=>{const out=[];Object.values(CHEERS).forEach(l=>l.forEach(t=>out.push(t)));Object.values(TKC.themas||{}).forEach(th=>th.teksten.forEach(l=>{out.push(l.t+'. '+l.p);l.q.forEach(q=>{out.push(q[1]);q[2].forEach(o=>out.push(o))})}));LEZEN.forEach(l=>{out.push(l.t+'. '+l.p);l.q.forEach(q=>{out.push(q[1]);q[2].forEach(o=>out.push(o))})});TAAL.forEach(q=>{out.push(q[1]);q[2].forEach(o=>out.push(o))});for(const k in UITLEG){const u=UITLEG[k];out.push(u.kort);u.stappen.forEach(s=>out.push(s));out.push(u.voorbeeld.q);out.push(u.voorbeeld.u)}VERHALEN.forEach(v=>{out.push(v.titel);v.tekst.forEach(x=>out.push(x))});try{(window.TKGames&&TKGames.words?TKGames.words():[]).forEach(w=>out.push(w))}catch(e){}const m={};out.forEach(s=>{if(s&&s.length<4000)m[fnv(s)]=s});return m};
let timerH=null;
function start(sub){
  const items=makeRound(sub);if(!items.length)return;$('#v-quiz').classList.remove('kerst');
  window.TKStat&&TKStat.event('start_'+sub);
  Q={sub,items,i:0,res:[],t0:Date.now(),qt:Date.now(),fast:0,exam:sub==='proef',tries:0,adapt:sub==='proef'&&toetsOf(P()).adapt};
  clearInterval(timerH);$('#timer').style.display='none';
  if(Q.exam&&S.settings.proefKlok!==false){Q.end=Date.now()+toetsOf(P()).min*60000;$('#timer').style.display='inline-flex';const tick=()=>{if(!Q||!Q.exam){clearInterval(timerH);return}const left=Math.max(0,Q.end-Date.now());$('#timer').textContent=String(Math.floor(left/60000)).padStart(2,'0')+':'+String(Math.floor(left/1000)%60).padStart(2,'0');$('#timer').classList.toggle('low',left<300000);if(!left){clearInterval(timerH);finish()}};tick();timerH=setInterval(tick,1000)}
  show('quiz');renderQ();
}
function kikkerPauze(){const t0=Date.now();const o=document.createElement('div');o.className='kpauze';o.setAttribute('role','dialog');o.setAttribute('aria-label','Kikkerpauze');o.innerHTML=`<div class="kpbox"><div class="kpfrog">${frog(P().c,120,'blij',P().outfit||'')}</div><h3>Kikkerpauze</h3><p>Je bent op de helft. Adem rustig mee met de kikker: in als hij groot wordt, uit als hij klein wordt.</p><p class="small">De klok staat stil.</p><button class="big" id="kpGo">Ik ga verder</button></div>`;document.body.appendChild(o);const go=()=>{if(Q&&Q.end)Q.end+=Date.now()-t0;o.remove();renderQ()};o.querySelector('#kpGo').onclick=go;setTimeout(()=>{const b=o.querySelector('#kpGo');b&&b.focus()},50)}
function renderQ(){
  if(Q.exam&&!Q.pauzed&&Q.i===Math.floor(Q.items.length/2)){Q.pauzed=1;return kikkerPauze()}
  const it=Q.items[Q.i];Q.tries=0;clearTimeout(Q.hintT);
  $('#dots').innerHTML=Q.items.length>20?`<span class="prog num">Vraag ${Q.i+1} van ${Q.items.length}</span><span class="pbar"><i style="width:${Q.i/Q.items.length*100}%"></i></span>`:Q.items.map((_,i)=>`<i class="${i<Q.i?(Q.exam?'ok':Q.res[i]?'ok':'no'):i===Q.i?'cur':''}"></i>`).join('');
  $('#qTag').textContent=it.sub==='lezen'?'Lezen':(SUBNAME[it.sub]||'')+' · '+(SKILLNAME[it.skill]||'');
  $('#qPassage').innerHTML=it.passage?`<div class="passage${it.passage.lang?' long':''}"><b>${esc(it.passage.t)}</b><br>${esc(it.passage.p).replace(/\n\n/g,'<br><br>')}</div>`:'';
  $('#qText').textContent=it.q;
  {const pe=document.querySelector('#qPassage .passage');if(pe){const fit=()=>{const big=pe.scrollHeight>pe.clientHeight+12||pe.classList.contains('open');let b=$('#pMore');if(!big){b&&b.remove();pe.classList.remove('clip');return}if(!b){b=document.createElement('button');b.id='pMore';b.type='button';b.className='pmore';pe.after(b);b.onclick=()=>{Q.passOpen=!pe.classList.contains('open');pe.classList.toggle('open',Q.passOpen);pe.classList.toggle('clip',!Q.passOpen);b.textContent=Q.passOpen?'Tekst inklappen':'Lees de hele tekst';if(!Q.passOpen)pe.scrollIntoView({block:'start',behavior:'smooth'})}}pe.classList.toggle('open',!!Q.passOpen);pe.classList.toggle('clip',!Q.passOpen);b.textContent=Q.passOpen?'Tekst inklappen':'Lees de hele tekst'};if(Q.passKey!==it.passage.t){Q.passKey=it.passage.t;Q.passOpen=false}fit()}}
  if(it.svg)$('#qPassage').insertAdjacentHTML('beforeend',`<div class="qfig" role="img" aria-label="${esc(it.alt||'Plaatje bij de vraag')}">${it.svg}</div>`);
  if(it.kind){renderKind(it)}else if(it.type){
    const u=unitOf(it.a);
    $('#opts').innerHTML=`<form class="typeq" id="typeForm"><label class="sr" for="typeIn">Jouw antwoord</label><div class="typerow">${/^€/.test(it.a)?'<span class="unit">€</span>':''}<input id="typeIn" class="t num" inputmode="decimal" autocomplete="off" placeholder="Typ je antwoord">${u?`<span class="unit">${esc(u)}</span>`:''}</div><button class="big" type="submit">Controleer</button><button class="ghost" type="button" id="toChoice">Liever kiezen uit 4 antwoorden</button></form>`;
    setTimeout(()=>{const i=$('#typeIn');if(i)i.focus()},60);
  }else{
    $('#opts').innerHTML=it.o.map((o,i)=>`<button class="opt${it.oh?' img':''}" data-v="${esc(o)}"><span class="k">${'ABCD'[i]}</span><span>${it.oh?it.oh[i]:esc(o)}</span></button>`).join('');
  }
  $('#fb').className='fb';$('#nextBtn').style.display='none';$('#uitlegBtn').style.display='none';Q.qt=Date.now();Q.locked=false;
  try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}if(audEl){audEl.pause();audEl=null}
  if(P()&&(P().voorlezen||it.read))setTimeout(speak,250);
}
$('#opts').addEventListener('submit',e=>{e.preventDefault();const v=$('#typeIn').value.trim();if(!v)return;const it=Q.items[Q.i];answer(Math.abs(normNum(v)-normNum(it.a))<1e-6,v,null)});
$('#opts').addEventListener('click',e=>{
  if(e.target.id==='toChoice'){Q.items[Q.i].type=false;renderQ();return}
  const b=e.target.closest('.opt');if(!b||Q.locked||b.disabled)return;
  answer(b.dataset.v===Q.items[Q.i].a,b.dataset.v,b);
});
const HINT_WAIT=8000;
function hintFor(it){const u=UITLEG[it.skill];if(u)return u.stappen[0];return (it.u||'').split('. ')[0]+'.'}
function answer(ok,given,btn){
  if(!window._f3l){window._f3l=1;try{const s=document.createElement('script');s.type='module';s.src='../frog3d.js';document.head.append(s)}catch(e){}}
  const it=Q.items[Q.i];const p=P();clearTimeout(Q.hintT);
  const ms=Date.now()-Q.qt;
  if(Q.tries===0){
    const fast=ms<(it.passage?6000:2500);Q.fast=fast?Q.fast+1:0;Q.ff=Q.ff||[];Q.ff[Q.i]=Q.fast>=3;Q.res[Q.i]=ok;Q.wr=ok?0:(Q.wr||0)+1;
    p.log.push({t:Date.now(),sub:it.sub,skill:it.skill,ok,ms:Math.min(ms,120000),fast,q:it.q.slice(0,90),g:String(given).slice(0,40),a:it.a,tafel:it.tafel});
    if(!Q.exam)qLog(it,ok,ms,fast);
    if(p.log.length>2000){const cut=p.log.length-2000;p.log=p.log.slice(cut);p.sl=Math.max(0,(p.sl||0)-cut)}
    // herhalen op het juiste moment (1, 3, 7 dagen)
    p.srs=p.srs||{};const key=it.passage||TAAL.some(t=>t[1]===it.q)||TKC.plannen.some(t=>t[1]===it.q)?'b:'+it.q+'\u0001'+(it.a||''):'g:'+it.skill;
    if(!ok)p.srs[key]={k:key,skill:it.skill,sub:it.sub,q:key[0]==='b'?key.slice(2):null,due:Date.now()+864e5,step:0};
    else if(it.srs&&p.srs[it.srs]){const s=p.srs[it.srs];s.step++;if(s.step>=3)delete p.srs[it.srs];else s.due=Date.now()+[1,3,7][s.step]*864e5}
    const lvr=Q.exam||it.alt?null:skUpdate(p,it,ok,fast);
    if(lvr==='up')setTimeout(()=>toast('Dit gaat goed! Het wordt een beetje moeilijker.'),400);
    if(lvr==='down'){const aq=altQ(p,it);if(aq)Q.items.splice(Q.i+1,0,aq)}
    if(Q.wr>=3&&!Q.exam&&!Q.adapt&&Q.sub!=='instap'){Q.calm=1;const nx=Q.items[Q.i+1];if(!it.alt&&!(nx&&nx.alt)){const aq=altQ(p,it);if(aq)Q.items.splice(Q.i+1,0,aq)}}
    save();
  }
  if(Q.adapt){const nx=Q.items[Q.i+1];if(nx&&nx.sub==='rekenen'){const adv=REKEN.filter(k=>!BASIC.includes(k));Q.items[Q.i+1]={...rekenQ(null,ok?pick(adv):pick(BASIC)),type:false}}}
  if(Q.exam){Q.locked=true;sTap();setTimeout(()=>{if(Q&&Q.exam)next()},180);return}
  // eerste fout: hint en nog een kans
  if(!ok&&Q.tries===0&&!Q.ff[Q.i]){
    Q.tries=1;sBad();buzz(30);
    if(btn){btn.classList.add('no');btn.disabled=true}else if($('#typeIn')){const i=$('#typeIn');i.classList.add('shake');i.select()}
    $('#fbFrog').innerHTML=frog(p.c,52,'oei',p.outfit||'');fkAnim('#fbFrog',false);$('#fbT').textContent='Nog niet';$('#fbP').textContent='Kijk rustig nog eens. Zo meteen komt er een hint.';$('#fb').className='fb on hint wait';
    {const qi=Q.i;Q.hintT=setTimeout(()=>{if(!Q||Q.locked||Q.i!==qi||Q.tries!==1)return;const mh=it.mis&&it.mis[String(given)];$('#fbP').textContent=mh?mh:'Hint: '+hintFor(it);if(mh){p.misN=(p.misN||0)+1;save()}$('#fb').classList.remove('wait')},HINT_WAIT)}
    return;
  }
  Q.locked=true;
  if(Q.tries===1){const l=p.log[p.log.length-1];if(l&&!l.ok&&l.r==null){l.r=ok?1:0;save()}}
  if(btn||!it.type)document.querySelectorAll('.opt').forEach(x=>{if(x.dataset.v===it.a)x.classList.add('ok');else if(x===btn)x.classList.add('no');else x.classList.add('dim')});
  else if($('#typeIn')){const i=$('#typeIn');i.disabled=true;i.classList.add(ok?'okin':'noin')}
  if(it.kind)$('#opts').querySelectorAll('button').forEach(b=>b.disabled=true);
  const firstOk=Q.res[Q.i];
  if(ok){sGood();if(firstOk&&++kwN%3===0)kwaakSample();buzz(15);cheer(combo>=4?'reeks':(firstOk?'goed':'hint'),firstOk?.3:.6)}else{sBad();buzz([30,40,30]);cheer('fout',.25)}
  $('#fbFrog').innerHTML=frog(p.c,52,ok?'blij':'oei',p.outfit||'');fkAnim('#fbFrog',ok);
  $('#fbT').textContent=ok?(firstOk?pick(['Goed zo!','Top gedaan!','Yes, goed!','Lekker bezig!']):'Goed, met de hint gelukt.'):((()=>{const g=parseFloat(String(given).replace(',','.')),r=parseFloat(String(it.a).replace(/[^0-9,.\-]/g,'').replace(',','.'));return isFinite(g)&&isFinite(r)&&r!==0&&Math.abs(g-r)/Math.abs(r)<=.1})()?'Bijna! Zo zit het:':'Nog niet. Zo zit het:');
  $('#fbP').textContent=(ok?'':(it.type?`Het antwoord is ${it.a}. `:'')+it.u)+(Q.fast>=3?(ok?'':' ')+'Lees rustig: snel klikken geeft geen sterren.':'');
  if(Q.fast>=3&&ok)$('#fbT').textContent='Goed, maar rustig aan.';
  $('#fb').className='fb on '+(ok?'good':'bad');
  document.querySelectorAll('#dots i')[Q.i]&&(document.querySelectorAll('#dots i')[Q.i].className=firstOk?'ok':'no');
  $('#uitlegBtn').style.display=(!ok&&UITLEG[it.skill])?'flex':'none';
  $('#nextBtn').textContent=Q.i===Q.items.length-1?'Klaar!':'Verder';$('#nextBtn').style.display='flex';
  $('#nextBtn').focus({preventScroll:true});
}
function next(){sTap();if(Q.calm&&Q.i<Q.items.length-1){Q.calm=0;Q.wr=0;rustPauze(step);return}step()}
function step(){if(Q.i<Q.items.length-1){Q.i++;const it=Q.items[Q.i];renderQ();if(it.voordoen&&!it.vdShown){it.vdShown=true;openVoordoen(it.voordoen,()=>{})}}else finish()}
function rustPauze(done){const p=P();const o=document.createElement('div');o.className='kpauze';o.setAttribute('role','dialog');o.setAttribute('aria-label','Even rust');o.innerHTML=`<div class="kpbox"><div class="kpfrog">${frog(p.c,120,'blij',p.outfit||'')}</div><h3>Even rust</h3><p>Drie lastige vragen op rij. Dat hoort erbij als je iets nieuws leert.</p><p>Adem rustig mee met de kikker. Daarna komt er een makkelijkere vraag.</p><button class="big" id="rpGo">Ik ga verder</button></div>`;document.body.appendChild(o);o.querySelector('#rpGo').onclick=()=>{o.remove();done()};setTimeout(()=>{const b=o.querySelector('#rpGo');b&&b.focus()},50)}
$('#nextBtn').onclick=next;
$('#uitlegBtn').onclick=()=>{const it=Q&&Q.items[Q.i];if(it)openUitleg(it.skill,true)};
$('#speakBtn').onclick=()=>{sTap();speak()};
/* Afhaken: een ronde, toets of opdracht die je start en weer wegdrukt. Dat is geen fout. Het wordt apart bewaard (p.afk),
   telt niet mee in het percentage goed, en komt als eigen signaal terug bij ouders en leraren. */
function afhaken(){try{
  if(!Q||Q.afkDone||Q.finished||!Q.items||!Q.res)return;
  const tot=Q.items.length,done=Q.res.filter(r=>r!==undefined).length;
  if(done>=tot)return;
  const p=P();if(!p)return;Q.afkDone=1;
  const cur=Q.items[Q.i]||{};
  (p.afk=p.afk||[]).push({t:Date.now(),kind:Q.exam?'proeftoets':Q.sub==='instap'?'instaptoets':'ronde',sub:(Q.sub&&Q.sub!=='instap'?Q.sub:cur.sub)||'',skill:cur.skill||'',done,tot,secs:Math.round((Date.now()-(Q.t0||Date.now()))/1000)});
  if(p.afk.length>200){const cut=p.afk.length-200;p.afk=p.afk.slice(cut);p.sk=Math.max(0,(p.sk||0)-cut)}
  save();syncKid(p);
}catch(e){}}
addEventListener('pagehide',()=>{if(Q)afhaken()});
function askStop(exam,go){const old=document.getElementById('stopAsk');if(old)old.remove();const d=document.createElement('div');d.id='stopAsk';d.setAttribute('role','alertdialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','saT');
d.innerHTML=`<div class="sa-card"><div class="sa-ic" aria-hidden="true">${frog(P()?P().c:'#17964A',72,'blij','')}</div><h2 id="saT">Let op, je voortgang gaat weg</h2><p>${exam?'Je uitslag van deze proeftoets gaat verloren.':'Je sterren en je score van deze ronde gaan verloren.'} Je kunt de ronde niet hervatten. De vragen die je al deed, tellen wel mee voor je oefenniveau.</p><div class="sa-b"><button type="button" class="sa-go" id="saGo">Doorgaan met oefenen</button><button type="button" class="sa-stop" id="saStop">Toch stoppen</button></div></div>`;
document.body.appendChild(d);const close=()=>{d.remove();document.removeEventListener('keydown',kd)};const kd=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',kd);
$('#saGo').onclick=close;$('#saStop').onclick=()=>{close();go()};$('#saGo').focus()}
$('#qClose').onclick=()=>{sTap();const out=()=>{clearInterval(timerH);Q=null;show('home')};if(Q&&!Q.fin&&(Q.i>0||(Q.res||[]).some(r=>r===true||r===false))){askStop(!!Q.exam,out);return}out()};
addEventListener('beforeunload',e=>{if(Q&&!Q.fin&&(Q.i>0||(Q.res||[]).some(r=>r===true||r===false))){e.preventDefault();e.returnValue=''}});
function finish(){
  if(Q)Q.fin=1;
  if(Q)Q.finished=1;
  window.TKStat&&TKStat.event(Q&&Q.exam?'proef_done':Q&&Q.sub==='instap'?'instap_done':'round_done');window.TKStat&&Q&&TKStat.event('klaar_'+Q.sub);
  {const mb=$('#miniBtn');if(mb)mb.style.display=(Q&&(Q.exam||Q.sub==='instap'))?'none':''}
  clearInterval(timerH);$('#timer').style.display='none';
  const p=P();const tot=Q.items.length;
  const n=Q.res.filter((r,i)=>r&&!(Q.ff&&Q.ff[i])).length;
  const pct=n/Math.max(1,tot);const st=pct>=.9?3:pct>=.7?2:pct>=.4?1:0;
  p.rounds.push({t:Date.now(),sub:Q.sub,n,tot,stars:st,secs:Math.round((Date.now()-Q.t0)/1000),...(Q.kerst?{kerst:1}:{})});
  try{const ds=new Set(p.rounds.map(r=>new Date(r.t).toDateString())),nr=p.rounds.length;if(window.TKStat){if([1,3,10].includes(nr))TKStat.event('ronde_nr_'+nr);if([2,3,7].includes(ds.size)&&ds.size!==(window.__lastDs||0)&&!p._dsSent?.includes(ds.size)){TKStat.event('dag_'+ds.size);(p._dsSent=p._dsSent||[]).push(ds.size)}}}catch(e){}
  $('#resExtra').innerHTML='';
  if(Q.kerst)kerstDone(p,Q.kerst,n);
  if(Q.sub==='instap'){p.instapDone=true;const lv=levelOf(p);$('#resExtra').innerHTML=`<div class="panel resbox"><b>We weten nu waar je staat.</b><p>${lv===1?'We beginnen rustig en bouwen het stap voor stap op.':lv===2?'Je zit op een mooi niveau. We gaan je uitdagen.':'Sterk! Je krijgt meteen de pittige vragen.'}</p></div>`+(ME?'':`<div class="panel resbox ouderbox"><b>Laat het zien aan papa of mama</b><p>Met een gratis ouder-account krijgen zij elke zondag een overzicht van wat je oefent, met een tip om thuis te helpen.</p><button class="btn2 dark" id="toOuder">Voor je ouder: account maken</button></div>`);setTimeout(()=>{const b=$('#toOuder');if(b)b.onclick=()=>{window.__gateTab='account';openGate()}},0)}
  else if(!ME&&!Q.exam&&(p.rounds.length===1||p.rounds.length===3)){$('#resExtra').innerHTML=`<div class="panel resbox ouderbox"><b>Laat het zien aan papa of mama</b><p>Met een gratis ouderaccount zien zij elke zondag wat je hebt geoefend, met een tip om thuis te helpen. Stuur ze een berichtje, dan maken zij het account op hun eigen telefoon.</p><button class="big sun" id="toOuderSend" style="width:100%;margin:10px 0 0">Stuur naar papa of mama</button><button class="ghost" id="toOuder" style="margin-top:8px">Ik ben papa of mama: account maken</button></div>`;setTimeout(()=>{const b=$('#toOuder');if(b)b.onclick=()=>{authMode='register';window.__gateTab='account';openGate()};const s=$('#toOuderSend');if(s)s.onclick=async()=>{const url='https://toetskikker.nl/app/#account-maken',txt='Ik oefen voor de doorstroomtoets met Toetskikker, zonder reclame. Maak een gratis ouderaccount, dan zie je wat ik geoefend heb: '+url;try{if(navigator.share){await navigator.share({title:'Toetskikker',text:txt});return}}catch(e){if(e&&e.name==='AbortError')return}window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank','noopener')}},0)}
  if(Q.exam){
    const by={};Q.items.forEach((it,i)=>{const s=it.sub;(by[s]=by[s]||{n:0,ok:0});by[s].n++;if(Q.res[i])by[s].ok++});
    const sc={};for(const s in by)sc[s]=Math.round(by[s].ok/by[s].n*100);
    const bySk={};Q.items.forEach((it,i)=>{const k=it.skill;if(!k)return;(bySk[k]=bySk[k]||{n:0,ok:0});bySk[k].n++;if(Q.res[i])bySk[k].ok++});
    const weak=Object.keys(bySk).filter(k=>bySk[k].ok<bySk[k].n&&SKILLNAME[k]).sort((x,y)=>(bySk[y].n-bySk[y].ok)-(bySk[x].n-bySk[x].ok)).slice(0,3);
    const prev=(p.proef||[]).slice(-1)[0];
    (p.proef=p.proef||[]).push({t:Date.now(),sc,n,tot,weak});
    const dl=s=>{if(!prev||prev.sc[s]==null||sc[s]==null)return'';const d=sc[s]-prev.sc[s];return d?` <span class="pdelta ${d>0?'up':'dn'}">${d>0?'+':''}${d}</span>`:''};
    const ind=v=>v>=80?'2F/1S in zicht':v>=60?'Op weg naar 2F/1S':'Eerst 1F stevig maken';
    $('#resExtra').innerHTML=`<div class="panel resbox"><b>Jouw proeftoets per onderdeel</b>${['rekenen','taal','lezen'].map(s=>`<div class="row"><span>${SUBNAME[s]}</span><div class="meter"><i class="${cls(sc[s])}" style="width:${sc[s]||0}%"></i></div><em class="num">${sc[s]??0}%${dl(s)}</em></div><div class="small" style="margin:-4px 0 6px">${ind(sc[s]||0)}</div>`).join('')}${prev?'<p class="small">Het getal in kleur is het verschil met je vorige proeftoets.</p>':''}<p class="small">Dit is een indicatie, geen echte toetsuitslag. 1F is het basisniveau, 2F en 1S het streefniveau voor groep 8.</p><div class="printhead"><b>Toetskikker · proeftoets ${esc(toetsOf(p).n)}</b><br>${esc(p.name)} · groep ${esc(p.groep)} · ${new Date().toLocaleDateString('nl-NL',{day:'numeric',month:'long',year:'numeric'})}</div><button class="btn2" id="resPrint" style="margin-top:10px">Print het rapport of bewaar als pdf</button></div>`+(weak.length?`<div class="panel resbox"><b>Hier win je de meeste punten</b><p class="small">Deze onderdelen gingen het vaakst mis. Oefen er één, dan gaat je volgende proeftoets beter.</p><div class="pweak">${weak.map(k=>`<button class="btn2" data-pw="${k}">${esc(SKILLNAME[k])} <span class="num">${bySk[k].ok} van ${bySk[k].n}</span></button>`).join('')}</div></div>`:'<div class="panel resbox"><b>Alles goed</b><p>Je had geen enkel onderdeel fout. Knap gedaan.</p></div>');
    setTimeout(()=>document.querySelectorAll('[data-pw]').forEach(b=>b.onclick=()=>{const pp=P();if(roundsToday(pp)>=limitFor(pp)&&!(S.settings.freeAfter&&hasPass(pp))){toast('Je hebt vandaag genoeg geoefend. Morgen weer.');return}start('skill:'+b.dataset.pw)}),60);
  }
  if(Q.sub==='tafels'&&!tafelWeak(p).length&&!p.diploma){p.diploma=Date.now();setTimeout(()=>openDiploma(p),900)}
  save();
  $('#resFrog').innerHTML=frog(p.c,120,pct>=.4?'blij':'oei',p.outfit||'');fkAnim('#resFrog',pct>=.4,350);{const el=$('#resFrog');if(window.Frog3D&&!matchMedia('(prefers-reduced-motion: reduce)').matches){try{window._rf&&_rf.destroy();el.style.cssText='display:block;width:170px;height:170px;margin:0 auto';const f=Frog3D.mount(el,{color:p.c,acc:p.outfit==='pet'?'pet':'',onTap:()=>SFX.kwaak()});window._rf=f;if(f)setTimeout(()=>pct>=.7?(f.cheer(),SFX.level()):pct>=.4?f.wave():f.oops(),900);else el.style.cssText='display:grid;place-items:center'}catch(e){}}}
  $('#resT').textContent=Q.exam?'Proeftoets klaar!':st===3?'Super sprong!':st===2?'Mooi gedaan!':st===1?'Een goed begin!':'Knap dat je het probeert.';
  $('#resScore').textContent=n+' / '+tot;
  $('#resStars').innerHTML=[0,1,2].map(i=>`<span style="color:var(--line)">${star(i<st).replace('<svg ',`<svg style="animation-delay:${i*.18}s" `)}</span>`).join('');
  const rt=roundsToday(p);
  $('#resP').textContent=Q.exam?'Bekijk hieronder waar je staat.':rt>=limitFor(p)?'Dat was je laatste sprong voor vandaag. Morgen kun je weer verder.':'Je kikker springt een blaadje verder.';
  st>=3?SFX.level():[0,1,2].slice(0,st).forEach(i=>setTimeout(SFX.munt,i*180));
  if(!Q.exam&&Q.sub!=='instap'){const perfect=n===tot&&tot>=5;const mins=Math.max(1,Math.round((Date.now()-Q.t0)/60000));$('#resExtra').insertAdjacentHTML('afterbegin',`${perfect?'<div class="perfect">Perfecte sprong! Alles in één keer goed.</div>':''}<div class="rstats"><div><b class="num">${Math.round(pct*100)}%</b><span>goed</span></div><div><b class="num">${mins}</b><span>${mins===1?'minuut':'minuten'}</span></div><div><b class="num">${streakOf(p)}</b><span>${streakOf(p)===1?'dag':'dagen'} op rij</span></div></div>`+resGame(p)+questCard(p).replace('pcard quests','pcard quests rq').replace('<small>',weekRow(p)+'<small>'));resGameBind(p);if(perfect||st>=3)setTimeout(()=>party(perfect?90:50),500);afterRound(p)}
  {const again=$('#againBtn'),mini=$('#miniBtn'),home=$('#resHome');const canAgain=!Q.exam&&Q.sub!=='instap'&&roundsToday(p)<limitFor(p);const lastSub=Q.sub;
   const lastig=canAgain&&pct<.6&&Q.sub!=='fout'&&(srsDue(p).length||(p.log||[]).slice(-300).filter(x=>!x.ok).length>=3);
   if(again){again.style.display=canAgain?'':'none';again.textContent=lastig?'Oefen je lastige vragen':'Nog een ronde';again.onclick=()=>{sTap();start(lastig?'fout':lastSub)}}
   if(home)home.className=canAgain?'ghost resalt':'big';if(mini)mini.className='ghost resalt'}
  Q=null;show('res');syncKid(p);
}
/* uitleg */
function openUitlegList(){
  const groups={rekenen:[],taal:[],lezen:[]};const p=P();
  for(const k in UITLEG){const u=UITLEG[k];if(groups[u.sub])groups[u.sub].push(k);else if((u.sub==='tafels'&&owns(p,'tafels'))||(u.sub==='brugklas'&&owns(p,'brugklas'))){(groups[u.sub]=groups[u.sub]||[]).push(k)}}
  $('#uxBody').innerHTML=`<h3>Uitleg</h3><p class="small">Kies wat je wilt leren.</p>`+Object.entries(groups).map(([g,ks])=>ks.length?`<h4 class="ug ${g}">${SUBNAME[g]}</h4><div class="uxlist">${ks.map(k=>`<button class="uxitem" data-k="${k}">${esc(UITLEG[k].titel)}</button>`).join('')}</div>`:'').join('');
  uxMode='list';$('#uxModal').classList.add('on');$('#uxModal').scrollTop=0;
}
let uxMode='list',uxQuiz=false;
function openUitleg(k,fromQuiz){uxQuiz=!!fromQuiz;
  const u=UITLEG[k];if(!u)return;const p=P();const v=u.voorbeeld;const extra=owns(p,'uitleg');
  let worked='';
  if(extra){const ex=[];for(let i=0;i<3;i++){const q=skillQ(k);if(q)ex.push(q)}worked=`<h4>Voorgedaan</h4>${ex.map(q=>`<div class="worked"><b>${esc(q.q)}</b><div>Antwoord: <b>${esc(q.a)}</b></div><div class="small">${esc(q.u)}</div></div>`).join('')}`}
  $('#uxBody').innerHTML=`<span class="ug ${u.sub}">${esc(SUBNAME[u.sub]||'Uitleg')}</span><h3>${esc(u.titel)}</h3><p class="lead2">${esc(u.kort)}</p><ol class="steps">${u.stappen.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
   <h4>Probeer het zelf</h4><div class="worked"><b>${esc(v.q)}</b><div class="uxopts">${shuf(v.o).map(o=>`<button class="opt small-opt" data-ux="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="small" id="uxFb"></div></div>${worked}
   ${extra?'':'<p class="small">Leden zien bij elk onderdeel nog 3 voorgedane sommen.</p>'}
   ${fromQuiz?'<button class="big" id="uxClose2">Terug naar de vraag</button>':`<button class="big" id="uxPractice" data-k="${k}">Oefen dit (8 vragen)</button>`}`;
  uxMode='detail';$('#uxModal').classList.add('on');$('#uxModal').scrollTop=0;
  $('#uxBody').querySelectorAll('[data-ux]').forEach(b=>b.onclick=()=>{const ok=b.dataset.ux===v.a;b.classList.add(ok?'ok':'no');$('#uxFb').textContent=(ok?'Goed! ':'Niet helemaal. ')+v.u;ok?sGood():sBad()});
  const c2=$('#uxClose2');if(c2)c2.onclick=()=>$('#uxModal').classList.remove('on');
  const pr=$('#uxPractice');if(pr)pr.onclick=()=>{const pp=P();if(roundsToday(pp)>=limitFor(pp)&&!(S.settings.freeAfter&&hasPass(pp))){toast('Je hebt vandaag genoeg geoefend. Morgen weer.');return}$('#uxModal').classList.remove('on');start('skill:'+k)};
}
$('#uxBody').addEventListener('click',e=>{const b=e.target.closest('.uxitem');if(b)openUitleg(b.dataset.k)});
$('#uxX').onclick=()=>{if(uxMode==='detail'&&!uxQuiz)openUitlegList();else $('#uxModal').classList.remove('on')};
/* diploma */
function openDiploma(p){
  $('#diploma').innerHTML=`<div class="dip"><div class="dipb">${frog(p.c,110,'blij',p.outfit||'')}<div class="diph">Tafeldiploma</div><div>Dit diploma is voor</div><div class="dipn">${esc(p.name)}</div><div>omdat ${p.name.length>12?'je':'jij'} alle tafels van 2 tot en met 10 goed kent.</div><div class="dipd">${new Date(p.diploma||Date.now()).toLocaleDateString('nl-NL',{day:'numeric',month:'long',year:'numeric'})}</div><div class="dips"><span class="bw dipw" aria-label="toetskikker">t<svg class="fk bweye" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11.5" fill="#2FC468"/><circle cx="12" cy="12.6" r="7.6" fill="#fff"/><g class="fk-pup"><circle cx="12.6" cy="13.2" r="3.7" fill="#0E2A33"/><circle cx="13.9" cy="11.7" r="1.25" fill="#fff"/></g><g class="fk-lid"><ellipse cx="12" cy="12.6" rx="8.2" ry="8.2" fill="#2FC468" transform="scale(1 0)"/></g></svg>ets<span>kikker</span></span></div></div></div><div class="dipact"><button class="big sun" id="dipPrint">Printen</button><button class="ghost" id="dipClose">Sluiten</button></div>`;
  document.body.classList.add('show-diploma');
  $('#dipPrint').onclick=()=>window.print();$('#dipClose').onclick=()=>document.body.classList.remove('show-diploma');
  SFX.level();
}

/* ---------- ouderpoort ---------- */
let pinBuf='',pinStage='enter',pinFirst='';
function openGate(){pinBuf='';pinStage=S.settings.pin?'enter':'new';drawGate();$('#gate').classList.add('on')}
function drawGate(){
  {const gi=$('#gIcon');if(gi&&!gi.dataset.d){gi.dataset.d=1;gi.innerHTML=frog('#2FC468',52,'blij','')+'<span class="gl"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span>'}}
  $('#gErr').classList.remove('long');$('#gForgot').hidden=pinStage!=='enter';$('#gForm').hidden=true;$('#pad').hidden=false;$('#pinDots').hidden=false;
  const accFlow=window.__gateTab==='account'&&!ME;
  $('#gT').textContent=pinStage==='enter'?'Ouders en leraren':accFlow?'Eerst een pincode voor ouders':'Kies een pincode';
  $('#gP').textContent=pinStage==='enter'?'Vul je pincode in.':pinStage==='new'?(accFlow?'Dit deel is voor papa of mama. Kies 4 cijfers die je kind niet weet. Zo blijven account, betalen en instellingen dicht voor je kind. Daarna log je in of maak je je account.':'Kies 4 cijfers die je kind niet weet. Hiermee open je dit deel.'):'Vul dezelfde 4 cijfers nog een keer in.';
  document.querySelectorAll('#pinDots i').forEach((d,i)=>d.classList.toggle('f',i<pinBuf.length));
  $('#pad').innerHTML=[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''?'<span></span>':`<button data-k="${k}" aria-label="${k==='⌫'?'Wissen':k}">${k}</button>`).join('');
}
$('#pad').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sTap();const k=b.dataset.k;$('#gErr').textContent='';
  if(k==='⌫'){pinBuf=pinBuf.slice(0,-1);return drawGate()}
  if(pinBuf.length<4)pinBuf+=k;drawGate();
  if(pinBuf.length===4)setTimeout(()=>{
    if(pinStage==='enter'){if(pinBuf===S.settings.pin){$('#gate').classList.remove('on');aTab=recovery?'account':(window.__gateTab||'ouder');window.__gateTab=null;show('admin')}else{$('#gErr').textContent='Dat klopt niet. Probeer opnieuw.';buzz(60);pinBuf='';drawGate();{const d=$('#pinDots');d.classList.remove('shake');void d.offsetWidth;d.classList.add('shake')}}}
    else if(pinStage==='new'){pinFirst=pinBuf;pinBuf='';pinStage='confirm';drawGate()}
    else{if(pinBuf===pinFirst){S.settings.pin=pinBuf;save();$('#gate').classList.remove('on');aTab=recovery?'account':(window.__gateTab||'ouder');window.__gateTab=null;show('admin')}else{$('#gErr').textContent='Niet hetzelfde. Begin opnieuw.';pinBuf='';pinStage='new';drawGate()}}
  },160)});
$('#gCancel').onclick=()=>$('#gate').classList.remove('on');
$('#gForgot').onclick=async()=>{const err=$('#gErr');err.classList.remove('long');err.textContent='';let mail='';try{if(sb){const {data:{session}}=await sb.auth.getSession();mail=session&&session.user&&session.user.email||''}}catch(e){}
  if(!mail){err.classList.add('long');err.textContent='Je bent hier niet ingelogd met een ouderaccount. Log eerst in met je account, of wis de gegevens van deze app in je browser. Dan is de voortgang op dit apparaat weg.';return}
  $('#pad').hidden=true;$('#pinDots').hidden=true;$('#gForgot').hidden=true;const f=$('#gForm');f.hidden=false;
  f.innerHTML=`<p>Vul het wachtwoord van je ouderaccount in. Dan kun je een nieuwe pincode kiezen.</p><input type="password" id="gPw" autocomplete="current-password" placeholder="Wachtwoord"><button class="big sun" id="gPwGo" style="margin:0;width:100%">Nieuwe pincode kiezen</button>`;
  $('#gPwGo').onclick=async()=>{const pw=$('#gPw').value;if(!pw)return;const b=$('#gPwGo');b.disabled=true;const {error}=await sb.auth.signInWithPassword({email:mail,password:pw});b.disabled=false;if(error){err.textContent='Dat wachtwoord klopt niet.';return}S.settings.pin=null;save();pinBuf='';pinStage='new';drawGate();toast('Kies nu een nieuwe pincode.')}};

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
  const stuck=L.filter(x=>!x.ok&&x.r!=null).length,solved=L.filter(x=>!x.ok&&x.r===1).length;
  const A=(p.afk||[]).filter(x=>x.t>=from),afk=A.length;const ak={};A.forEach(x=>{const k=x.skill&&SKILLNAME[x.skill]?SKILLNAME[x.skill]:(SUBNAME[x.sub]||'');if(k)ak[k]=(ak[k]||0)+1});const afkTop=Object.entries(ak).sort((a,b)=>b[1]-a[1])[0];
  const ready={};const SK={rekenen:Object.keys(GEN),taal:['werkwoorden','spelling','leestekens','woordenschat','grammatica'],lezen:['hoofdgedachte','verwijswoord','woordbetekenis','feitmening','tekstdoel','conclusie','volgorde']};
  for(const s in SK){const cov=SK[s].filter(k=>(p.log||[]).filter(x=>x.skill===k).length>=3).length/SK[s].length;ready[s]=sub[s]==null?0:Math.round(sub[s]*(.4+.6*cov))}
  return{L,mins,acc,days14,skills,sub,activeDays,last,count:L.length,guess,stuck,solved,ready,afk,afkTop:afkTop?afkTop[0]:''};
}
const cls=p=>p==null?'':p>=75?'':p>=55?'mid':'low';
const skRow=(x,who)=>`<details class="skd sk"><summary class="skr"><span class="skn">${esc(SKILLNAME[x.k]||x.k)}<small class="lvpill">niveau ${lvFromPct(x.p)}</small></span><em class="skp ${cls(x.p)}">${x.p}%</em><div class="meter"><i class="${cls(x.p)}" style="width:${Math.max(x.p,2)}%"></i></div></summary>${UITLEG[x.k]?`<div class="skx"><p><b>${who==='ouder'?'Zo leg je het uit':'Kern'}:</b> ${esc(UITLEG[x.k].ouder)}</p><ol>${UITLEG[x.k].stappen.map(t=>`<li>${esc(t)}</li>`).join('')}</ol></div>`:''}</details>`;
function skillsHtml(list,who){const need=list.filter(x=>cls(x.p)),good=list.filter(x=>!cls(x.p));
  const hint=`<p class="small" style="margin:-6px 0 4px">Tik op een vaardigheid voor uitleg${who==='ouder'?' hoe je het thuis uitlegt':''}.</p>`;
  const n=need.length?`<h4 class="skh">Aandacht nodig <i>${need.length}</i></h4>${need.map(x=>skRow(x,who)).join('')}`:`<div class="skok">Niets dat extra aandacht nodig heeft. Goed bezig!</div>`;
  const g=good.length?`<details class="skgood"${need.length?'':' open'}><summary class="skh">Gaat goed <i>${good.length}</i><span class="skchev" aria-hidden="true"></span></summary>${good.map(x=>skRow(x,who)).join('')}</details>`:'';
  return hint+n+g}
const ago=t=>{if(!t)return'nog niet';const m=Math.round((Date.now()-t)/60000);if(m<60)return m+' min geleden';const h=Math.round(m/60);if(h<24)return h+' uur geleden';const d=Math.round(h/24);return d===1?'gisteren':d+' dagen geleden'};
const WD=['zo','ma','di','wo','do','vr','za'];
/* ---------- online: Supabase ---------- */
const SB_URL='https://kkigybjlqkebbcwziqae.supabase.co',SB_KEY='sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM';
let sb=null;try{if(window.supabase)sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,detectSessionInUrl:true,autoRefreshToken:true}})}catch(e){}
let ME=null,RK=null,RC=null,RCK={},aClass=null,aStudent=null,authMode='login',authRole='ouder',busy=0,recovery=false;
function toast(m,ms){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),ms||2600)}
const ERR={not_logged_in:'Log eerst in.',unknown_class:'Deze klascode bestaat niet.',bad_code:'Deze koppelcode klopt niet of is verlopen.',too_many_kids:'Je kunt maximaal 8 kinderen koppelen.',not_allowed:'Dat mag niet met dit account.','Invalid login credentials':'E-mail of wachtwoord klopt niet.','Email not confirmed':'Bevestig eerst je e-mailadres via de mail die we stuurden.','User already registered':'Dit e-mailadres heeft al een account. Log in.','email_exists':'Dit e-mailadres heeft al een account. Log in.','weak_password':'Dit wachtwoord is te makkelijk te raden. Kies een langer wachtwoord, bijvoorbeeld drie woorden achter elkaar.','easy to guess':'Dit wachtwoord is te makkelijk te raden. Kies een langer wachtwoord, bijvoorbeeld drie woorden achter elkaar.','Password should be at least':'Kies een wachtwoord van minimaal 8 tekens.','should contain at least one':'Gebruik in je wachtwoord letters en cijfers.','Unable to validate email':'Dit e-mailadres lijkt niet te kloppen. Controleer of er geen typfout in staat.','email_address_invalid':'Dit e-mailadres lijkt niet te kloppen. Controleer of er geen typfout in staat.','rate limit':'Er waren te veel pogingen. Wacht een paar minuten en probeer het opnieuw.','over_request_rate_limit':'Er waren te veel pogingen. Wacht een paar minuten en probeer het opnieuw.','signup_disabled':'Nieuwe accounts maken kan nu even niet. Probeer het later opnieuw.','bad_name':'Gebruik een gewone naam, zonder link, mailadres of telefoonnummer.'};
const safeTxt=(t,alt)=>{t=String(t||'');return(!t||badName(t)||/(https?:|www\.|@|\d[\d .-]{6,}\d)/i.test(t))?alt:t};
const errText=e=>{const m=((e&&e.message)||String(e))+' '+((e&&e.code)||'');for(const k in ERR)if(m.includes(k))return ERR[k];return navigator.onLine?'Er ging iets mis. Probeer het opnieuw.':'Je bent offline.'};
async function loadMe(role,name){
  if(!sb){ME=null;return}
  const {data:{session}}=await sb.auth.getSession();
  if(!session){ME=null;return}
  const {data,error}=await sb.rpc('sprong_ensure_account',{p_role:role||'ouder',p_name:name||null});
  ME={user:session.user,role:error?'ouder':data.role,name:error?null:data.name,paid:!error&&data.paid,owned:error?[]:(data.owned||[]),ref:error?null:data.ref_code,weekly:error?true:data.weekly_mail,referred:!error&&data.referred,created_at:error?null:data.created_at,sub:error?null:(data.sub||null),trialSrv:!error&&('trial_status' in data),trialUntil:error?null:(data.trial_until||null),trialStatus:error?null:(data.trial_status||null)};if(!error){S.settings.owned=data.owned||[];save()}
  if(ME.paid){S.settings.paid=true;save()}
}
async function fetchAll(make,max=10000){let out=[];for(let from=0;from<max;from+=1000){const {data,error}=await make().range(from,from+999);if(error)throw error;out=out.concat(data||[]);if(!data||data.length<1000)break}return out}
function toProfile(k,ans,rnd,afk){return{afk:(afk||[]).filter(a=>a.kid_id===k.id).map(a=>({t:Date.parse(a.t),kind:a.kind,sub:a.sub,skill:a.skill,done:a.done,tot:a.tot,secs:a.secs})),id:'r_'+k.id,remoteId:k.id,remote:true,name:k.nickname,c:k.color,groep:k.groep,className:k.class_name||null,created:Date.parse(k.created_at),maxRounds:k.max_rounds,weekGoal:k.week_goal_min||60,voorlezen:!!k.voorlezen,toets:k.toets||null,toetsDatum:k.toets_datum||null,remind:!!k.remind,planDays:k.plan_days,reward:k.reward,niv:k.niv||{},focus:k.focus||[],gamesAfter:!!k.games_after,pauseUntil:k.pause_until||null,
  log:ans.filter(a=>a.kid_id===k.id).map(a=>({t:Date.parse(a.t),sub:a.sub,skill:a.skill,ok:a.ok,ms:a.ms,fast:a.fast,q:a.q||'',g:a.given||'',a:a.correct||''})),
  rounds:rnd.filter(r=>r.kid_id===k.id).map(r=>({t:Date.parse(r.t),sub:r.sub,n:r.n,tot:r.tot,stars:r.stars,secs:r.secs}))}}
async function loadKidsData(kids,days){
  const ids=kids.map(k=>k.id);if(!ids.length)return[];
  const since=new Date(Date.now()-days*864e5).toISOString();
  const ans=await fetchAll(()=>sb.from('sprong_answers').select('kid_id,t,sub,skill,ok,ms,fast,q,given,correct').in('kid_id',ids).gte('t',since).order('t',{ascending:true}));
  const rnd=await fetchAll(()=>sb.from('sprong_rounds').select('kid_id,t,sub,n,tot,stars,secs').in('kid_id',ids).gte('t',since).order('t',{ascending:true}),3000);
  let afk=[];try{afk=await fetchAll(()=>sb.from('sprong_afhaken').select('kid_id,t,kind,sub,skill,done,tot,secs').in('kid_id',ids).gte('t',since).order('t',{ascending:true}),2000)}catch(e){}
  return kids.map(k=>toProfile(k,ans,rnd,afk));
}
async function loadParent(){const {data,error}=await sb.rpc('sprong_my_kids');if(error)throw error;RK=await loadKidsData(data||[],90)}
async function loadTeacher(){
  const {data,error}=await sb.from('sprong_classes').select('id,name,code,created_at,race,klas_on,stickers_on').order('created_at');if(error)throw error;RC=data||[];
  if(!RC.find(c=>c.id===aClass))aClass=RC[0]?RC[0].id:null;
  if(aClass){const {data:kids,error:e2}=await sb.from('sprong_kids').select('id,nickname,color,groep,created_at').eq('class_id',aClass);if(e2)throw e2;RCK[aClass]=await loadKidsData(kids||[],60)}
}
/* sync van kindapparaat naar server */
const syncing=new Set();

/* ---------- voortgang en verzameling bewaren bij het account ---------- */
const ST_SET=['kerstD','inv','unlocked','frozen','chests','celebrated','thDone','myWords','readStories','badges','chalDone'];
const ST_MAX=['spent','bonus','bestStreak','bdayT','gameDay','questDay','tourDone','walletV','kistDay','misWk','startGift'];
const ST_LAST=['outfit','skin','baseC','shirtC','freezes','frzWk','wish','room'];
function stateOf(p){const o={};ST_SET.forEach(k=>{if(p[k]&&p[k].length)o[k]=p[k].slice(-80)});ST_MAX.forEach(k=>{if(p[k])o[k]=p[k]});ST_LAST.forEach(k=>{if(p[k]!=null)o[k]=p[k]});if(p.games)o.games=p.games;
  const h=JSON.stringify(ST_LAST.map(k=>p[k]??null));if(h!==p.lwHash){if(p.lwHash!==undefined)p.stT=Date.now();p.lwHash=h}o.stT=p.stT||0;return o}
function mergeState(a,b){const m={};ST_SET.forEach(k=>{const u=[...new Set([...(a[k]||[]),...(b[k]||[])])];if(u.length)m[k]=u});ST_MAX.forEach(k=>{const v=Math.max(+a[k]||0,+b[k]||0);if(v)m[k]=v});
  const nw=(b.stT||0)>=(a.stT||0)?b:a;ST_LAST.forEach(k=>{if(nw[k]!=null)m[k]=nw[k]});m.stT=Math.max(a.stT||0,b.stT||0);
  const g={...(a.games||{})};Object.entries(b.games||{}).forEach(([k,v])=>{g[k]=Math.max(g[k]||0,v)});if(Object.keys(g).length)m.games=g;return m}
function applyState(p,m){[...ST_SET,...ST_MAX,...ST_LAST].forEach(k=>{if(m[k]!=null)p[k]=m[k]});if(m.games)p.games=m.games;p.stT=m.stT||0;p.lwHash=JSON.stringify(ST_LAST.map(k=>p[k]??null));if(p.skin)p.c=p.skin}
const canon=o=>JSON.stringify(Object.keys(o).sort().map(k=>[k,Array.isArray(o[k])?[...o[k]].sort():o[k]]));
async function syncState(p,srv){try{const loc=stateOf(p);const m=mergeState(srv||{},loc);applyState(p,m);save();if(canon(m)!==canon(srv||{})){await sb.rpc('sprong_kid_state_put',{p_key:p.key,p_state:m})}}catch(e){}}
/* sprongen en antwoorden van een ander apparaat ophalen, zodat sterren, route en daglimiet overal gelijk zijn */
async function pullKid(p){
  p.log=p.log||[];p.rounds=p.rounds||[];
  if((p.sl||0)<p.log.length||(p.sr||0)<p.rounds.length)return;
  const n0=p.rounds.length,l0=p.log.length;
  const {data,error}=await sb.rpc('sprong_kid_pull',{p_key:p.key,p_since:p.pullT?Math.max(0,p.pullT-2*864e5):0});
  if(error||!data)return;
  if(p.rounds.length!==n0||p.log.length!==l0)return;
  const rk=new Set(p.rounds.map(r=>Math.round(r.t)));
  const nr=(data.rounds||[]).filter(r=>!rk.has(Math.round(+r.t))).map(r=>({t:+r.t,sub:r.sub,n:r.n,tot:r.tot,stars:r.stars,secs:r.secs}));
  const lk=new Set(p.log.map(a=>Math.round(a.t)+'|'+a.sub));
  const nl=(data.answers||[]).filter(a=>!lk.has(Math.round(+a.t)+'|'+a.sub)).map(a=>({t:+a.t,sub:a.sub,skill:a.skill,ok:a.ok,ms:a.ms,fast:a.fast,q:a.q||'',g:a.g||'',a:a.a||''}));
  const ts=[...(data.rounds||[]),...(data.answers||[])].map(x=>+x.t);if(ts.length)p.pullT=Math.max(p.pullT||0,...ts);
  if(!nr.length&&!nl.length){save();return}
  p.rounds=p.rounds.concat(nr).sort((a,b)=>a.t-b.t);p.log=p.log.concat(nl).sort((a,b)=>a.t-b.t);
  p.sr=p.rounds.length;p.sl=p.log.length;save();
  if(nr.length&&cur===p.id&&document.querySelector('#v-home.on')){try{R.home()}catch(e){}}
}
async function syncKid(p){
  if(!sb||!p.key||!navigator.onLine||syncing.has(p.id))return;syncing.add(p.id);
  try{for(let i=0;i<20;i++){
    p.sl=p.sl||0;p.sr=p.sr||0;const a=p.log.slice(p.sl,p.sl+400),r=p.rounds.slice(p.sr,p.sr+100);
    const {data,error}=await sb.rpc('sprong_kid_sync',{p_key:p.key,p_answers:a,p_rounds:r});
    if(error){if(/unknown_device/.test(error.message)){delete p.key;delete p.remoteId;save()}break}
    p.sl+=a.length;p.sr+=r.length;
    if(data&&data.admin_cmd&&data.admin_cmd.id&&p.admDone!==data.admin_cmd.id){const c=data.admin_cmd;if(c.reset){p.rounds=[];p.log=[];p.sr=0;p.sl=0;p.pullT=Date.now();p.niv={}}if(c.bonus!=null)p.bonus=c.bonus;if(c.spent!=null)p.spent=c.spent;if(Array.isArray(c.give))p.inv=[...new Set([...(p.inv||[]),...c.give])];p.admDone=c.id;save();try{if(cur===p.id)R.home()}catch(e){}}
    if(data){if(a.length<400&&r.length<100)await syncState(p,data.state);p.niv=data.niv||{};p.focus=data.focus||[];p.gamesAfter=!!data.games_after;p.tasks=data.tasks||[];p.pauseUntil=data.pause_until||null;p.race=data.race||null;p.paid=!!data.paid;p.className=data.class_name||null;p.name=data.nickname;p.c=data.color;p.groep=data.groep;p.maxRounds=data.max_rounds;p.weekGoal=data.week_goal_min;p.voorlezen=!!data.voorlezen;p.toets=data.toets||null;p.toetsDatum=data.toets_datum||null;p.remind=!!data.remind;p.memberMonths=data.member_months||0;p.trialSrv=('trial_status' in data);p.trialUntil=data.trial_until||null;p.owned=data.owned||[];p.planDays=data.plan_days;p.reward=data.reward}
    if(data){if(!p.baseC||!p.skin)p.baseC=data.color;if(p.skin)p.c=p.skin}save();if(a.length<400&&r.length<100)break}
    await pullKid(p);
    {const af=(p.afk||[]).slice(p.sk||0,(p.sk||0)+50);if(af.length){const {error:e3}=await sb.rpc('sprong_kid_afk',{p_key:p.key,p_afk:af});if(!e3){p.sk=(p.sk||0)+af.length;save()}}}}
  finally{syncing.delete(p.id)}
}
const syncAll=()=>S.profiles.forEach(p=>syncKid(p));
addEventListener('online',syncAll);
function limitFor(p){return hasPass(p)?(p.maxRounds||S.settings.maxRounds):1}

/* ---------- winkel, printen, reviews ---------- */
const PRODUCTS=[
 {id:'jaar',name:'Jaarpas',price:54.45,desc:'Eén keer betalen voor een heel jaar alles: oefenen, proeftoetsen, uitleg, tafels, brugklas en zomer. Voor al je kinderen. 1 maand gratis, want je betaalt 11 maanden.'},
 {id:'toetspas',name:'Toetspas',price:34.95,desc:'Eén keer betalen, geldig tot en met de doorstroomtoets van dit schooljaar. Onbeperkt oefenen, proeftoetsen, uitleg en printbladen.',season:[8,10]},
 {id:'extra',name:'Uitbreiding',price:14.95,desc:'Heb je de toetspas al? Dan krijg je hiermee ook het tafeldiploma, de brugklas-starter en het zomerpakket.',needs:'toetspas'}
];
/* Lanceringsactie: de server (sprong_launch) bepaalt hoeveel plekken er nog zijn en welke prijs nu geldt */
const LAUNCH={total:100,taken:0,left:100,open:true,maand_founder:4.95,jaar_founder:54.45,maand_now:4.95,maand_normal:9.95,jaar_now:54.45,jaar_normal:109.45,t:0};
const MAAND={get price(){return LAUNCH.maand_now}};
async function loadLaunch(force){if(!sb||(!force&&Date.now()-LAUNCH.t<30000))return;LAUNCH.t=Date.now();try{const {data}=await sb.rpc('sprong_launch');if(data&&typeof data.left==='number'){Object.assign(LAUNCH,data);const j=PRODUCTS.find(x=>x.id==='jaar');if(j)j.price=LAUNCH.jaar_now}}catch(e){}}
const launchBox=()=>LAUNCH.open?`<div class="launchb"><b>Lanceringsactie</b><span>Nog <b>${LAUNCH.left}</b> van ${LAUNCH.total} plekken voor ${'€'+LAUNCH.maand_founder.toFixed(2).replace('.',',')} per maand. Daarna €${LAUNCH.maand_normal.toFixed(2).replace('.',',')}. Je houdt je prijs zolang je lid blijft.</span><div class="lbar" role="img" aria-label="${LAUNCH.taken} van ${LAUNCH.total} plekken bezet"><i style="width:${Math.max(3,Math.round(LAUNCH.taken/LAUNCH.total*100))}%"></i></div></div>`:'';
const ownedAll=()=>new Set([...(ME&&ME.owned||[]),...(S.settings.owned||[])]);
function trialEv(p){try{if(!window.TKStat||!p||p.guest)return;const d=(Date.now()-(p.created||Date.now()))/864e5;p.ev=p.ev||{};const mk=k=>{if(p.ev[k])return;p.ev[k]=1;save();TKStat.event(k)};if(d>=4&&d<7)mk('proef_dag5');if(d>=7&&d<10)mk('proef_voorbij')}catch(e){}}
function shopPanel(){
  const own=ownedAll();const parent=ME&&ME.role==='ouder';const sub=ME&&ME.sub;const st=sub&&sub.status;
  const trialKids=S.profiles.filter(p=>inTrial(p)&&!own.has('toetspas'));
  const left=trialKids.length?Math.max(1,Math.ceil((trialEnd(trialKids[0])-Date.now())/864e5)):0;
  const trialCard=left&&st!=='active'?`<div class="panel trialc"><div class="trialf">${frog(trialKids[0].c,56)}</div><div><b>De proefweek van ${esc(trialKids[0].name)} loopt nog ${left} ${left===1?'dag':'dagen'}.</b><div class="small">${left>2?'Tot dan staat alles open voor je kind, zonder betaalgegevens. ':''}Daarna blijft 1 sprong per dag gratis. Er wordt niets afgeschreven zolang je zelf geen lid wordt.</div>${left<=3&&!ME?'<div class="trialcta"><span>Maak een gratis ouderaccount. Dan mailen we je vlak voor het einde van de proefweek en zie je de voortgang op elk apparaat.</span><button class="btn2 dark" data-tab="account">Account maken</button></div>':''}</div></div>`:'';
  const dt=d=>d?new Date(d).toLocaleDateString('nl-NL',{day:'numeric',month:'long'}):'';
  const eur=n=>'€'+Number(n).toFixed(2).replace('.',',');
  let lid='';
  if(st==='active')lid=`<div class="panel lid"><div class="lidtop">${frog('#2FC468',58,'blij','medaille')}<div><b>Je bent lid van Toetskikker</b><div class="small">Sinds ${dt(sub.since)} · ${sub.months} ${sub.months===1?'maand':'maanden'} lid · ${eur(sub.price||MAAND.price)} per maand, deze prijs blijft zo zolang je lid bent.</div></div></div>
    <div class="lidacts"><button class="btn2" data-sub="pauze">Pauzeren</button><button class="btn2 ghostred" data-sub="stop">Opzeggen</button></div><div id="subBox"></div></div>`;
  else if(st==='paused')lid=`<div class="panel lid"><b>Je lidmaatschap staat op pauze tot ${dt(sub.paused_until)}.</b><div class="small">Daarna gaat het vanzelf weer door voor ${eur(sub.price||MAAND.price)} per maand. ${sub.paid_until&&new Date(sub.paid_until)>new Date()?'Je kunt tot '+dt(sub.paid_until)+' gewoon blijven oefenen.':''}</div><div class="lidacts"><button class="btn2 dark" data-sub="resume">Nu weer starten</button><button class="btn2 ghostred" data-sub="stop">Opzeggen</button></div><div id="subBox"></div></div>`;
  else if(st==='canceled'&&sub.paid_until&&new Date(sub.paid_until)>new Date())lid=`<div class="panel lid"><b>Je hebt opgezegd.</b><div class="small">Je kunt nog oefenen tot ${dt(sub.paid_until)}. Er wordt niets meer afgeschreven.</div></div>`;
  const showJoin=st!=='active'&&st!=='paused';
  if(showJoin&&!window.__lidSeen){window.__lidSeen=1;window.TKStat&&TKStat.event('lid_zien')}
  const agreeBox=`<label class="agree dark" id="agreeBox"><input type="checkbox" id="agree"><span><b>Akkoord nodig om te starten</b>Ik wil direct toegang en zie af van mijn herroepingsrecht van 14 dagen. De maandpas (${eur(MAAND.price)} per maand) loopt door tot ik pauzeer of opzeg. De geld‑terug‑garantie van 14 dagen blijft gelden.</span></label>`;
  const agreeHint='';
  const launchLine=()=>LAUNCH.open?`<div class="launchl"><b>Lanceringsprijs</b>${LAUNCH.taken>0?` · nog ${LAUNCH.left} van ${LAUNCH.total} plekken`:''}</div>`:'';
  const join=showJoin?`<div class="maand"><span class="badge">Handig voor groep 8</span><div class="mtop"><div><b>Maandpas</b><div class="mprice num">${eur(MAAND.price)} <small>per maand${LAUNCH.open?`, daarna ${eur(LAUNCH.maand_normal)}`:''}</small></div></div>${frog('#2FC468',64,'blij','muts')}</div>${launchLine()}
    <ul class="mchk"><li>Voor al je kinderen, alles open</li><li>Pauzeren of opzeggen met één klik, hier in de app</li><li>Je prijs blijft gelijk zolang je lid bent</li></ul>
    ${parent?`<button class="big sun" data-join="1">${st==='canceled'||st==='paused'?'Weer lid worden':'Word lid'}</button>${agreeHint}`:''}</div>`:'';
  const mnd=new Date().getMonth()+1;const prods=PRODUCTS.filter(pr=>!pr.season||own.has(pr.id)||(mnd>=pr.season[0]&&mnd<=pr.season[1])).filter(pr=>pr.needs?own.has(pr.needs):!(st==='active')).filter(pr=>!(pr.id==='toetspas'&&own.has('toetspas')&&!(sub&&sub.paid_until&&new Date(sub.paid_until)>new Date()))).map(pr=>{const have=pr.id==='extra'?['tafels','brugklas','zomer'].every(x=>own.has(x)):pr.id==='jaar'?['toetspas','tafels','brugklas','zomer'].every(x=>own.has(x))&&st!=='active':own.has(pr.id)&&st!=='active';if(pr.id==='jaar')return `<div class="prod jaar"><div class="jhd"><b>${esc(pr.name)}</b>${have?'':'<span class="pill g">Handig voor groep 7</span>'}</div><div class="jpr"><span class="num">${eur(pr.price)}</span><small>één keer betalen</small></div><div class="jsub">1 maand gratis: je betaalt 11 maanden${LAUNCH.open?`. Daarna ${eur(LAUNCH.jaar_normal)}`:''}</div><ul class="mchk"><li>Voor al je kinderen, alles open</li><li>Een jaar lang, stopt vanzelf</li><li>Bonus: wintermuts, sjaal en ledenmedaille voor de kikker, meteen</li></ul>${have?'<span class="pill g">In bezit</span>':parent?`<button class="btn2 dark" data-buy="${pr.id}">Koop de Jaarpas</button>`:''}</div>`;
    return `<div class="prod"><div><b>${esc(pr.name)}${''}</b><div class="small">${esc(pr.desc)}</div></div><div class="pp"><b class="num">${eur(pr.price)}</b>${have?'<span class="pill g">In bezit</span>':parent?`<button class="btn2 dark" data-buy="${pr.id}">Kopen</button>`:''}</div></div>`}).join('');
  {const owing=sub&&(sub.pay_failed_at||st==='unpaid');if(owing){const dl=sub.pay_deadline?new Date(sub.pay_deadline).toLocaleDateString('nl-NL',{day:'numeric',month:'long'}):'';lid=`<div class="panel lid owe" style="border:2px solid #E8A33D;background:#FFF8E8"><b>${st==='unpaid'?'Je account is gepauzeerd, want de betaling is niet gelukt.':'Je betaling is niet gelukt.'}</b><div class="small">${st==='unpaid'?'Betaal om meteen weer verder te gaan. Je kikker en alle voortgang zijn bewaard.':'Je kunt nog tot '+dl+' gewoon oefenen. Betaal vóór die datum, anders wordt je account gepauzeerd.'}</div><div class="lidacts"><button class="btn2 dark" data-oweb="1">Nu betalen</button></div></div>`+(st==='unpaid'?'':lid)}}
  if(st==='active'||st==='unpaid')return lid;
  const ja='<span class="ci y" role="img" aria-label="Ja"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>',nee='<span class="ci n" role="img" aria-label="Nee"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 7.5l9 9M16.5 7.5l-9 9" fill="none" stroke="#D7261E" stroke-width="3" stroke-linecap="round"/></svg></span>';
  const cmpRows=[['Sprongen per dag<small class="sb">10 vragen, ± 5 min</small>','<b class="cv">1</b>','<b class="cv">3 tot 10</b>'],['Proeftoets',nee,'<b class="cv">1 per dag</b>'],['Maandthema',nee,ja],['Tafels, Brugklas en Zomer',nee,ja],['Spellen en verhalen',ja,ja],['Verkeersexamen en Klas',ja,ja]];
  const cmp=st==='active'?'':`<div class="panel cmpwrap"><h3>Gratis of lid?</h3><table class="cmp"><thead><tr><th scope="col"><span class="sr">Wat je krijgt</span></th><th scope="col" class="g">Gratis</th><th scope="col" class="l">Lid</th></tr></thead><tbody>${cmpRows.map(r=>`<tr><th scope="row">${r[0]}</th><td class="g">${r[1]}</td><td class="l">${r[2]}</td></tr>`).join('')}</tbody></table>${left>0?'':'<div class="pw"><b>Elk nieuw kind:</b> 7 dagen alles open, gratis</div>'}</div>`;
  const noTrial=ME&&ME.trialSrv&&!ME.trialUntil&&ME.trialStatus&&st!=='active'&&!own.has('toetspas')?`<div class="panel trialc"><div><b>${ME.trialStatus==='onbevestigd'?'Bevestig eerst je e-mailadres.':'De proefweek is voor dit e-mailadres niet beschikbaar.'}</b><div class="small">${ME.trialStatus==='onbevestigd'?'Open de mail die we je stuurden en klik op de link. Daarna start je gratis proefweek.':ME.trialStatus==='al_gebruikt'?'Er is met dit e-mailadres al eerder een proefweek gebruikt. Je kind oefent nog steeds elke dag 1 sprong gratis, en een pas of lidmaatschap kan altijd.':'Voor een tijdelijk e-mailadres geven we geen proefweek. Je kind oefent nog steeds elke dag 1 sprong gratis, en een pas of lidmaatschap kan altijd.'}</div></div></div>`:'';
  return trialCard+noTrial+cmp+lid+`<div class="panel shop"><h3>Lid worden</h3>
  <p class="small shopintro">De maandpas zeg je op wanneer je wilt, met één klik.</p>
  ${join}
  ${prods?`<p class="small" style="margin:16px 0 8px"><b>${st==='active'?'':'Liever één keer betalen?'}</b></p><div class="prods">${prods}</div>`:''}
  ${parent&&(showJoin||prods)?agreeBox:''}
  ${parent?'':`<div class="acts" style="margin-top:12px"><div class="small">Log in als ouder om lid te worden.</div><button class="btn2 dark" data-tab="account">Inloggen</button></div>`}
  <p class="small" style="margin-top:10px">Prijzen inclusief btw. Betalen met iDEAL of Bancontact, daarna maandelijks via automatische incasso.</p></div>`;
}
function needAgree(){const bx=$('#agreeBox');window.TKStat&&TKStat.event('akkoord_mist');toast('Vink eerst het vakje aan.');if(bx){bx.scrollIntoView({behavior:'smooth',block:'center'});bx.classList.remove('pulse');void bx.offsetWidth;bx.classList.add('pulse')}}
function bindShop(){{const ag=$('#agree');if(ag){const sync=()=>{document.querySelectorAll('[data-join],[data-buy]').forEach(b=>b.classList.toggle('wait',!ag.checked));document.querySelectorAll('.agreehint').forEach(h=>h.hidden=ag.checked);const bx=$('#agreeBox');bx&&bx.classList.toggle('ok',ag.checked)};ag.addEventListener('change',sync);sync()}}
  document.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>pay(b,b.dataset.buy));
  const j=document.querySelector('[data-join]');if(j)j.onclick=()=>subAct(j,'start');
  document.querySelectorAll('[data-oweb]').forEach(b=>b.onclick=()=>subAct(b,'start',1,true));
  document.querySelectorAll('[data-sub]').forEach(b=>b.onclick=()=>{const a=b.dataset.sub;const box=$('#subBox');
    if(a==='resume')return subAct(b,'resume');
    if(a==='pauze'){box.innerHTML=`<div class="subq"><b>Hoe lang wil je pauzeren?</b><div class="small">Tijdens de pauze wordt niets afgeschreven. Daarna gaat het vanzelf weer door.</div><div class="lidacts"><button class="btn2" data-pz="1">1 maand</button><button class="btn2" data-pz="2">2 maanden</button><button class="btn2" data-pz="3">3 maanden</button></div></div>`;box.querySelectorAll('[data-pz]').forEach(x=>x.onclick=()=>subAct(x,'pause',+x.dataset.pz));return}
    if(a==='stop'){box.innerHTML=`<div class="subq"><b>Weet je het zeker?</b><div class="small">Je kunt ook pauzeren, bijvoorbeeld in de zomervakantie. Dan blijven de voortgang en de ledenspullen van je kind bewaard en houd je je prijs.</div><div class="lidacts"><button class="btn2 dark" data-pz="1">1 maand pauzeren</button><button class="btn2 red" id="stopYes">Toch opzeggen</button></div></div>`;box.querySelector('[data-pz]').onclick=e=>subAct(e.target,'pause',1);$('#stopYes').onclick=e=>subAct(e.target,'cancel');}
  })}
async function subAct(btn,action,months,owe){
  if(action==='start'&&!owe){window.TKStat&&TKStat.event('join_klik');const ag=$('#agree');if(!ag||!ag.checked){needAgree();return}}
  btn.disabled=true;const old=btn.textContent;btn.textContent='Even geduld...';
  window.TKStat&&TKStat.event('sub_'+action);
  const {data,error}=await sb.functions.invoke('sprong-sub',{body:{action,months,back:location.href.split('#')[0]}});
  if(error||!data){let msg='Dat lukt nu niet. Probeer het later opnieuw of mail hallo@toetskikker.nl.';try{const j=await error.context.json();if(j.error==='betalen_niet_ingesteld')msg='Betalen staat nog niet aan.';if(j.error==='al_lid')msg='Je bent al lid.'}catch(e){}toast(msg);btn.disabled=false;btn.textContent=old;return}
  if(data.checkout){location.href=data.checkout;return}
  const dt=d=>d?new Date(d).toLocaleDateString('nl-NL',{day:'numeric',month:'long'}):'';
  toast(action==='cancel'?(data.until?'Opgezegd. Je kunt nog oefenen tot '+dt(data.until)+'.':'Opgezegd.'):action==='pause'?'Gepauzeerd tot '+dt(data.until)+'.':'Je bent weer lid. Fijn.');
  await loadMe();renderAdmin();
}
async function pay(btn,product='toetspas'){
  window.TKStat&&TKStat.event('koop_klik_'+product);const ag=$('#agree');if(!ag||!ag.checked){needAgree();return}
  btn.disabled=true;const old=btn.textContent;btn.textContent='Even geduld...';
  window.TKStat&&TKStat.event('pay_'+product);
  const {data,error}=await sb.functions.invoke('sprong-pay',{body:{back:location.href.split('#')[0],product}});
  if(error||!data||!data.checkout){let msg='Betalen lukt nu niet. Probeer het later opnieuw.';try{const j=await error.context.json();if(j.error==='betalen_niet_ingesteld')msg='Betalen staat nog niet aan. Probeer het binnenkort opnieuw.';if(j.error==='al_betaald')msg='Dit pakket heb je al.'}catch(e){}toast(msg);btn.disabled=false;btn.textContent=old;return}
  location.href=data.checkout;
}
function printPanel(){
  if(!ownedAll().has('print'))return '';
  return `<div class="panel"><h3>Oefenboekje printen</h3><p class="small" style="margin:-6px 0 10px">Elke keer nieuwe vragen, met antwoordenblad.</p><div class="inrow">${['rekenen','taal','lezen','mix'].map(s=>`<button class="btn2" data-print="${s}">${s==='mix'?'Alles door elkaar':SUBNAME[s]}</button>`).join('')}</div></div>`;
}
let dlTab='rekenen';
const PG={'breuken-werkblad-groep-7-8':2,'procenten-werkblad-groep-7-8':2,'verhoudingen-werkblad-groep-7-8':2,'kommagetallen-werkblad-groep-7-8':2,'meten-omrekenen-werkblad-groep-7-8':2,'tijd-rekenen-werkblad-groep-7-8':2,'tabellen-grafieken-werkblad-groep-7-8':2,'oppervlakte-inhoud-werkblad-groep-7-8':2,'kans-gemiddelde-werkblad-groep-7-8':2,'rekenblad-gemengd-groep-7-8':4,'tafels-oefenpakket-groep-7-8':5,'werkwoordspelling-werkblad-groep-7-8':2,'leestekens-werkblad-groep-7-8':2,'woordenschat-werkblad-groep-7-8':2,'lastige-spelling-werkblad-groep-7-8':2,'zinsdelen-woordsoorten-werkblad-groep-7-8':2,'begrijpend-lezen-werkblad-groep-7-8':2,'doorstroomtoets-proefopgaven-groep-8':4,'ouderblad-doorstroomtoets-2027':2,'weekplanner-groep-8':3,'dictee-pakket-groep-7-8':9,'beloningskaart-en-diploma':2,'afscheidsboekje-groep-8':9,'kleurplaat-winter-kikker':1,'kleurplaat-paaskikker':1,'kleurplaat-koningsdag-kikker':1,'kleurplaat-zomerkikker':1,'kleurplaat-halloween-kikker':1};
const WGATE=['doorstroomtoets-proefopgaven-groep-8','dictee-pakket-groep-7-8','tafels-oefenpakket-groep-7-8','weekplanner-groep-8'];
const W_=(f,t,k)=>({h:(WGATE.includes(f)?'../w/k7q2m9x4tn8r/':'../werkbladen/')+f+'.pdf',th:'../werkbladen/thumbs/'+f+'.jpg',t:t,m:'<data class="dlpg">'+PG[f]+' pagina\'s</data><em class="dlchip'+(k==='pakket'?' pk">Pakket':k==='ouder'?' ou">Uitleg':'">Met antwoorden')+'</em>'});
const K_=(f,t,m)=>({h:'../kerstpakket/'+f+'.pdf',th:'../kerstpakket/thumbs/'+f+'.jpg',t:t,m:m});
const DLS=[
['rekenen','Rekenen','#7B5CE0',[['breuken','Breuken'],['procenten','Procenten'],['verhoudingen','Verhoudingen'],['kommagetallen','Kommagetallen'],['meten-omrekenen','Meten en omrekenen'],['tijd-rekenen','Tijd en rekenen'],['tabellen-grafieken','Tabellen en grafieken'],['oppervlakte-inhoud','Oppervlakte en inhoud'],['kans-gemiddelde','Kans en gemiddelde']].map(x=>W_(x[0]+'-werkblad-groep-7-8',x[1])).concat([W_('rekenblad-gemengd-groep-7-8','Gemengd rekenblad','pakket'),W_('tafels-oefenpakket-groep-7-8','Tafels oefenpakket','pakket')])],
['taal','Taal','#E8803A',[{...K_('zoek-de-fout-kerstbericht','Zoek de fout: het kerstbericht',''),m:'<data class="dlpg">2 pagina\'s</data><em class="dlchip">Met antwoorden</em>'}].concat([['werkwoordspelling','Werkwoordspelling'],['leestekens','Leestekens'],['woordenschat','Woordenschat'],['lastige-spelling','Lastige spelling'],['zinsdelen-woordsoorten','Zinsdelen en woordsoorten']].map(x=>W_(x[0]+'-werkblad-groep-7-8',x[1])).concat([W_('dictee-pakket-groep-7-8','Dictee-pakket','pakket')]))],
['lezen','Lezen en toets','#2B7DE9',[W_('begrijpend-lezen-werkblad-groep-7-8','Begrijpend lezen'),W_('doorstroomtoets-proefopgaven-groep-8','Proefopgaven doorstroomtoets')]],
['kleuren','Kleuren en knutselen','#E5547A',[K_('kleurplaat-kerstboom','Kerstboom','kleurplaat'),...[['kleurplaat-winter-kikker','Winterkikker'],['kleurplaat-paaskikker','Paaskikker'],['kleurplaat-koningsdag-kikker','Koningsdag'],['kleurplaat-zomerkikker','Zomerkikker'],['kleurplaat-halloween-kikker','Halloween']].map(x=>({h:'../werkbladen/'+x[0]+'.pdf',th:'../werkbladen/thumbs/'+x[0]+'.jpg',t:x[1],m:'kleurplaat'})),K_('kerstkaarten-en-cadeaulabels','Kerstkaarten en labels','knutsel'),K_('kleurplaat-kerstkikker','Kerstkikker','kleurplaat'),K_('kleurplaat-sneeuwpop','Sneeuwpop','kleurplaat'),K_('knutsel-kerstkaart-vouwen','Kerstkaart vouwen','knutsel'),K_('knutsel-kerstkikker-knippen-plakken','Kerstkikker knippen en plakken','knutsel'),{h:'../kerstpakket/extra/',th:'',t:'Kerstkalender en 5 extra kleurplaten',m:'met ouderaccount, tot 6 januari'}]],
['ouders','Ouders en klas','#2B7DE9',[W_('ouderblad-doorstroomtoets-2027','Ouderblad doorstroomtoets 2027','ouder'),W_('weekplanner-groep-8','Weekplanner groep 8','pakket'),W_('beloningskaart-en-diploma','Stempelkaarten en diploma','pakket'),W_('afscheidsboekje-groep-8','Afscheidsboekje groep 8','pakket')]],
['bord','Digibord','#17964A',[]]];
const BORDEN=[['verjaardag','Verjaardagsbord','In de klas','Naam invullen, met taart en ballonnen'],['stoplicht','Stoplicht-timer','In de klas','Groen, oranje, rood'],['rad','Beurtenrad','In de klas','Draai en kies een naam'],['adem','Ademhalingskikker','In de klas','Even rustig worden'],['toets','Stil, we toetsen','In de klas','Rustig bord met timer'],['tafelrace','Tafelrace','In de klas','Sommen tegen de klok'],
['toetsaftellen','Tot de doorstroomtoets','Aftellen','Dagen tot 25 januari'],['zomer','Zomervakantie','Aftellen','Per regio'],['nieuwjaar','Oud en nieuw','Aftellen','Met vuurwerk'],['aftellen','Tot Kerst','Aftellen','Elke dag nieuw'],
['carnaval','Carnaval','Feestdagen','Alaaf!'],['pasen','Pasen','Feestdagen','Eieren zoeken'],['koningsdag','Koningsdag','Feestdagen','Oranje boven'],['sintmaarten','Sint-Maarten','Feestdagen','Lampionnen'],['halloween','Halloween','Feestdagen','Gezellig griezelen'],
['pakjes','Pakjesavond','Sinterklaas','Vallende pakjes'],['noten','Pepernotenregen','Sinterklaas','Het regent noten'],['dak','Schoen zetten','Sinterklaas','Pakjes door de schoorsteen'],['boot','Stoomboot','Sinterklaas','Met vuurwerk'],['sintrekenen','Sinterklaas-rekenen','Sinterklaas','Sommen met afteltijd'],
['sinterklaas-huis','Het Sinterklaashuis','Sinterklaas','3D huis, muziek'],['nieuwjaar-huis','Oud en nieuw-huis','Aftellen','3D huis, vuurwerk'],['atelier','Het Kerstatelier','Kerst','3D huis, muziek'],['kikkerhuis','Het Kikkerhuis','Kerst','3D huis, muziek'],['dorp','Kerstdorp','Kerst','Met muziek'],['slee','Slee in de lucht','Kerst','Met muziek'],['sneeuwpoppen','Sneeuwpoppen','Kerst','Met muziek'],['kerstboom','Kerstboom','Kerst','Twinkelende ballen'],['haard','Haardvuur','Kerst','Knapperend vuur'],['nacht','Kerstnacht','Kerst','Noorderlicht'],['sneeuw','Sneeuwbord','Kerst','Sneeuw en lichtjes'],['kerstrekenen','Kerst-rekenen','Kerst','Sommen met afteltijd']];
function dlGroups(){const mo=new Date().getMonth(),o=['In de klas','Aftellen','Feestdagen','Sinterklaas','Kerst'];if(mo>=10)return ['Sinterklaas','Kerst','In de klas','Aftellen','Feestdagen'];if(mo<=1)return ['In de klas','Aftellen','Feestdagen','Kerst','Sinterklaas'];return o}
function downloadsPanel(bare){
  const ic='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m-5-4l5 5 5-5M5 20h14"/></svg>';
  const pl='<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const cur=DLS.find(d=>d[0]===dlTab)||DLS[0];
  const tabs=DLS.map(d=>`<button type="button" class="dlt" role="tab" aria-selected="${d[0]===cur[0]}" data-dltab="${d[0]}">${d[1]}<i>${d[0]==='bord'?BORDEN.length:d[3].length}</i></button>`).join('');
  let body;
  if(cur[0]==='bord'){
    body=dlGroups().map((g,k)=>`<details class="dlgrp"${k===0?' open':''}><summary>${g}<i>${BORDEN.filter(b=>b[2]===g).length}</i></summary><div class="dlg">${BORDEN.filter(b=>b[2]===g).map(b=>{const h=b[0]==='sneeuw'?'../kerstpakket/schoolbord/':(b[0]==='atelier'||b[0]==='kikkerhuis')?'../digibord/huis/#'+b[0]:/^(dorp|haard|slee|sneeuwpoppen)$/.test(b[0])?'../digibord/huis/#'+b[0]:b[0]==='nacht'?'../digibord/huis/#noorderlicht':b[0].endsWith('-huis')?'../digibord/huis/#'+b[0].replace('-huis',''):'../digibord/bord/#'+b[0];return `<a class="dlc bd" href="${h}" target="_blank" rel="noopener"><img src="../digibord/thumbs/${b[0]}.jpg" alt="" loading="lazy" width="240" height="135"><span><b>${b[1]}</b><small>${pl} ${b[3]}</small></span></a>`}).join('')}</div></details>`).join('')+`<a class="dlall" href="../digibord/" target="_blank" rel="noopener">Alle borden op een pagina</a>`;
  }else{
    body=`<div class="dlg">${cur[3].map(x=>`<a class="dlc pf" href="${x.h}" target="_blank" rel="noopener">${x.th?`<img src="${x.th}" alt="" loading="lazy" width="150" height="212">`:`<span class="dlph" style="background:${cur[2]}">${ic}</span>`}<span><b>${x.t}</b><small>${x.m}</small></span><em class="dlb" style="background:${cur[2]}" aria-hidden="true">${ic}</em></a>`).join('')}</div>`;
  }
  return `<div class="panel dls${bare?' bare':''}" id="dlsPanel">${bare?'':'<h3>Downloads</h3>'}<p class="small" style="margin:${bare?'0':'-6px'} 0 10px">Gratis om te printen of te laten zien in de klas. Zonder reclame.</p><div class="dltabs" role="tablist">${tabs}</div>${body}<p class="small fbline">Mis je een werkblad? <button type="button" class="linkb" data-fb="Werkblad">Laat het ons weten</button></p></div>`;
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-dltab]');if(!t)return;dlTab=t.dataset.dltab;const P=document.getElementById('dlsPanel');if(P){P.outerHTML=downloadsPanel(P.classList.contains('bare'));const a=document.querySelector('.dlt[aria-selected=true]');if(a&&a.scrollIntoView)a.scrollIntoView({inline:'center',block:'nearest'})}});
if(location.hash==='#selftest')window.__dl=downloadsPanel;
function openPrint(sub,name){
  const items=[];const add=s=>{if(s==='rekenen'){const k=pick(REKEN);items.push({sub:s,skill:k,...GEN[k]()})}if(s==='taal')items.push({sub:s,...bankQ(pick(TAAL))});if(s==='lezen'){const t=pick(LEZEN.filter(x=>!x.lang));items.push({sub:s,passage:t,...bankQ(pick(t.q))})}};
  for(let i=0;i<20;i++)add(sub==='mix'?['rekenen','rekenen','taal','lezen'][i%4]:sub);
  const date=new Date().toLocaleDateString('nl-NL');
  $('#printSheet').innerHTML=`<div class="sheet-p"><div class="ph"><b><span class="bw" aria-hidden="true">t<svg class="bweye" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11.5" fill="#2FC468"/><circle cx="12" cy="12.6" r="7.6" fill="#fff"/><g class="fk-pup"><circle cx="12.6" cy="13.2" r="3.7" fill="#0E2A33"/><circle cx="13.9" cy="11.7" r="1.25" fill="#fff"/></g><g class="fk-lid"><ellipse cx="12" cy="12.6" rx="8.2" ry="8.2" fill="#2FC468" transform="scale(1 0)"/></g></svg>ets<span>kikker</span></span> oefenblad · ${esc(sub==='mix'?'Alles door elkaar':SUBNAME[sub])}</b><span>Naam: ${esc(name||'..................')} · ${date}</span></div><ol class="pq">${items.map(q=>`<li>${q.passage?`<div class="ppass"><b>${esc(q.passage.t)}</b> ${esc(q.passage.p)}</div>`:''}<div>${esc(q.q)}</div><div class="popts">${q.o.map((o,i)=>`<span>${'ABCD'[i]}. ${esc(o)}</span>`).join('')}</div></li>`).join('')}</ol></div>
  <div class="sheet-p pbreak"><div class="ph"><b>Antwoorden</b><span>${date}</span></div><ol class="pa">${items.map(q=>`<li><b>${'ABCD'[q.o.indexOf(q.a)]}. ${esc(q.a)}</b> <span>${esc(q.u)}</span></li>`).join('')}</ol></div>`;
  document.body.classList.add('show-print');
}
$('#aBody').addEventListener('click',async e=>{
  const g=e.target.closest('#kpGet');
  if(g){const out=$('#kpOut');g.disabled=true;
    try{const {data,error}=await sb.rpc('sprong_class_klaspas',{p_class:aClass});
      if(error||!data||!data.code){g.disabled=false;out.insertAdjacentHTML('beforeend','<p class="small" id="kpErr">'+(data&&data.error==='limiet'?'Je hebt al genoeg klaspassen gemaakt. Mail ons voor meer.':'Maken lukte niet. Probeer het opnieuw.')+'</p>');return}
      const tot=new Date(data.tot).toLocaleDateString('nl-NL',{day:'numeric',month:'long',year:'numeric'});
      out.innerHTML=`<div class="code-big num">${esc(data.code)}</div><div class="small">${data.gebruikt} van ${data.max} gezinnen hebben hem gebruikt. ${data.verlopen?'De code is verlopen. Mail ons voor een nieuwe.':'De code werkt tot '+tot+'.'}</div><button class="btn2" id="kpCopy" type="button" data-code="${esc(data.code)}" data-tot="${esc(tot)}" style="margin-top:10px">Kopieer klaspas-tekst</button>`;
    }catch(_){g.disabled=false}
    return}
  const c=e.target.closest('#kpCopy');
  if(c){const txt=`Beste ouders, onze klas oefent voor de doorstroomtoets met Toetskikker (reclamevrij, toetskikker.nl). Met deze klaspas is het 14 dagen gratis (de code werkt tot ${c.dataset.tot}). Open de app, ga naar Account en vul bij Cadeaubon deze code in: ${c.dataset.code}`;
    try{await navigator.clipboard.writeText(txt);toast('Tekst gekopieerd.')}catch(_){toast('Kopiëren lukte niet.')}}
});
$('#aBody').addEventListener('click',e=>{if(!window.__demoT)return;const t=e.target.closest('button,input,select,label');if(!t||t.closest('.kidsel [data-c],summary,#dlsPanel,#fbBox,#tKeyBtn,.tkseg'))return;e.stopPropagation();e.preventDefault();toast('Dit is een voorbeeld. De knoppen doen hier niets.')},true);
function shrinkImg(file){return new Promise(res=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{try{let sc=Math.min(1,1280/Math.max(im.width,im.height));for(let k=0;k<4;k++){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*sc));c.height=Math.max(1,Math.round(im.height*sc));const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);for(const q of [.72,.6,.5,.4]){const d=c.toDataURL('image/jpeg',q);if(d.length<=380000){URL.revokeObjectURL(u);return res(d)}}sc*=.7}}catch(_){}URL.revokeObjectURL(u);res(null)};im.onerror=()=>{URL.revokeObjectURL(u);res(null)};im.src=u})}
$('#aBody').addEventListener('change',async e=>{
  if(!e.target||e.target.id!=='fbFile')return;const f=e.target.files&&e.target.files[0],th=$('#fbThumb');if(!f)return;
  if(!/^image\/(png|jpeg)$/.test(f.type)){th.textContent='Kies een PNG of JPG.';e.target.value='';return}
  if(f.size>12*1024*1024){th.textContent='Dit plaatje is te groot.';e.target.value='';return}
  th.textContent='Plaatje verkleinen...';const d=await shrinkImg(f);
  if(!d){th.textContent='Dit plaatje lukt niet. Kies een ander.';window.__fbImg=null;return}
  window.__fbImg=d;th.innerHTML=`<img src="${d}" alt="Gekozen screenshot" style="height:44px;border-radius:8px;vertical-align:middle;margin-right:8px"><button type="button" class="linkb" id="fbRm">Weghalen</button>`;
});
const FBT=['Werkblad','Thema of vak','Functie','Fout gevonden','Iets anders'];
function feedbackPanel(){
  const lr=ME&&ME.role==='leraar';window.__fbT0=Date.now();window.__fbImg=null;
  return `<div class="panel" id="fbBox"><h3>Mis je iets?</h3><p class="small" style="margin:-6px 0 10px">${lr?'Een werkblad, thema of functie voor je klas? Of klopt er iets niet?':'Een werkblad, thema, vak of functie? Of klopt er iets niet?'} Laat het ons weten. We lezen alles.</p><div class="fbtypes" role="group" aria-label="Waar gaat het over">${FBT.map(t=>`<button type="button" data-ft="${t}" aria-pressed="${t==='Iets anders'}">${t}</button>`).join('')}</div><textarea id="fbMsg" class="fld" maxlength="500" rows="4" placeholder="Bijvoorbeeld: een werkblad over klokkijken voor groep 6" aria-label="Wat mis je?"></textarea><div class="fbfile"><input type="file" id="fbFile" accept="image/png,image/jpeg" hidden><button class="btn2" id="fbPick" type="button">Screenshot toevoegen</button><span id="fbThumb" class="small"></span></div><input id="fbWeb" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;height:0;opacity:0"><input id="fbMail" class="fld" type="email" inputmode="email" autocomplete="email" placeholder="Mailadres (niet verplicht)" aria-label="Mailadres, niet verplicht"><button class="btn2 dark" id="fbSend" type="button">Verstuur</button><div class="small" id="fbDone" role="status"></div></div>`;
}
$('#aBody').addEventListener('click',async e=>{
  const ft=e.target.closest('[data-ft]');if(ft){document.querySelectorAll('#fbBox [data-ft]').forEach(b=>b.setAttribute('aria-pressed',b===ft));return}
  const fb=e.target.closest('[data-fb]');if(fb){const bx=$('#fbBox');if(!bx)return;document.querySelectorAll('#fbBox [data-ft]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ft===fb.dataset.fb));try{bx.scrollIntoView({block:'center'})}catch(_){}const m=$('#fbMsg');if(m)setTimeout(()=>m.focus(),250);return}
  const pk=e.target.closest('#fbPick');if(pk){$('#fbFile').click();return}
  const rm=e.target.closest('#fbRm');if(rm){window.__fbImg=null;$('#fbThumb').textContent='';$('#fbFile').value='';return}
  const sd=e.target.closest('#fbSend');if(!sd)return;
  const msg=($('#fbMsg').value||'').trim(),mail=($('#fbMail').value||'').trim(),on=document.querySelector('#fbBox [data-ft][aria-pressed="true"]'),dn=$('#fbDone');
  if(msg.length<3){dn.textContent='Schrijf kort wat je mist.';return}
  if(!sb){dn.textContent='Versturen lukt nu niet. Probeer het later opnieuw.';return}
  let dev='';try{dev=localStorage.getItem('tk_dev')||'';if(!dev){dev=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now());localStorage.setItem('tk_dev',dev)}}catch(_){}
  sd.disabled=true;dn.textContent='';
  try{const {data,error}=await sb.rpc('sprong_feedback_add',{p_type:on?on.dataset.ft:'Iets anders',p_msg:msg,p_email:mail||null,p_device:dev||null,p_role:ME?ME.role:null,p_bijlage:window.__fbImg||null,p_hp:($('#fbWeb')||{}).value||'',p_ms:Date.now()-(window.__fbT0||Date.now())});
    if(error||!data||!data.ok){sd.disabled=false;dn.textContent=data&&data.error==='limiet'?'Je hebt vandaag al een paar berichten gestuurd. Probeer het morgen weer.':data&&data.error==='wacht'?'Wacht heel even en probeer het dan opnieuw.':data&&data.error==='plaatjes'?'Je hebt vandaag al twee screenshots gestuurd. Stuur dit bericht zonder screenshot, of probeer het morgen.':data&&data.error==='plaatje'?'Dit plaatje is te groot of niet goed. Kies een ander plaatje.':data&&data.error==='email'?'Dat mailadres klopt niet. Laat het leeg als je geen antwoord wilt.':'Versturen lukte niet. Probeer het opnieuw.';return}
    window.TKStat&&TKStat.event('feedback');$('#fbBox').innerHTML='<h3>Bedankt</h3><p class="small" style="margin:0">We lezen alles. Dit helpt om Toetskikker beter te maken.</p>';
  }catch(_){sd.disabled=false;dn.textContent='Versturen lukte niet. Probeer het opnieuw.'}
});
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
  const avg=(s.ready.rekenen+s.ready.taal+s.ready.lezen)/3;if(p.groep==8&&daysLeft(p)>0&&daysLeft(p)<=21&&avg<60)a.push(`De toets is over ${daysLeft(p)} dagen en de toetsklaar-meter staat nog laag. Elke dag een korte sprong helpt.`);
  return a.length?`<div class="alerts">${a.map(x=>`<div class="alert">${x}</div>`).join('')}</div>`:'';
}
const refLevel=v=>v>=75?'Het streefniveau (2F/1S) komt in zicht':v>=50?'Op weg naar het streefniveau (2F/1S)':'Nog bezig met de basis (niveau 1F)';

/* ---------- dashboard ---------- */
function helpPanel(p,s){
  if(!s.count)return '';const nm=esc(p.name);
  const grit=!s.stuck?'':s.solved?`<p class="grit"><b>${s.solved} van de ${s.stuck}</b> keer dat ${nm} vastliep, lukte het daarna zelf. Dat is oefenen in doorzetten.</p>`:`<p class="grit">${nm} liep ${s.stuck} keer vast deze week. Dat hoort bij leren.</p>`;
  return `<details class="panel setd acc helppanel"><summary>Als ${nm} vastzit</summary><div class="accb">${grit}<ol class="helpsteps"><li><b>Eerst even niks.</b> Niet redden en niet praten. Geef een paar seconden.</li><li><b>Dan één vraag.</b> Bijvoorbeeld: "Wat weet je al wel?"</li><li><b>Help bij één stapje.</b> Niet bij het hele antwoord.</li></ol><p class="small" style="margin:10px 0 0">In de app werkt het ook zo: de hint komt pas na een paar seconden en helpt maar met één stap.</p></div></details>`;
}
function kidDetail(p,who){
  const s=statsFor(p);const weak=s.skills.filter(x=>x.n>=3)[0];const nm=esc(p.name);const mm=n=>n===1?'minuut':'minuten';
  const lead=!s.count?`${nm} heeft deze week nog niet geoefend.`:weak&&weak.p<70?`${nm} oefende ${s.mins} ${mm(s.mins)} deze week. ${esc(SKILLNAME[weak.k])} gaat nog lastig (${weak.p}% goed).`:(s.count<10?`${nm} oefende ${s.mins} ${mm(s.mins)} deze week. Na een paar sprongen zie je hier hoe het gaat.`:`${nm} oefende ${s.mins} ${mm(s.mins)} deze week en doet het goed.`);
  const mx=Math.max(10,...s.days14.map(d=>d.m));
  const tl=Math.ceil((trialEnd(p)-Date.now())/864e5),slim=who==='ouder'&&p.created&&tl>=1&&tl<=3&&!p.paid&&!S.settings.paid&&!owns(p,'toetspas')?`<button class="trialslim" data-tab="ouder" data-jump="cmp"><b>Proefweek: nog ${tl} ${tl===1?'dag':'dagen'}</b><span>Wat blijft gratis?</span></button>`:'';
  return `<p class="lead">${lead}</p>${slim}${who==='ouder'&&s.count?alertsFor(p,s):''}
  <div class="kpis">
    <div class="kpi"><small>Minuten deze week</small><b class="num">${s.mins}</b></div>
    <div class="kpi"><small>Vragen gemaakt</small><b class="num">${s.count}</b></div>
    <div class="kpi"><small>Goed beantwoord${s.count<10?' (na 10 vragen)':''}</small><b class="num">${s.acc==null||s.count<10?'–':s.acc+'%'}</b></div>
    <div class="kpi"><small>Dagen geoefend</small><b class="num">${s.activeDays} / 7</b></div>
  </div>
  ${planPanel(p,s,who)}
  ${meterPanel(p,s,who)}
  <div class="panel"><h3>Oefentijd per dag</h3>${s.days14.filter(d=>d.m).length&&s.days14.filter(d=>d.m).length<3?`<p class="small" style="margin:0"><b>${s.days14.filter(d=>d.m).length} van de laatste 14 dagen geoefend.</b> Het diagram komt als er meer dagen zijn.</p>`:''}${s.days14.filter(d=>d.m).length<3?'':''}${s.days14.every(d=>!d.m)?'<div class="empty">Nog niet geoefend in de laatste 14 dagen.</div>':''}<div class="bars sm"${s.days14.filter(d=>d.m).length<3?' hidden':''}>${s.days14.map(d=>`<div title="${Math.round(d.m)} min"><i class="${d.today?'today':''}" style="height:${d.m/mx*100}%"></i></div>`).join('')}</div><div class="blab"${s.days14.filter(d=>d.m).length<3?' hidden':''}>${s.days14.map(d=>`<span>${WD[d.d.getDay()]}</span>`).join('')}</div>${s.days14.filter(d=>d.m).length<3?'':'<p class="small" style="margin:8px 0 0">Laatste 14 dagen, in minuten. Groen is vandaag.</p>'}</div>
  <details class="panel setd acc"><summary>Vaardigheden, zwakste eerst</summary><div class="accb">${s.skills.length?skillsHtml(s.skills.slice(0,3),who)+(s.skills.length>3?`<details class="more"><summary>Toon alle ${s.skills.length}</summary>${skillsHtml(s.skills.slice(3),who)}</details>`:''):'<div class="empty">Nog geen gegevens. Na een paar sprongen staat hier wat goed gaat en wat lastig is.</div>'}</div></details>
  <details class="panel setd acc"><summary>Wat ${nm} deed</summary><div class="accb">${logHtml(p)}</div></details>
  ${who==='ouder'?helpPanel(p,s):''}`;
}
function logHtml(p){
  const L=(p.log||[]).slice(-40).reverse();if(!L.length)return '<div class="empty">Nog niets gedaan. Zodra er een sprong is gemaakt, zie je hier de vragen.</div>';
  let prev='';const row=x=>{const t=ago(x.t),sh=t!==prev;prev=t;return `<li><span class="m ${x.ok?'y':'n'}">${x.ok?'✓':'✗'}</span><div>${esc(x.q)}${x.ok?'':`<br><small>Koos ${esc(x.g)}, goed is ${esc(x.a)}</small>`}</div><small class="num">${sh?t:''}</small></li>`};
  const first=L.slice(0,5).map(row).join(''),rest=L.slice(5).map(row).join('');
  return `<ul class="log">${first}</ul>${rest?`<details class="more"><summary>Toon meer (${L.length-5})</summary><ul class="log">${rest}</ul></details>`:''}`;
}
function meterPanel(p,s,who){
  const nm=esc(p.name),few=s.count<10;
  const rows=few?'<div class="empty">Eerste dagen, goed begin. Na 10 vragen zie je hier hoe ver '+nm+' is.</div>':['rekenen','taal','lezen'].map(k=>`<div class="row"><span>${SUBNAME[k]}</span><div class="meter"><i class="${cls(s.ready[k])}" style="width:${s.ready[k]}%"></i></div><em class="num">${s.ready[k]}%</em></div><div class="small" style="margin:-4px 0 8px">${refLevel(s.ready[k])}</div>`).join('');
  const weak=s.skills.filter(x=>x.n>=3)[0];
  const tips=`${s.afk>=1?`<div class="tip"><b>Afgehaakt, niet fout:</b> ${nm} stopte deze week ${s.afk} keer halverwege een ronde${s.afkTop?`, vooral bij ${esc(s.afkTop)}`:''}. Dat telt niet mee in het percentage goed.${s.afk>=3?(who==='leraar'?' Kies een kortere opdracht of start het eerst samen.':' Probeer een kortere ronde, of start samen en laat het laatste stukje zelf doen.'):''}</div>`:''}
    ${s.guess>=3?`<div class="tip warn"><b>Let op:</b> ${nm} klikte deze week ${s.guess} keer heel snel een fout antwoord. Misschien wordt er gegokt.${who==='leraar'?'':' Zit er even bij of zet het voorlezen aan.'}</div>`:''}`;
  return `<div class="panel"><h3>Hoe ver is ${nm}?</h3><p class="small" style="margin:-6px 0 10px">Hoe klaar ${nm} is voor de toets. Een schatting, geen echte uitslag. 1F is het basisniveau, 2F/1S het streefniveau aan het eind van groep 8.</p>${rows}${tips}${proefList(p)}</div>`;
}
function proefList(p){const r=(p.rounds||[]).filter(x=>x.sub==='proef').slice(-5).reverse();if(!r.length)return '';return `<h3 style="margin-top:14px">Proeftoetsen</h3><ul class="plan">${r.map(x=>`<li>${new Date(x.t).toLocaleDateString('nl-NL',{day:'numeric',month:'short'})}: <b class="num">${Math.round(x.n/x.tot*100)}%</b> goed (${x.n} van ${x.tot})</li>`).join('')}</ul>${(()=>{const l=(p.proef||[]).slice(-1)[0];return l&&l.weak&&l.weak.length?`<p class="small">Bij de laatste proeftoets ging dit het vaakst mis: <b>${l.weak.map(k=>esc(SKILLNAME[k]||k)).join(', ')}</b>. Daar valt de meeste winst te halen.</p>`:''})()}`}
function planPanel(p,s,who){
  const wk=s.skills.filter(x=>x.n>=3)[0],prevM=Math.round(s.days14.slice(0,7).reduce((a,d)=>a+d.m,0)),nmx=esc(p.name);
  const goal=p.weekGoal||60,pct=Math.min(100,Math.round(s.mins/goal*100));const dl=daysLeft(p);
  const focus=s.skills.filter(x=>x.n>=3&&x.p<75).slice(0,3).map(x=>SKILLNAME[x.k]||x.k);
  const untried=[...Object.keys(GEN),'werkwoorden','spelling','leestekens','woordenschat','grammatica'].filter(k=>!(p.log||[]).some(x=>x.skill===k)).slice(0,2).map(k=>SKILLNAME[k]||k);
  const R=34,C=2*Math.PI*R;const rd=s.ready;const rav=rd?Math.round((rd.rekenen+rd.taal+rd.lezen)/3):null;
  return `<div class="panel weekp"><div class="ringp"><svg viewBox="0 0 90 90" class="ring" aria-hidden="true"><circle cx="45" cy="45" r="${R}" fill="none" stroke="var(--tint)" stroke-width="10"/><circle cx="45" cy="45" r="${R}" fill="none" stroke="var(--lily)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-pct/100)}" transform="rotate(-90 45 45)"/></svg><div><h3 style="margin-bottom:4px">Deze week</h3><b class="num big2">${s.mins} van ${goal} min</b><div class="small">${pct>=100?'Doel gehaald deze week!':`Nog ${goal-s.mins} minuten te gaan.`}${prevM>0?` Week daarvoor: ${prevM} min.`:''}</div>${p.groep==8&&dl>0?`<div class="small">Nog ${dl} dagen tot de toets</div>`:''}</div></div>
  ${who==='ouder'?`<div class="nextstep"><b>Voor vandaag</b>${wk&&wk.p<75?`Laat ${nmx} een ronde <b class="nsk">${esc(SKILLNAME[wk.k]||wk.k)}</b> doen. Tik op het startscherm op "Oefen je lastige vragen".`:s.count?`Eén sprong is genoeg. Daar wordt ${nmx} elke dag een beetje beter van.`:`Laat ${nmx} de eerste sprong doen. Het duurt ongeveer 5 minuten.`}</div>`:''}
  <ul class="plan">${focus.length?`<li><b>Extra aandacht:</b> ${esc(focus.join(', '))}</li>`:(s.count<10?'<li><b>Eén sprong per dag is genoeg.</b> Na een paar sprongen staat hier wat extra aandacht nodig heeft.</li>':'<li><b>Mooi bezig:</b> geen vaardigheid onder de 75% goed.</li>')}${untried.length?`<li><b>Nog niet geoefend:</b> ${esc(untried.join(', '))}</li>`:''}${wk&&TIPS[wk.k]?`<li><b>${who==='leraar'?'Instructie-idee':'Tip voor thuis'}:</b> ${esc(TIPS[wk.k])}</li>`:''}</ul></div>`;
}
const loading='<div class="empty"><span class="spin"></span>Gegevens ophalen...</div>';
let aTab='ouder',aKid=null,ADM=false,ADMU=null;
$('#aTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;aTab=b.dataset.t;renderAdmin()});
$('#aBody').addEventListener('click',async e=>{const t=e.target.closest('[data-tab]');if(t){aTab=t.dataset.tab;if(t.dataset.reg)authMode='register';await renderAdmin();if(t.dataset.jump){const el=t.dataset.jump==='cmp'?(document.querySelector('#aBody .cmpwrap')||document.querySelector('#aBody .panel.lid, #aBody .panel.shop')):document.querySelector('#aBody .panel.lid, #aBody .panel.shop');if(el){try{el.scrollIntoView({block:'start'})}catch(_){}window.scrollBy(0,-70)}}else window.scrollTo(0,0)}});
async function renderAdmin(){
  const B=$('#aBody');const my=++busy;
  if(sb&&ME===null){try{await loadMe()}catch(e){}}
  if(sb&&ME&&ADMU!==ME.user.id){ADMU=ME.user.id;ADM=false;try{const {data}=await sb.rpc('sprong_is_admin');ADM=data===true}catch(e){}}
  if(!ME){ADMU=null;ADM=false}
  if(ME&&ME.role==='leraar'&&!ADM&&aTab==='ouder')aTab='leraar';
  document.querySelectorAll('#aTabs button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.t===aTab);if(b.dataset.t==='leraar')b.hidden=!!(ME&&ME.role==='ouder'&&!ADM);if(b.dataset.t==='ouder')b.hidden=!!(ME&&ME.role==='leraar'&&!ADM)});
  await loadLaunch();
  if(my!==busy)return;
  $('#who').textContent=ME?(ME.role==='leraar'?'Leraar · ':'Ouder · ')+ME.user.email:'Niet ingelogd';
  window.__demoT=false;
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
  if(!list.length){B.innerHTML=`${online?'':banner()}<div class="emptykid">${frog('#17964A',72,'blij','')}<div><b>Nog geen kind toegevoegd</b><span class="small">Laat je kind hier een eigen kikker maken. Oefent je kind op een ander apparaat? Koppel het met de code uit dat apparaat.</span><div class="acts2"><button class="btn2 dark" id="ekAdd">Kind toevoegen</button><button class="btn2" id="ekPair">Ik heb een koppelcode</button></div></div></div>${shopPanel()}${printPanel()}${downloadsPanel()}${feedbackPanel()}${reviewPanel()}`;bindShop();bindReview();document.querySelectorAll('[data-print]').forEach(b=>b.onclick=()=>openPrint(b.dataset.print,''));$('#ekAdd').onclick=()=>{show('welkom');setTimeout(()=>$('#addProf')&&$('#addProf').click(),60)};$('#ekPair').onclick=()=>{show('welkom');setTimeout(()=>$('#pairOpen').click(),60)};return}
  if(!list.find(p=>p.id===aKid))aKid=list[0].id;
  const p=list.find(x=>x.id===aKid);
  const isLocal=!p.remote;
  let acts='';
  if(online&&isLocal&&!p.remoteId)acts=`<div class="panel acts"><div><b>${esc(p.name)} staat alleen op dit apparaat.</b><div class="small">Koppel aan je account. Dan zie je de voortgang ook op je eigen telefoon en kan de leraar meekijken als je dat wilt.</div></div><button class="btn2 dark" id="linkBtn">Koppel aan mijn account</button></div>`;
  let setup='';
  if(online&&p.remote)setup=`<details class="panel setd"><summary>Koppelen en klas</summary><div class="wrapacts">
     <div class="act"><b>Ander apparaat koppelen</b><div class="small">Maak een code. Vul die op de tablet van je kind in bij "Code gekregen?" op het startscherm.</div><div id="pairOut"></div><button class="btn2" id="pairBtn">Maak koppelcode</button></div>
     <div class="act"><b>Klas</b><div class="small">${p.className?`Zit in <b>${esc(p.className)}</b>. De leraar ziet alleen de bijnaam en de oefenresultaten.`:'Vul de klascode van de leraar in. Dan kan de leraar de oefenresultaten zien.'}</div>
       <div class="inrow"><input class="fld" id="classCode" maxlength="6" placeholder="Klascode" autocomplete="off" aria-label="Klascode"><button class="btn2" id="joinBtn">Opslaan</button>${p.className?'<button class="btn2 red" id="leaveBtn">Uit klas</button>':''}</div></div>
     <div class="act" id="klasAct"><b>Klasvijver en vrienden</b><div class="small">Laden...</div></div>
     </div></details><details class="panel setd"><summary>Instellingen voor ${esc(p.name)}</summary><div class="wrapacts">
       <div class="act setg"><b>Oefenen</b><div class="small">Geldt op elk apparaat van je kind.</div>
       <label class="srow">Sprongen per dag <select id="kMax">${[1,2,3,4,5,6,8,10].map(n=>`<option ${n==(p.maxRounds||3)?'selected':''}>${n}</option>`).join('')}</select></label>
       <label class="srow">Weekdoel <select id="kGoal">${[30,45,60,90,120,180].map(n=>`<option value="${n}" ${n==(p.weekGoal||60)?'selected':''}>${n} min</option>`).join('')}</select></label>
       <label class="srow" style="flex-wrap:wrap">Beloning bij weekdoel <input class="fld" id="kReward" maxlength="60" placeholder="Bijv. samen pannenkoeken bakken" value="${esc(p.reward||'')}" style="flex:1;min-width:180px"></label>
       <label class="srow">Vragen voorlezen <input type="checkbox" id="kRead" ${p.voorlezen?'checked':''}></label></div>
       <div class="act setg"><b>Toets</b><div class="small">Dan passen de proeftoets en het aftellen zich aan.</div>
       <label class="srow" style="flex-wrap:wrap">Welke doorstroomtoets maakt de school? <select id="kToets"><option value="">Weet ik nog niet</option>${Object.entries(TOETSEN).map(([k,v])=>`<option value="${k}" ${p.toets===k?'selected':''}>${v.n}</option>`).join('')}</select></label>
       <div class="small" style="margin:-4px 0 8px">Staat in de nieuwsbrief of weet de leraar. Weet je het niet? Laat het zo staan, dan oefent ${esc(p.name)} met een gewone toets.</div>
       <label class="srow" style="flex-wrap:wrap">Datum van de toets <input class="fld" type="date" id="kDatum" min="2026-12-01" max="2032-12-31" value="${esc(p.toetsDatum||'')}" style="max-width:180px"></label></div>
       <div class="act setg"><b>Herinnering</b><div class="small">Een seintje als ${esc(p.name)} op een oefendag nog niet geoefend heeft.</div>
       <div class="srow" style="flex-wrap:wrap"><span>Oefendagen</span><span class="days" id="kDays">${['ma','di','wo','do','vr','za','zo'].map((d,i)=>`<button type="button" aria-pressed="${(p.planDays||[1,2,3,4,5]).includes(i+1)}" data-d="${i+1}">${d}</button>`).join('')}</span></div>
       <label class="srow">Seintje op oefendagen <input type="checkbox" id="kRemind" ${p.remind?'checked':''}></label>
       <div class="small" style="margin:-4px 0 4px">Eén melding per dag, rond de tijd dat je kind meestal oefent. Na 3 gemiste seintjes stopt het vanzelf. Je kind moet meldingen één keer toestaan.</div></div>
       <details class="kfoc more2"><summary>Meer opties</summary>
       <div class="srow" style="display:block"><b>Niveau per vak</b><div class="small">Kies Makkelijker als iets te lastig is, Uitdagender als het te simpel is.</div></div>
       ${['rekenen','taal','lezen'].map(sb2=>`<label class="srow">${SUBNAME[sb2]} <select class="kNiv" data-s="${sb2}">${[[-1,'Makkelijker'],[0,'Gewoon'],[1,'Uitdagender']].map(([v,n])=>`<option value="${v}" ${v==((p.niv||{})[sb2]||0)?'selected':''}>${n}</option>`).join('')}</select></label>`).join('')}
       <details class="kfoc"><summary>Alleen bepaalde onderwerpen oefenen${(p.focus||[]).length?` (${p.focus.length} gekozen)`:''}</summary><div class="small">Niets aangevinkt betekent: alles door elkaar. Handig als je kind bijvoorbeeld extra wil oefenen met breuken.</div><div class="kfocg" id="kFocus">${[...REKEN,...TAALSK].map(k=>`<button type="button" aria-pressed="${(p.focus||[]).includes(k)}" data-k="${k}">${esc(SKILLNAME[k]||k)}</button>`).join('')}</div></details>
       <label class="srow"><span>Vakantie of ziek? Pauzeer de reeks<br><span class="small">Bij vakantie of ziekte blijft de reeks staan${p.pauseUntil&&new Date(p.pauseUntil)>=new Date(new Date().toDateString())?`, nu tot ${new Date(p.pauseUntil).toLocaleDateString('nl-NL',{day:'numeric',month:'long'})}`:''}</span></span><select id="kPause"><option value="0">Niet</option><option value="7">1 week</option><option value="14">2 weken</option><option value="21">3 weken</option></select></label>
       <label class="srow"><span>Spellen pas na de sprong<br><span class="small">Eerst de sprong van vandaag, dan gaan de spellen open</span></span><input type="checkbox" id="kGamesAfter" ${p.gamesAfter?'checked':''}></label></details>
       <div class="srow dangerrow" style="flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--line,#e6e0d0)"><span><b>Kind verwijderen</b><br><span class="small">Wist ${esc(p.name)}, alle oefendata en de koppeling. Dit kan niet ongedaan worden.</span></span><button class="btn2 red" id="kidDel">Verwijderen</button></div></div>
   </div></details>`;
  B.innerHTML=`${online?'':banner()}<div class="kidsel">${list.map(k=>`<button aria-pressed="${k.id===aKid}" data-k="${esc(k.id)}">${frog(k.c,32)}${esc(k.name)}${!k.remote&&online?' <small class="dev">niet gekoppeld</small>':''}</button>`).join('')}${online?'<button class="kidmng" data-tab="account" aria-label="Kinderen beheren"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1 11-11-3-3L5 16z"/></svg>Beheren</button>':''}</div>${acts}${kidDetail(p,'ouder')}${setup}${shopPanel()}${printPanel()}${downloadsPanel()}${feedbackPanel()}${reviewPanel()}`;
  B.querySelector('.kidsel').onclick=e=>{const b=e.target.closest('button[data-k]');if(b){aKid=b.dataset.k;renderAdmin()}};
  bindShop();bindReview();document.querySelectorAll('[data-print]').forEach(b=>b.onclick=()=>openPrint(b.dataset.print,p.name));
  const lb=$('#linkBtn');if(lb)lb.onclick=async()=>{lb.disabled=true;const {data,error}=await sb.rpc('sprong_link_kid',{p_nickname:p.name,p_color:p.c,p_groep:p.groep});if(error){toast(errText(error));lb.disabled=false;return}p.key=data.device_key;p.remoteId=data.id;p.sl=0;p.sr=0;save();await syncKid(p);RK=null;aKid='r_'+data.id;toast(p.name+' is gekoppeld.');renderAdmin()};
  const pb=$('#pairBtn');if(pb)pb.onclick=async()=>{pb.disabled=true;const {data,error}=await sb.rpc('sprong_make_pair_code',{p_kid:p.remoteId});pb.disabled=false;if(error){toast(errText(error));return}$('#pairOut').innerHTML=`<div class="code-big num">${esc(data.slice(0,4))} ${esc(data.slice(4))}</div><div class="small">30 minuten geldig, 1 keer te gebruiken.</div>`};
  if($('#klasAct'))klasParent(p);
  const jb=$('#joinBtn');if(jb)jb.onclick=async()=>{const c=$('#classCode').value.trim();if(c.length<6){toast('Een klascode heeft 6 tekens.');return}jb.disabled=true;const {data,error}=await sb.rpc('sprong_join_class',{p_kid:p.remoteId,p_code:c});jb.disabled=false;if(error){toast(errText(error));return}toast(p.name+' zit nu in '+data.name+'.');RK=null;renderAdmin()};
  const saveKid=async patch=>{const {error}=await sb.from('sprong_kids').update(patch).eq('id',p.remoteId);if(error){toast(errText(error));return}Object.assign(p,{maxRounds:patch.max_rounds??p.maxRounds,weekGoal:patch.week_goal_min??p.weekGoal,voorlezen:patch.voorlezen??p.voorlezen});toast('Opgeslagen.')};
  {const kp=$('#kPause');if(kp)kp.onchange=async()=>{const n=+kp.value;const d=n?new Date(Date.now()+n*864e5).toLocaleDateString('sv-SE'):null;const {error}=await sb.from('sprong_kids').update({pause_until:d}).eq('id',p.remoteId);if(error){toast(errText(error));return}p.pauseUntil=d;save();toast(n?`Reeks gepauzeerd tot ${new Date(d).toLocaleDateString('nl-NL',{day:'numeric',month:'long'})}.`:'Pauze staat uit.')}}
  {const ga=$('#kGamesAfter');if(ga)ga.onchange=async()=>{p.gamesAfter=ga.checked;await saveKid({games_after:ga.checked})};document.querySelectorAll('.kNiv').forEach(sel=>sel.onchange=async()=>{p.niv={...(p.niv||{}),[sel.dataset.s]:+sel.value};await saveKid({niv:p.niv})});const kf=$('#kFocus');if(kf)kf.onclick=async e=>{const b=e.target.closest('button');if(!b)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');p.focus=[...kf.querySelectorAll('[aria-pressed=true]')].map(x=>x.dataset.k);await saveKid({focus:p.focus})}}
  const km=$('#kMax');if(km){$('#kDays').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');const days=[...$('#kDays').querySelectorAll('[aria-pressed=true]')].map(x=>+x.dataset.d);p.planDays=days;saveKid({plan_days:days})};$('#kReward').onchange=e=>{p.reward=e.target.value.trim();saveKid({reward:p.reward||null})};$('#kRemind').onchange=e=>{p.remind=e.target.checked;saveKid({remind:p.remind})};$('#kToets').onchange=e=>{p.toets=e.target.value||null;saveKid({toets:p.toets})};$('#kDatum').onchange=e=>{p.toetsDatum=e.target.value||null;saveKid({toets_datum:p.toetsDatum})};km.onchange=e=>saveKid({max_rounds:+e.target.value});$('#kGoal').onchange=e=>saveKid({week_goal_min:+e.target.value});$('#kRead').onchange=e=>saveKid({voorlezen:e.target.checked})}
  {const kd=$('#kidDel');if(kd)kd.onclick=async()=>{if(!kd.dataset.sure){kd.dataset.sure=1;kd.textContent='Zeker? Tik nog een keer';return}kd.disabled=true;const {data,error}=await sb.rpc('sprong_kid_delete',{p_kid:p.remoteId});if(error||!data){toast(error?errText(error):'Verwijderen lukte niet.');kd.disabled=false;return}S.profiles=S.profiles.filter(x=>x.remoteId!==p.remoteId);save();RK=null;aKid=null;toast(p.name+' is verwijderd.');renderAdmin()}}
  const lv=$('#leaveBtn');if(lv)lv.onclick=async()=>{const {error}=await sb.rpc('sprong_join_class',{p_kid:p.remoteId,p_code:''});if(error){toast(errText(error));return}RK=null;renderAdmin()};
}
function banner(){return sb?`<div class="panel acts"><div><b>Kijk mee op je eigen telefoon</b><div class="small">Maak een gratis ouder-account en koppel je kind. Je ziet dan overal wat je kind oefent.</div></div><button class="btn2 dark" data-tab="account" data-reg="1">Account maken</button></div>`:''}
async function renderLeraar(B,my){
  const asDemo=ADM&&!(ME&&ME.role==='leraar');window.__demoT=!!asDemo;
  if(asDemo){RC=[{id:'demo',name:'Groep 8B (voorbeeld)',code:'ABC123',race:true,klas_on:true,stickers_on:true}];aClass='demo';RCK.demo=demoClass()}
  if(!(ME&&ME.role==='leraar')&&!asDemo){
    const rows=demoClass();
    B.innerHTML=`<div class="panel acts"><div><b>${ADM?'Beheerder: zo ziet een leraar het.':ME?'Je bent ingelogd als ouder.':'Ben je leraar?'}</b><div class="small">${ADM?'Dit is de voorbeeldklas. Echte klassen staan in beheer onder Leraren en klassen.':ME?'Maak een leraar-account met een ander e-mailadres om klassen te beheren.':'Maak een gratis leraar-account. Je krijgt een klascode die ouders invullen bij hun kind.'}</div></div>${ME?'':'<button class="btn2 dark" data-tab="account">Leraar-account maken</button>'}</div>
    <p class="lead">Voorbeeldklas: zo ziet jouw overzicht eruit.</p><p class="small" style="margin:-8px 0 14px">Verzonnen leerlingen, alleen als voorbeeld.</p>
    <div class="panel"><h3>Gratis klaspas voor ouders <span class="pill y" style="vertical-align:middle">Voorbeeld</span></h3><p class="small" style="margin:-6px 0 10px">Ouders die deze code invullen, krijgen Toetskikker 14 dagen gratis. De code werkt 14 dagen. Ze vullen hem in bij Account, onder Cadeaubon.</p><div class="code-big num">KLAS-AB3K-9XMQ</div><div class="small">3 van 40 gezinnen hebben hem gebruikt. De code werkt nog 14 dagen.</div><button class="btn2" type="button" disabled style="margin-top:10px">Kopieer klaspas-tekst</button></div>
    ${classTable(rows,true)}${feedbackPanel()}`;return}
  if(RC===null||(aClass&&!RCK[aClass])){B.innerHTML=loading;await loadTeacher();if(my!==busy)return}
  const cl=RC.find(c=>c.id===aClass);const rows=cl?(RCK[aClass]||[]):[];
  B.innerHTML=`${asDemo?'<div class="panel acts"><div><b>Beheerder: dit is de voorbeeldklas.</b><div class="small">Je ziet de hele leraren-pagina met verzonnen leerlingen. De knoppen doen hier niets. Echte klassen en leraren staan in beheer.</div></div></div>':''}<div class="kidsel">${RC.map(c=>`<button aria-pressed="${c.id===aClass}" data-c="${esc(c.id)}">${esc(c.name)}</button>`).join('')}
    <span class="inrow"><input class="fld" id="newClass" maxlength="40" placeholder="Nieuwe klas" aria-label="Naam nieuwe klas"><button class="btn2" id="newClassBtn">Maak klas</button></span></div>
    ${cl?`${(()=>{const inv=`<details class="panel setd acc" id="invP"${rows.length?'':' open'}><summary>Ouders uitnodigen</summary><div class="accb"><div><div class="small">Klascode voor ${esc(cl.name)}</div><div class="code-big num">${esc(cl.code)}</div><div class="small">Geef deze code aan ouders. Zij vullen hem in bij hun kind. Zo geven ouders zelf toestemming.</div><button class="btn2" id="copyCode" style="margin-top:10px">Kopieer tekst voor ouders</button></div>
    <div id="kpPanel" class="kpsub"><b>Gratis klaspas</b><p class="small" style="margin:4px 0 10px">Wil je ouders ook 14 dagen gratis Toetskikker geven? Maak een klaspas. De code werkt 14 dagen. Ouders vullen hem in bij Account, onder Cadeaubon.</p><div id="kpOut"><button class="btn2 dark" id="kpGet" type="button">Maak klaspas</button></div></div></div></details>`;
    window.__inv=inv;return ''})()}
    ${rows.length?'':'<div class="nextstep"><b>Eerste stap</b>Geef de klascode aan de ouders. Zodra zij hem invullen, verschijnen de leerlingen hier.</div>'}
    ${rows.length?'':window.__inv}
    ${rows.length?classTable(rows,false):'<div class="empty">Nog geen leerlingen in deze klas. Zodra ouders de klascode invullen, verschijnen ze hier.</div>'}
    <div id="student"></div>
    ${rows.length?window.__inv:''}
    <div class="panel" id="taskPanel"><b>Weektaken</b><div class="small">Zet een taak klaar voor de hele klas. Leerlingen zien hem bovenaan in de app.</div><div id="taskList" class="small" style="margin:8px 0">Laden...</div>
      <div class="tkform"><button type="button" class="pickbtn" id="tKeyBtn" aria-haspopup="dialog"><span><small>Wat gaan ze oefenen?</small><b id="tKeyLbl">Rekenen (alles)</b></span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><input type="hidden" id="tKey" value="sub:rekenen">
      <div class="tklab">Hoeveel vragen goed?</div><div class="seg tkseg" data-for="tN">${[20,30,50,80].map(n=>`<button type="button" aria-pressed="${n===30}" data-v="${n}">${n}</button>`).join('')}</div><input type="hidden" id="tN" value="30">
      <div class="tklab">Hoe lang hebben ze de tijd?</div><div class="seg tkseg" data-for="tD">${[['3','3 dagen'],['7','1 week'],['14','2 weken']].map(([v,l])=>`<button type="button" aria-pressed="${v==='7'}" data-v="${v}">${l}</button>`).join('')}</div><input type="hidden" id="tD" value="7">
      <button class="btn2 dark" id="tAdd" type="button">Taak klaarzetten</button></div></div></div>
    <details class="panel setd acc"><summary>Klasinstellingen</summary><div class="accb">
    <div class="panel"><label class="srow" style="margin:0"><span><b>Klasrace</b><br><span class="small">Leerlingen zien in de app wie deze week de meeste vragen goed heeft. Alleen bijnamen, alleen deze klas. Je zet het zelf aan of uit.</span></span><input type="checkbox" id="raceOn" ${cl.race?'checked':''} style="width:24px;height:24px"></label></div>
    <div class="panel"><label class="srow" style="margin:0"><span><b>Klasvijver</b><br><span class="small">Leerlingen met toestemming van hun ouders zien elkaars kikker en huisje en een gezamenlijk weekdoel. Geen chat, geen scores.</span></span><input type="checkbox" id="klasOnT" ${cl.klas_on?'checked':''}></label>
    <label class="srow" style="margin:10px 0 0"><span><b>Stickers</b><br><span class="small">Vaste plaatjes zonder tekst, max 10 per kind per dag.</span></span><input type="checkbox" id="stkOnT" ${cl.stickers_on!==false?'checked':''}></label>
    <div class="inrow" style="margin-top:10px;flex-wrap:wrap"><button class="btn2" id="newCodeBtn">Nieuwe klascode</button><select id="kickSel" class="fld" style="flex:1;min-width:150px"><option value="">Leerling uit klas halen...</option></select><button class="btn2 red" id="kickBtn">Haal eruit</button></div></div>
    </div></details>
    <details class="panel setd acc"><summary>Downloads</summary><div class="accb">${downloadsPanel(true)}</div></details>${feedbackPanel()}`:'<div class="empty">Maak je eerste klas om te beginnen.</div>'}`;
  B.querySelector('.kidsel').onclick=e=>{const b=e.target.closest('button[data-c]');if(b){aClass=b.dataset.c;aStudent=null;renderAdmin()}};
  {const tl=$('#taskList');if(tl){const drawT=async()=>{if(asDemo){tl.textContent='Nog geen taken.';return}const {data,error}=await sb.rpc('sprong_tasks_list',{p_class:cl.id});if(error){tl.textContent='Taken laden lukte niet.';return}tl.innerHTML=(data||[]).length?data.map(t=>{const done=t.kids.filter(k=>k.v>=t.n).length;return `<details class="tk"><summary><b>${esc(t.title)}</b> · tot ${new Date(t.due).toLocaleDateString('nl-NL',{day:'numeric',month:'short'})} · ${done} van ${t.kids.length} klaar <button class="btn2 red" data-del="${t.id}" style="float:right;padding:2px 10px">Weg</button></summary>${t.kids.map(k=>`<div class="row"><span>${esc(k.nickname)}</span><div class="meter"><i style="width:${k.v/t.n*100}%"></i></div><em class="num">${k.v}/${t.n}</em></div>`).join('')||'Nog geen leerlingen.'}</details>`}).join(''):'Nog geen taken.';tl.querySelectorAll('[data-del]').forEach(b=>b.onclick=async e=>{e.preventDefault();if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Zeker?';return}await sb.rpc('sprong_task_delete',{p_id:+b.dataset.del});drawT()})};drawT();$('#tAdd').onclick=async()=>{const [kind,key]=$('#tKey').value.split(':');const n=+$('#tN').value;const nm=kind==='sub'?SUBNAME[key]:(SKILLNAME[key]||key);const {error}=await sb.rpc('sprong_task_create',{p_class:cl.id,p_title:`${n} vragen goed: ${nm}`,p_kind:kind,p_key:key,p_n:n,p_days:+$('#tD').value});if(error){toast(/too_many/.test(error.message)?'Maximaal 5 taken tegelijk.':'Opslaan lukte niet.');return}toast('Taak staat klaar.');drawT()}}}
  B.querySelectorAll('.tkseg').forEach(g=>g.onclick=e=>{const b=e.target.closest('button[data-v]');if(!b)return;g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#'+g.dataset.for).value=b.dataset.v});
  {const kb=$('#tKeyBtn');if(kb)kb.onclick=()=>openTaskPick($('#tKey').value,v=>{$('#tKey').value=v;$('#tKeyLbl').textContent=taskLabel(v)})}
  {const ko=$('#klasOnT'),so=$('#stkOnT');const sv=async()=>{const {data,error}=await sb.rpc('sprong_class_klas_set',{p_class:cl.id,p_on:ko.checked,p_stickers:so.checked});if(error||!data){toast('Opslaan lukte niet.');return false}cl.klas_on=ko.checked;cl.stickers_on=so.checked;toast('Opgeslagen.');return true};
    if(ko)ko.onchange=async()=>{if(!(await sv()))ko.checked=!ko.checked};if(so)so.onchange=async()=>{if(!(await sv()))so.checked=!so.checked};
    const nc=$('#newCodeBtn');if(nc)nc.onclick=async()=>{if(!confirm('Een nieuwe code maken? Kinderen die al in de klas zitten blijven erin.'))return;const {data,error}=await sb.rpc('sprong_class_new_code',{p_class:cl.id});if(error){toast(errText(error));return}cl.code=data;toast('Nieuwe code: '+data);renderAdmin()};
    const ks=$('#kickSel');if(ks)sb.from('sprong_kids').select('id,nickname').eq('class_id',cl.id).order('nickname').then(r=>{(r.data||[]).forEach(k=>{const o=document.createElement('option');o.value=k.id;o.textContent=k.nickname;ks.appendChild(o)})});
    const kb=$('#kickBtn');if(kb)kb.onclick=async()=>{if(!ks.value)return;if(!confirm('Deze leerling uit de klas halen?'))return;const {error}=await sb.rpc('sprong_class_kick',{p_kid:ks.value});if(error){toast(errText(error));return}toast('Eruit gehaald.');RCK[aClass]=null;renderAdmin()}}
  {const ro=$('#raceOn');if(ro)ro.onchange=async()=>{const {data,error}=await sb.rpc('sprong_class_race_set',{p_class:cl.id,p_on:ro.checked});if(error||!data){toast('Opslaan lukte niet.');ro.checked=!ro.checked;return}cl.race=ro.checked;toast(ro.checked?'Klasrace staat aan.':'Klasrace staat uit.')}}
  $('#newClassBtn').onclick=async()=>{const n=$('#newClass').value.trim();if(!n){toast('Geef de klas een naam.');return}const {data,error}=await sb.rpc('sprong_create_class',{p_name:n});if(error){toast(errText(error));return}aClass=data.id;RC=null;renderAdmin()};
  const cc=$('#copyCode');if(cc)cc.onclick=async()=>{const txt=`Beste ouders, onze klas oefent voor de doorstroomtoets met Toetskikker (reclamevrij, toetskikker.nl). Wilt u dat ik de oefenresultaten van uw kind kan zien? Log in op toetskikker.nl, kies uw kind en vul bij Klas deze code in: ${cl.code}. Ik zie alleen de bijnaam en de resultaten.`;try{await navigator.clipboard.writeText(txt);toast('Tekst gekopieerd.')}catch(e){toast('Kopiëren lukt niet. De code is '+cl.code)}};
  B.querySelectorAll('tr[data-s]').forEach(tr=>tr.onclick=()=>{aStudent=tr.dataset.s;const p=rows.find(r=>r.id===aStudent);$('#student').innerHTML=`<h2 style="font-size:26px;margin:22px 0 8px">${frog(p.c,36,'blij',p.outfit||'')} ${esc(p.name)}</h2>`+kidDetail(p,'leraar');$('#student').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
}
function taskLabel(v){const [k,key]=v.split(':');return k==='sub'?({rekenen:'Rekenen (alles)',taal:'Taal (alles)',lezen:'Begrijpend lezen'})[key]:(SKILLNAME[key]||key)}
function openTaskPick(cur,done){
  const old=document.getElementById('tkPick');if(old)old.remove();
  const grp=[['Hele vak',[['sub:rekenen','Rekenen (alles)','Alle rekenvragen door elkaar'],['sub:taal','Taal (alles)','Werkwoorden, spelling en meer'],['sub:lezen','Begrijpend lezen','Teksten met vragen']]],['Rekenen: kies een onderwerp',REKEN.map(k=>['skill:'+k,SKILLNAME[k]||k,''])],['Taal: kies een onderwerp',TAALSK.map(k=>['skill:'+k,SKILLNAME[k]||k,''])]];
  const m=document.createElement('div');m.id='tkPick';m.className='tkpick';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Kies wat de klas oefent');
  const rows=q=>grp.map(([t,it])=>{const f=it.filter(x=>!q||x[1].toLowerCase().includes(q));return f.length?`<div class="tkg">${esc(t)}</div>`+f.map(x=>`<button type="button" class="tkr" data-v="${esc(x[0])}" aria-pressed="${x[0]===cur}"><span><b>${esc(x[1])}</b>${x[2]?`<small>${esc(x[2])}</small>`:''}</span><i aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></i></button>`).join(''):''}).join('')||'<div class="empty">Niets gevonden</div>';
  m.innerHTML=`<div class="tkbd"></div><div class="tksh"><div class="tkhd"><b>Wat gaan ze oefenen?</b><button type="button" class="icon-btn tkx" aria-label="Sluiten"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><input class="fld" id="tkQ" type="search" placeholder="Zoek een onderwerp" autocomplete="off" aria-label="Zoek een onderwerp"><div class="tklist" id="tkList">${rows('')}</div></div>`;
  document.body.appendChild(m);document.body.classList.add('tkopen');
  const close=()=>{m.remove();document.body.classList.remove('tkopen');document.removeEventListener('keydown',esc2)};
  const esc2=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',esc2);
  m.querySelector('.tkbd').onclick=close;m.querySelector('.tkx').onclick=close;
  m.querySelector('#tkQ').oninput=e=>{m.querySelector('#tkList').innerHTML=rows(e.target.value.trim().toLowerCase())};
  m.querySelector('#tkList').onclick=e=>{const b=e.target.closest('.tkr');if(!b)return;done(b.dataset.v);close()};
  requestAnimationFrame(()=>m.classList.add('on'));
}
function classTable(rows,demo){
  const R=rows.map(r=>({id:r.id,name:r.name,s:r.s||statsFor(r)}));
  const sig=r=>{if(!r.s.count)return r.s.afk>=1?'<span class="pill y" title="Start rondes maar maakt ze niet af. Dit telt niet als fout.">Haakt af</span>':'<span class="pill y">Niet geoefend</span>';if(r.s.acc<60)return'<span class="pill r">Aandacht</span>';if(r.s.afk>=3)return'<span class="pill y" title="Stopte meerdere keren halverwege. Dit telt niet als fout.">Haakt af</span>';return'<span class="pill g">Op koers</span>'};
  const avg=k=>{const v=R.map(r=>r.s.sub[k]).filter(x=>x!=null);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length)+'%':'–'};
  const wa={};R.forEach(r=>r.s.skills.forEach(x=>{(wa[x.k]=wa[x.k]||[]).push(x.p)}));
  const ws=Object.entries(wa).map(([k,v])=>({k,p:Math.round(v.reduce((a,b)=>a+b,0)/v.length)})).sort((a,b)=>a.p-b.p).slice(0,4);
  const need=R.filter(r=>r.s.count&&r.s.acc<60).length;const pct=v=>v==null?'–':v+'%';
  const z=R.filter(r=>!r.s.count).length;
  const line=[`Gemiddeld: rekenen ${avg('rekenen')}, taal ${avg('taal')}, lezen ${avg('lezen')}.`,z?`${z} ${z===1?'leerling heeft':'leerlingen hebben'} nog niet geoefend${demo?'':'. Stuur de klascode nog eens naar de ouders, of zet een weektaak klaar'}.`:''].filter(Boolean).join(' ');
  return `<div class="klashead"><p class="lead">${need?`${need} van de ${R.length} ${R.length===1?'leerling heeft':'leerlingen hebben'} extra aandacht nodig.`:`${R.length===1?'Deze leerling is':'Alle '+R.length+' leerlingen zijn'} op koers.`}${ws[0]?` Klassikaal lastig: ${esc((SKILLNAME[ws[0].k]||ws[0].k).toLowerCase())}.`:''}</p><p class="small">${line}</p></div>
  <div class="grid2"><div class="panel"><h3>Klasoverzicht</h3>${demo?'':'<p class="small" style="margin:-6px 0 8px">Tik op een leerling voor alle details.</p>'}<table class="stack klas"><thead><tr><th>Leerling</th><th class="n">Min/week</th><th class="n">Rekenen</th><th class="n">Taal</th><th class="n">Lezen</th><th>Laatst</th><th>Signaal</th></tr></thead><tbody>${R.sort((a,b)=>(a.s.acc??-1)-(b.s.acc??-1)).map(r=>`<tr ${demo?'':`data-s="${esc(r.id)}" class="click" tabindex="0"`}><td><b>${esc(r.name)}</b><span class="agoi">${ago(r.s.last)}</span></td><td class="n">${r.s.mins}</td><td class="n">${pct(r.s.sub.rekenen)}</td><td class="n">${pct(r.s.sub.taal)}</td><td class="n">${pct(r.s.sub.lezen)}</td><td>${ago(r.s.last)}</td><td>${sig(r)}</td></tr>`).join('')}</tbody></table>${demo?'':'<button class="btn2" data-csv="klasoverzicht" style="margin-top:12px">Download voor Excel</button>'}</div>
  <div class="panel"><h3>Lastigste vaardigheden in de klas</h3>${ws.map(x=>`<div class="row"><span>${esc(SKILLNAME[x.k]||x.k)}</span><div class="meter"><i class="${cls(x.p)}" style="width:${x.p}%"></i></div><em class="num">${x.p}%</em></div>`).join('')||'<div class="empty">Nog geen gegevens</div>'}
  ${ws[0]?`<div class="tip"><b>Instructie-idee:</b> korte herhaling ${esc((SKILLNAME[ws[0].k]||'').toLowerCase())} in de kleine kring met de leerlingen met het signaal Aandacht.</div>`:''}</div></div>`;
}
async function kidsMng(){
  const box=$('#kidsMng');if(!box)return;
  try{if(RK===null)await loadParent()}catch(e){box.innerHTML='<div class="small">Kinderen laden lukte niet.</div>';return}
  const rids=new Set((RK||[]).map(r=>r.remoteId));
  const loc=S.profiles.filter(p=>!p.remoteId||!rids.has(p.remoteId)).filter(p=>!p.key);
  const rows=[...(RK||[]).map(k=>({id:k.remoteId,name:k.name,c:k.c,remote:1,g:k.groep})),...loc.map(k=>({id:k.id,name:k.name,c:k.c,remote:0,g:k.groep}))];
  if(!rows.length){box.innerHTML='<div class="small">Nog geen kinderen. Maak ze op het startscherm met Nieuw kind.</div>';return}
  box.innerHTML=rows.map(k=>`<div class="set kmrow" data-id="${esc(k.id)}" data-r="${k.remote}"><div style="display:flex;gap:10px;align-items:center;min-width:0">${frog(k.c,52,'blij','')}<div style="min-width:0"><b class="kmn">${esc(k.name)}</b><div class="small">${k.remote?'Gekoppeld aan je account':'Alleen op dit apparaat'}${k.g?' · groep '+esc(k.g):''}</div></div></div><span class="kmb"><button class="btn2" data-a="rn">Naam</button><button class="btn2 red" data-a="del">Verwijderen</button></span></div>`).join('');
  box.onclick=async e=>{
    const b=e.target.closest('button[data-a]');if(!b)return;
    const row=b.closest('.kmrow'),id=row.dataset.id,remote=row.dataset.r==='1';
    const k=rows.find(x=>String(x.id)===id);if(!k)return;
    if(b.dataset.a==='del'){
      if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Zeker? Tik nog een keer';setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent='Verwijderen'}},4000);return}
      b.disabled=true;
      if(remote){const {data,error}=await sb.rpc('sprong_kid_delete',{p_kid:id});if(error||!data){toast(error?errText(error):'Verwijderen lukte niet.');b.disabled=false;return}
        S.profiles=S.profiles.filter(x=>x.remoteId!==id)}
      else S.profiles=S.profiles.filter(x=>x.id!==id);
      save();RK=null;aKid=null;toast(k.name+' is verwijderd.');kidsMng();return}
    if(b.dataset.a==='rn'){
      const nm=row.querySelector('.kmn');const inp=document.createElement('input');inp.className='fld';inp.maxLength=14;inp.value=k.name;inp.setAttribute('aria-label','Nieuwe naam');inp.style.cssText='font-size:16px;padding:6px 10px;width:140px';
      nm.replaceWith(inp);b.textContent='Opslaan';b.dataset.a='ok';inp.focus();return}
    if(b.dataset.a==='ok'){
      const inp=row.querySelector('input');const v=(inp.value||'').trim().slice(0,14);if(!v){toast('Vul een naam in.');return}
      b.disabled=true;
      if(remote){const {error}=await sb.from('sprong_kids').update({nickname:v}).eq('id',id);if(error){toast(errText(error));b.disabled=false;return}
        const lp=S.profiles.find(x=>x.remoteId===id);if(lp)lp.name=v}
      else{const lp=S.profiles.find(x=>x.id===id);if(lp)lp.name=v}
      save();RK=null;toast('Naam opgeslagen.');kidsMng()}
  }
}
function memRow(){
  const sb_=ME.sub||{},d=x=>x?new Date(x).toLocaleDateString('nl-NL',{day:'numeric',month:'long',year:'numeric'}):'';
  let t,btn='';
  if(sb_.status==='active'){t='Lid sinds '+d(sb_.since)+(sb_.paid_until?'. Betaald t/m '+d(sb_.paid_until)+'.':'.');if(sb_.pay_failed_at)t='Betaling mislukt. Werk je betaalmethode bij.'}
  else if(sb_.status==='paused'){t='Gepauzeerd'+(sb_.paused_until?' tot '+d(sb_.paused_until):'')+'.'}
  else if(ME.paid){t='Toetspas actief.'}
  else{const left=ME.trialSrv?Math.ceil((Date.parse(ME.trialUntil||0)-Date.now())/864e5):Math.ceil((7*864e5-(Date.now()-Date.parse(ME.created_at||0)))/864e5);t=left>=1&&left<=7?'Gratis proefperiode: nog '+left+(left===1?' dag':' dagen')+'.':'Nog geen lid. Een pas of lidmaatschap begint bij €4,95 per maand.';btn='<button class="btn2 dark" data-tab="ouder" data-jump="shop">Bekijk</button>'}
  if(sb_.status==='active'||sb_.status==='paused')btn='<button class="btn2" data-tab="ouder" data-jump="shop">Beheren</button>';
  return `<div class="set"><div><b>Lidmaatschap</b><div class="small">${t}</div></div>${btn}</div>`}
function renderAccount(B){
  if(!sb){B.innerHTML='<div class="empty">De online functies laden niet. Controleer je internet en vernieuw de pagina.</div>';return}
  if(recovery){B.innerHTML=`<div class="panel form"><h3>Nieuw wachtwoord</h3><label class="l2" for="np">Nieuw wachtwoord (minimaal 8 tekens)</label><input class="fld" id="np" type="password" autocomplete="new-password"><button class="big" id="npBtn">Opslaan</button></div>`;
    $('#npBtn').onclick=async()=>{const v=$('#np').value;if(v.length<8){toast('Minimaal 8 tekens.');return}const {error}=await sb.auth.updateUser({password:v});if(error){toast(errText(error));return}recovery=false;toast('Wachtwoord opgeslagen.');renderAdmin()};return}
  if(ME){B.innerHTML=`<div class="panel form"><h3>Je account</h3>
    <div class="set"><div><b>E-mail</b><div class="small">${esc(ME.user.email)}${ME.role==='leraar'?' · Leraar':''}</div></div><button class="btn2" id="outBtn">Uitloggen</button></div>
    <div class="set" id="pwRow"><div><b>Wachtwoord</b><div class="small">Minimaal 8 tekens</div></div><button class="btn2" id="pwOpen">Wijzigen</button></div>
    <div id="admRow"></div>
    ${ME.role==='ouder'?'<div class="sgrp">Mijn kinderen</div><div id="kidsMng"><div class="small"><span class="spin"></span>Laden...</div></div><button class="btn2 addkid" id="kmAdd">+ Kind toevoegen</button>':''}
    <div class="sgrp">Pas en bonus</div>
    ${ME.role==='ouder'?memRow():''}
    <div class="set" style="flex-wrap:wrap"><div style="flex:1;min-width:200px"><b>Cadeaubon</b><div class="small">Heb je een code gekregen? Vul hem hier in.</div></div><span class="inrow"><input class="fld" id="giftIn" maxlength="14" placeholder="KADO-...." autocapitalize="characters" autocomplete="off" style="width:170px"><button class="btn2" id="giftBtn">Inwisselen</button></span></div>
    ${ME.role==='ouder'?`<div class="set" style="flex-wrap:wrap"><div style="flex:1;min-width:220px"><b>Aanbrengbonus</b><div class="small">Deel je code. Koopt iemand een pakket, dan krijg jij er gratis een extra pakket bij.</div><div class="code-big num" style="font-size:28px">${esc(ME.ref||'')}</div><div class="small refstat" id="refStat"></div></div><button class="btn2 dark" id="refCopy">Kopieer en deel</button></div>
    ${!ME.referred&&Date.now()-Date.parse(ME.created_at||0)<30*864e5?`<details class="adv refd"><summary>Heb je een aanbrengcode van een andere ouder?</summary><div class="small" style="margin:6px 0 8px">Vul hem in de eerste 30 dagen in. Die ouder krijgt dan een bonus.</div><span class="inrow"><input class="fld" id="refIn" maxlength="8" placeholder="KIK....." style="width:150px"><button class="btn2" id="refBtn">Opslaan</button></span></details>`:''}
    <div class="sgrp">Berichten</div>
    <div class="set"><div><b>Weekoverzicht per mail</b><div class="small">Elke zondag een kort bericht: wat ging goed, wat kan beter, en een tip.</div></div><button class="tgl" id="wkMail" role="switch" aria-checked="${!!ME.weekly}" aria-label="Weekoverzicht per mail"><i></i></button></div>
    <div class="sgrp">Hulp</div>
    <div class="set stackrow"><div><b>Hulp nodig?</b><div class="small">Lukt iets niet, of heb je een idee?</div></div><a class="btn2" href="mailto:hallo@toetskikker.nl?subject=Vraag%20over%20Toetskikker">Mail ons</a></div>`:''}
    <div class="sgrp">Privacy</div>
    <div class="set stackrow"><div><b>Mijn gegevens downloaden</b><div class="small">Alles wat we over jou${ME.role==='ouder'?' en je kinderen':''} bewaren, in één bestand.</div></div><button class="btn2" id="expBtn">Download</button></div>
    <div class="sgrp">Volg Toetskikker</div>
    <div class="set" style="flex-wrap:wrap"><div style="flex:1;min-width:200px"><div class="small">Sommen van de dag en tips. Voor ouders en leraren.</div></div><span class="socs"><a class="socbtn" href="https://www.tiktok.com/@toetskikker" target="_blank" rel="noopener" aria-label="Toetskikker op TikTok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v11.5a3.6 3.6 0 1 1-3.6-3.6"/><path d="M14 3c.3 2.6 2.1 4.5 5 4.7"/></svg></a><a class="socbtn" href="https://www.instagram.com/toetskikker/" target="_blank" rel="noopener" aria-label="Toetskikker op Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg></a><a class="socbtn" href="https://www.facebook.com/toetskikker" target="_blank" rel="noopener" aria-label="Toetskikker op Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.5-3.2h-3.2V7.9c0-.9.4-1.7 1.8-1.7h1.5V3.4c-.3 0-1.3-.2-2.4-.2-2.5 0-4.1 1.5-4.1 4.2v2.4H7.7V13h2.6v8z"/></svg></a></span></div>
    <div class="set dangerrow stackrow"><div><b>Account verwijderen</b><div class="small">Wist je account${ME.role==='ouder'?', je gekoppelde kinderen en al hun oefendata':' en je klassen'}. Dit kan niet ongedaan worden.</div></div><button class="btn2 red" id="delBtn">Verwijderen</button></div>
    <p class="small" style="margin-top:14px"><a href="../privacy.html">Privacy</a> · <a href="../voorwaarden/">Voorwaarden</a> · <a href="../veiligheid/">Veiligheid</a></p></div>`;setTimeout(()=>{const gb=$('#giftBtn');if(gb)gb.onclick=async()=>{const c=$('#giftIn').value.trim();if(c.length<8){toast('Vul de hele code in.');return}gb.disabled=true;const {data,error}=await sb.rpc('sprong_gift_redeem',{p_code:c});gb.disabled=false;const e=error?'net':data&&data.error;if(e){toast(e==='gebruikt'?'Deze code is al ingewisseld.':e==='te_vaak'?'Te vaak geprobeerd. Probeer het over een uur opnieuw.':e==='net'?'Geen verbinding. Probeer het opnieuw.':'Deze code kennen we niet. Check de letters.');buzz&&buzz(60);return}window.TKStat&&TKStat.event('gift_redeem');toast(data.product==='jaar'?'Gelukt! De Jaarpas is actief.':'Gelukt! De Toetspas is actief.');await loadMe();syncAll();renderAccount(B)}},0);sb.rpc('sprong_is_admin').then(({data})=>{const r=$('#admRow');if(data&&r)r.outerHTML='<div class="set"><div><b>Beheer</b><div class="small">Bezoekers, gebruik, omzet en reviews. Alleen jij ziet dit.</div></div><a class="btn2" href="../beheer/">Open beheer</a></div>'}).catch(()=>{});
    $('#expBtn').onclick=async e=>{e.target.disabled=true;const {data,error}=await sb.rpc('sprong_export_my_data');e.target.disabled=false;if(error){toast(errText(error));return}const b=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='toetskikker-mijn-gegevens.json';document.body.appendChild(a);a.click();a.remove();toast('Bestand gedownload.')};
    const wm=$('#wkMail');if(wm)wm.onclick=async()=>{const v=wm.getAttribute('aria-checked')!=='true';wm.disabled=true;const {error}=await sb.from('sprong_accounts').update({weekly_mail:v}).eq('id',ME.user.id);wm.disabled=false;if(error){toast(errText(error));return}ME.weekly=v;wm.setAttribute('aria-checked',v);toast(v?'Je krijgt het weekoverzicht.':'Geen weekoverzicht meer.')};
    const po=$('#pwOpen');if(po)po.onclick=()=>{const r=$('#pwRow');r.insertAdjacentHTML('afterend','<div class="pwbox" id="pwBox"><label class="l2" for="pwNew">Nieuw wachtwoord</label><div class="pwrap"><input class="fld" id="pwNew" type="password" autocomplete="new-password" placeholder="Minimaal 8 tekens"></div><span class="inrow" style="margin-top:10px"><button class="btn2 dark" id="pwSave">Opslaan</button><button class="btn2" id="pwCancel">Annuleren</button></span></div>');po.hidden=true;$('#pwNew').focus();$('#pwCancel').onclick=()=>{$('#pwBox').remove();po.hidden=false};$('#pwSave').onclick=async e=>{const v=$('#pwNew').value;if(v.length<8){toast('Minimaal 8 tekens.');return}e.target.disabled=true;const {error}=await sb.auth.updateUser({password:v});e.target.disabled=false;if(error){toast(errText(error));return}$('#pwBox').remove();po.hidden=false;toast('Wachtwoord gewijzigd.')}};
    const ka=$('#kmAdd');if(ka)ka.onclick=()=>{show('welkom');setTimeout(()=>$('#addProf')&&$('#addProf').click(),60)};
    const rs=$('#refStat');if(rs)sb.rpc('sprong_my_referrals').then(({data})=>{if(!data||!rs.isConnected)return;rs.textContent=!data.used?'Nog niemand heeft je code gebruikt.':data.used===1?'1 ouder gebruikte je code'+(data.bought?', en die kocht een pakket. Je bonus staat voor je klaar.':'.'):data.used+' ouders gebruikten je code'+(data.bought?', '+data.bought+' kochten een pakket. Je bonus staat voor je klaar.':'.')}).catch(()=>{});
    const rc=$('#refCopy');if(rc)rc.onclick=async()=>{const t=`Wij oefenen voor de doorstroomtoets met Toetskikker: zonder reclame, vanaf €4,95 per maand. Probeer het 7 dagen gratis op toetskikker.nl en vul bij Account mijn code ${ME.ref} in.`;try{await navigator.clipboard.writeText(t);toast('Bericht gekopieerd. Plak het in WhatsApp.')}catch(e){toast('Je code is '+ME.ref)}};
    const rb=$('#refBtn');if(rb)rb.onclick=async()=>{const {data,error}=await sb.rpc('sprong_set_referrer',{p_code:$('#refIn').value});if(error||data.error){toast(data&&data.error==='bad_code'?'Deze code bestaat niet.':data&&data.error==='too_late'?'Een code invullen kan alleen in de eerste 30 dagen.':errText(error||{}));return}ME.referred=true;toast('Code opgeslagen. Dank je.');renderAdmin()};
    if(ME.role==='ouder')kidsMng();
    $('#outBtn').onclick=async()=>{await sb.auth.signOut();ME=null;RK=null;RC=null;RCK={};toast('Uitgelogd.');renderAdmin()};
    $('#delBtn').onclick=async e=>{const b=e.target;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Zeker? Tik nog een keer';return}b.disabled=true;const {error}=await sb.functions.invoke('sprong-delete-account',{body:{}});if(error){toast('Verwijderen lukte niet. Probeer het opnieuw.');b.disabled=false;return}S.profiles.forEach(p=>{delete p.key;delete p.remoteId});S.settings.paid=false;save();await sb.auth.signOut();ME=null;RK=null;RC=null;toast('Je account is verwijderd.');renderAdmin()};
    return}
  const reg=authMode==='register';
  B.innerHTML=`<div class="panel form"><div class="seg small-seg" id="modeSeg"><button aria-pressed="${!reg}" data-m="login">Inloggen</button><button aria-pressed="${reg}" data-m="register">Account maken</button></div>
    ${reg?`<label class="l2">Ik ben</label><div class="seg small-seg" id="roleSeg"><button aria-pressed="${authRole==='ouder'}" data-r="ouder">Ouder</button><button aria-pressed="${authRole==='leraar'}" data-r="leraar">Leraar</button></div>
    <label class="l2" for="fName">Voornaam (mag leeg)</label><input class="fld" id="fName" autocomplete="given-name" maxlength="60">`:''}
    <label class="l2" for="fMail">E-mail</label><input class="fld" id="fMail" type="email" autocomplete="email" inputmode="email">
    <label class="l2" for="fPass">Wachtwoord${reg?' (minimaal 8 tekens)':''}</label><div class="pwrap"><input class="fld" id="fPass" type="password" autocomplete="${reg?'new-password':'current-password'}"><button type="button" class="eye" id="eyeBtn" aria-label="Wachtwoord tonen">Toon</button></div>
    ${reg?'<label class="agree dark"><input type="checkbox" id="fAgree"><span>Ik ben 18 jaar of ouder, ik ben ouder, verzorger of leraar, en ik ga akkoord met de <a href="../voorwaarden/" target="_blank" rel="noopener">voorwaarden</a> en de <a href="../privacy.html" target="_blank" rel="noopener">privacyverklaring</a>.</span></label>':''}
    <button class="big" id="authBtn">${reg?'Account maken':'Inloggen'}</button>
    <p class="small" id="authErr" role="alert" style="color:#B3261E;font-weight:700;margin:10px 0 0" hidden></p>
    ${reg?'':'<button class="ghost" id="forgot" style="margin-top:8px">Wachtwoord vergeten?</button>'}
    ${reg?`<ul class="why"><li>Je ziet op je eigen telefoon hoe je kind oefent</li><li>Voortgang staat veilig, ook als de tablet kapotgaat</li><li>Lid worden of de toetspas kopen</li></ul>`:''}
    <p class="small" style="margin-top:12px">Kinderen hebben geen account nodig. Alleen ouders en leraren loggen in.</p></div>`;
  $('#eyeBtn').onclick=e=>{const f=$('#fPass'),sh=f.type==='password';f.type=sh?'text':'password';e.currentTarget.textContent=sh?'Verberg':'Toon'};
  $('#modeSeg').onclick=e=>{const b=e.target.closest('button');if(b){authMode=b.dataset.m;renderAccount(B)}};
  const rs=$('#roleSeg');if(rs)rs.onclick=e=>{const b=e.target.closest('button');if(b){authRole=b.dataset.r;rs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))}};
  const fg=$('#forgot');if(fg)fg.onclick=async()=>{const m=$('#fMail').value.trim();if(!m){toast('Vul eerst je e-mail in.');return}await sb.auth.resetPasswordForEmail(m,{redirectTo:location.href.split('#')[0]});toast('Als dit adres bestaat, krijg je een mail.')};
  $('#authBtn').onclick=async e=>{
    const b=e.target,mail=$('#fMail').value.trim(),pw=$('#fPass').value;
    if(!/^\S+@\S+\.\S+$/.test(mail)){toast('Vul een geldig e-mailadres in.');return}
    if(reg&&pw.length<8){toast('Kies een wachtwoord van minimaal 8 tekens.');return}
    if(reg&&!$('#fAgree').checked){toast('Ga eerst akkoord met de voorwaarden.');return}
    const ae=$('#authErr'),showErr=err=>{const t=errText(err);ae.hidden=false;ae.textContent=t;if(/al een account/.test(t)){const l=document.createElement('button');l.type='button';l.className='ghost';l.textContent='Naar inloggen';l.style.cssText='display:block;margin-top:6px';l.onclick=()=>{authMode='login';renderAccount(B)};ae.appendChild(l)}toast(t,6000)};ae.hidden=true;
    b.disabled=true;
    if(reg){window.TKStat&&TKStat.event('signup');const name=$('#fName').value.trim();const {data,error}=await sb.auth.signUp({email:mail,password:pw,options:{data:{app:'sprong',role:authRole,name},emailRedirectTo:location.href.split('#')[0]}});b.disabled=false;
      if(error){showErr(error);return}
      if(!data.session){B.innerHTML=`<div class="panel form"><h3>Check je mail</h3><p>We stuurden een bevestigingsmail naar <b>${esc(mail)}</b>. Klik op de link en log daarna hier in.</p><button class="btn2" id="toLogin">Naar inloggen</button></div>`;$('#toLogin').onclick=()=>{authMode='login';renderAccount(B)};return}
      await loadMe(authRole,name);if(authRole==='ouder')await autoLink()}
    else{const {error}=await sb.auth.signInWithPassword({email:mail,password:pw});b.disabled=false;if(error){showErr(error);return}await loadMe()}
    RK=null;RC=null;aTab=ME&&ME.role==='leraar'?'leraar':'ouder';toast('Ingelogd.');renderAdmin()};
}
async function autoLink(){const names=[];for(const p of S.profiles){if(p.remoteId||p.key)continue;try{const {data,error}=await sb.rpc('sprong_link_kid',{p_nickname:p.name,p_color:p.c,p_groep:p.groep});if(error||!data)continue;p.key=data.device_key;p.remoteId=data.id;p.sl=0;p.sr=0;save();await syncKid(p);names.push(p.name)}catch(e){}}if(names.length){RK=null;setTimeout(()=>toast(names.join(' en ')+(names.length>1?' zijn':' is')+' gekoppeld aan je account.',4500),600)}}
function renderInst(B){
  const mx=S.settings.maxRounds||3;
  const tg=(id,on,lbl)=>`<button class="tgl" id="${id}" role="switch" aria-checked="${on}" aria-label="${lbl}"><i></i></button>`;
  B.innerHTML=`<div class="panel form">
    <h3>Instellingen op dit apparaat</h3>
    <div class="sgrp">Oefenen</div>
    <div class="set"><div><b>Sprongen per dag</b><div class="small">Een sprong duurt ongeveer 10 minuten. Daarna krijgt je kind een pauze tot morgen.</div></div><div class="step" role="group" aria-label="Sprongen per dag"><button id="sMin" aria-label="Minder">−</button><b id="sMax" class="num">${mx}</b><button id="sPlus" aria-label="Meer">+</button></div></div>
    <div class="set"><div><b>Vrij oefenen na de dagsprongen</b><div class="small">Je kind mag na het dagdoel nog zelf kiezen en extra oefenen. Standaard uit.</div></div>${tg('sFree',!!S.settings.freeAfter,'Vrij oefenen na de dagsprongen')}</div>
    <div class="sgrp">Geluid</div>
    <div class="set stack"><div><b>Volume</b><div class="small">Geluidjes bij goed en fout.</div></div><div class="seg small-seg" id="volSeg" role="group" aria-label="Volume"><button data-v="uit" aria-pressed="${!S.settings.sound}">Uit</button><button data-v="zacht" aria-pressed="${!!S.settings.sound&&S.settings.vol==='zacht'}">Zacht</button><button data-v="normaal" aria-pressed="${!!S.settings.sound&&S.settings.vol!=='zacht'}">Normaal</button></div></div>
    <div class="set"><div><b>Stem met aanmoedigingen</b><div class="small">De kikker zegt soms iets leuks. Voorlezen met de luisterknop blijft werken.</div></div>${tg('sVoice',S.settings.voice!==false,'Stem met aanmoedigingen')}</div>
    <div class="set"><div><b>Rustige muziek</b><div class="small">Zachte muziek op de achtergrond. Staat standaard uit.</div></div>${tg('sMus',!!S.settings.music,'Rustige muziek')}</div>
    <div class="set"><div><b>Klok bij de proeftoets</b><div class="small">Wordt je kind onrustig van een klok? Zet hem uit.</div></div>${tg('sKlok',S.settings.proefKlok!==false,'Klok bij de proeftoets')}</div>
    <div class="sgrp">Kinderen op dit apparaat</div>
    ${S.profiles.length?S.profiles.map(p=>`<div class="set"><div style="display:flex;gap:10px;align-items:center">${frog(p.c,40,'blij',p.outfit||'')}<div><b>${esc(p.name)}</b><div class="small">${p.key?'Gekoppeld aan je account':'Alleen op dit apparaat'}</div>${p.key?'':`<button class="lnk" data-rn="${esc(p.id)}">Naam wijzigen</button>`}</div></div><button class="btn2 red" data-del="${esc(p.id)}">Weghalen</button></div><details class="adv wis"><summary>Cijfers wissen voor ${esc(p.name)}</summary><div class="wisrow"><p class="small"><b>Spelrecords wissen</b> haalt alleen de records van de spellen weg.</p><button class="btn2" data-rg="${esc(p.id)}">Spelrecords wissen</button></div><div class="wisrow"><p class="small"><b>Alles op nul</b> wist ook vragen, vliegjes en spullen. Naam en kleur blijven.</p><button class="btn2 red" data-ra="${esc(p.id)}">Alles op nul</button></div></details>`).join(''):'<p class="small" style="margin:6px 0 4px">Nog geen kinderen op dit apparaat.</p>'}
    <div class="sgrp">Veiligheid</div>
    <div class="set"><div><b>Pincode voor ouders</b><div class="small">Dit ouderdeel is beveiligd met een code van 4 cijfers, zodat je kind er niet in kan. Wil je een andere code? Tik op de knop en kies een nieuwe.</div></div><button class="btn2" id="sPin">Code wijzigen</button></div>
    <details class="adv"><summary>Back-up zonder account</summary>
    <p class="small">Heb je geen account? Kopieer de voortgang en plak hem op een ander apparaat. Met een account gaat dit vanzelf.</p>
    <div class="set" style="border:0"><div><b>Voortgang kopiëren</b></div><button class="btn2" id="sCopy">Kopieer</button></div>
    <textarea id="sRest" rows="2" class="fld" style="font-size:14px" placeholder="Plak hier een back-up" aria-label="Back-up plakken"></textarea><button class="btn2" id="sRestBtn" style="margin-top:8px">Terugzetten</button></details>
    <p class="small" style="margin-top:16px">Zonder account blijft alles op dit apparaat. Met account staat de oefendata versleuteld in de EU (Ierland). Geen reclame, geen volgcookies, geen verkoop van gegevens. <a href="../privacy.html">Lees meer</a>.</p>
  </div>`;
  const setMx=d=>{const v=Math.max(1,Math.min(8,(S.settings.maxRounds||3)+d));S.settings.maxRounds=v;save();$('#sMax').textContent=v;window.gsap&&gsap.fromTo('#sMax',{scale:1.35},{scale:1,duration:.3,ease:'back.out(3)'})};
  $('#sMin').onclick=()=>setMx(-1);$('#sPlus').onclick=()=>setMx(1);
  const flip=(id,fn)=>{$(id).onclick=e=>{const b=e.currentTarget,on=b.getAttribute('aria-checked')!=='true';b.setAttribute('aria-checked',on);fn(on);save()}};
  $('#volSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.v;S.settings.sound=v!=='uit';if(v!=='uit')S.settings.vol=v;save();volApply();soundIcon();MUSIC.sync();$('#volSeg').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));if(v!=='uit')SFX.goed()};flip('#sVoice',on=>{S.settings.voice=on});flip('#sMus',on=>{S.settings.music=on;MUSIC.sync()});flip('#sFree',on=>{S.settings.freeAfter=on});flip('#sKlok',on=>{S.settings.proefKlok=on});
  $('#sPin').onclick=()=>{S.settings.pin=null;save();window.__gateTab='inst';openGate()};
  B.querySelectorAll('[data-rn]').forEach(b=>b.onclick=()=>{const k=S.profiles.find(x=>x.id===b.dataset.rn);if(!k)return;const row=b.closest('.set');const nm=row.querySelector('b');const inp=document.createElement('input');inp.className='fld';inp.maxLength=14;inp.value=k.name;inp.setAttribute('aria-label','Nieuwe naam');inp.style.cssText='font-size:16px;padding:6px 10px;width:150px';const ok=document.createElement('button');ok.className='btn2';ok.textContent='Opslaan';ok.style.marginLeft='6px';nm.replaceWith(inp);b.replaceWith(ok);inp.focus();ok.onclick=()=>{const v=inp.value.trim();if(!v||badName(v)){inp.focus();return}k.name=v.slice(0,14);k.guest=false;save();renderAdmin();toast('Naam is gewijzigd.')}});
  $('#sCopy').onclick=async e=>{try{await navigator.clipboard.writeText(JSON.stringify(S.profiles.map(({key,...r})=>r),null,1));e.target.textContent='Gekopieerd'}catch(err){e.target.textContent='Lukt niet'}};
  $('#sRestBtn').onclick=e=>{try{const a=JSON.parse($('#sRest').value);if(!Array.isArray(a))throw 0;a.forEach(p=>{if(p&&p.id&&p.name&&!S.profiles.find(x=>x.id===p.id))S.profiles.push({id:String(p.id),name:String(p.name).slice(0,14),c:COLORS.includes(p.c)?p.c:COLORS[0],groep:+p.groep||8,created:+p.created||Date.now(),log:Array.isArray(p.log)?p.log:[],rounds:Array.isArray(p.rounds)?p.rounds:[]})});save();renderAdmin()}catch(err){e.target.textContent='Klopt niet'}};
  const resetKid=async(p,all)=>{let ok=true;if(sb&&p.key){try{const {error}=await sb.rpc('sprong_kid_reset',{p_key:p.key,p_all:all});if(error)ok=false}catch(e){ok=false}}
    p.games={};['gameDay','kdSeen','miniBest','miniBestS','miniDay'].forEach(k=>delete p[k]);
    if(all){p.log=[];p.rounds=[];p.sl=0;p.sr=0;p.bonus=0;p.spent=0;p.bestStreak=0;p.questDay=0;p.bdayT=0;p.outfit='';p.niv={};p.focus=[];['inv','unlocked','frozen','chests','celebrated','thDone','myWords','readStories','badges','chalDone'].forEach(k=>{p[k]=[]});['srs','seenQ','seenQd','seenTx'].forEach(k=>delete p[k])}
    save();renderAdmin();toast(ok?(all?'Alles staat weer op nul.':'Spelrecords gewist.'):'Gewist op dit apparaat. Geen verbinding met je account: doe het later nog een keer.')};
  const sure=(b,txt,fn,nm)=>{if(b.dataset.sure){fn()}else{b.dataset.sure=1;b.textContent='Zeker? Wis voor '+(nm||'dit kind');setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent=txt}},4000)}};
  B.querySelectorAll('[data-rg]').forEach(b=>b.onclick=()=>{const k=S.profiles.find(x=>x.id===b.dataset.rg);k&&sure(b,'Spelrecords wissen',()=>resetKid(k,false),k.name)});
  B.querySelectorAll('[data-ra]').forEach(b=>b.onclick=()=>{const k=S.profiles.find(x=>x.id===b.dataset.ra);k&&sure(b,'Alles op nul',()=>resetKid(k,true),k.name)});
  B.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(b.dataset.sure){S.profiles=S.profiles.filter(p=>p.id!==b.dataset.del);save();renderAdmin()}else{b.dataset.sure=1;b.textContent='Zeker? Tik nog een keer'}});
}
function demoClass(){
  const names=['Raketje','Bliksem','Panda','Stip','Vosje','Komeet','Mango','Pixel','Draakje','Zonnetje','Tijger','Wolkje','Turbo','Koekje','Uiltje','Sterre','Nootje','Goochel'];
  let seed=7;const r=()=>(seed=(seed*9301+49297)%233280)/233280;
  return names.map((n,i)=>{const base=45+r()*50;const sk=['procenten','breuken','werkwoorden','verwijswoord','tijd','kommagetallen'].map(k=>({k,p:Math.round(Math.min(100,base+(r()-.5)*40))}));const cnt=i===16?0:Math.round(20+r()*80);
   return{id:'d'+i,name:(r(),n),s:{mins:cnt?Math.round(cnt*.45):0,acc:cnt?Math.round(base):null,count:cnt,sub:{rekenen:cnt?Math.round(Math.min(99,base+(r()-.5)*20)):null,taal:cnt?Math.round(Math.min(99,base+(r()-.5)*24)):null,lezen:cnt?Math.round(Math.min(99,base+(r()-.5)*24)):null},skills:cnt?sk:[],last:cnt?Date.now()-r()*4*864e5:null}}});
}
/* koppelcode op kindapparaat */
$('#pairOpen').onclick=()=>{sTap();{const pi=$('#pIcon');if(pi&&!pi.dataset.d){pi.dataset.d=1;pi.innerHTML=frog('#2FC468',52,'blij','')+'<span class="gl"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="3" width="10" height="18" rx="2.4"/><path d="M11 18h2"/></svg></span>'}}if(!sb){toast('Je bent offline. Probeer het later.');return}$('#pairIn').value='';$('#pairErr').textContent='';$('#pairModal').classList.add('on');setTimeout(()=>$('#pairIn').focus(),50)};
$('#pairCancel').onclick=()=>$('#pairModal').classList.remove('on');
/* Juridische pagina's in de app: zelfde tekst als de site, zonder de app te verlaten */
const LEGAL={'privacy.html':['Privacy','privacy.html'],'voorwaarden':['Voorwaarden','voorwaarden/'],'veiligheid':['Over Toetskikker','veiligheid/'],'herroepen':['Aankoop herroepen','herroepen/'],'verwerkersovereenkomst':['Voor scholen','verwerkersovereenkomst/'],'toegankelijkheid':['Toegankelijkheid','toegankelijkheid/']};
let legalStack=[];
function legalKey(href){try{const u=new URL(href,location.href);if(u.origin!==location.origin)return null;const parts=u.pathname.replace(/index\.html$/,'').split('/').filter(Boolean);return parts.length===1&&LEGAL[parts[0]]?{k:parts[0],h:u.hash}:null}catch(e){return null}}
async function openLegal(k,hash){
  const L=LEGAL[k],f=$('#legalF'),m=$('#legalM'),url=location.origin+'/'+L[1];
  legalStack.push(k);$('#legal').classList.add('on');$('#legalT').textContent=L[0];$('#legalW').href=url;
  f.classList.remove('ok');m.hidden=false;m.textContent='Even laden...';
  try{
    const r=await fetch(url);if(!r.ok)throw 0;
    const d=new DOMParser().parseFromString(await r.text(),'text/html');
    d.querySelectorAll('script,header.nav,.mmenu,.xbar,.ftop,footer,.jprint,.skip').forEach(x=>x.remove());
    const b=d.createElement('base');b.href=url;d.head.prepend(b);
    const st=d.createElement('style');st.textContent='html{scroll-padding-top:12px}body{background:transparent!important;overflow-x:hidden}.jw{max-width:none!important;padding:20px 18px 48px!important}.jw h1{font-size:clamp(28px,8vw,38px)!important}.jw h2{scroll-margin-top:12px}';d.head.append(st);
    f.onload=()=>{const doc=f.contentDocument;if(!doc)return;
      doc.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.getAttribute('href')||'';
        if(h[0]==='#'){e.preventDefault();const t=doc.getElementById(decodeURIComponent(h.slice(1)));t&&t.scrollIntoView({behavior:'smooth'});return}
        if(/^(mailto|tel):/i.test(h))return;e.preventDefault();
        const lk=legalKey(a.href);if(lk)openLegal(lk.k,lk.h);else window.open(a.href,'_blank','noopener')});
      if(hash){const t=doc.getElementById(decodeURIComponent(hash.slice(1)));t&&t.scrollIntoView()}
      m.hidden=true;f.classList.add('ok')};
    f.srcdoc='<!DOCTYPE html>'+d.documentElement.outerHTML;
  }catch(e){f.removeAttribute('srcdoc');m.hidden=false;m.innerHTML='Deze tekst laadt alleen met internet.<br>Probeer het later opnieuw.'}
}
function closeLegal(){legalStack.pop();const k=legalStack.pop();if(k)openLegal(k);else{legalStack=[];$('#legal').classList.remove('on')}}
$('#legalX').onclick=closeLegal;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#legal').classList.contains('on'))closeLegal()});
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.closest('#legal'))return;const lk=legalKey(a.getAttribute('href'));if(lk){e.preventDefault();e.stopPropagation();openLegal(lk.k,lk.h)}},true);

$('#pairGo').onclick=async e=>{
  const code=$('#pairIn').value.replace(/\s/g,'').toUpperCase();if(code.length!==8){$('#pairErr').textContent='De code heeft 8 tekens.';return}
  e.target.disabled=true;const {data,error}=await sb.rpc('sprong_pair',{p_code:code});e.target.disabled=false;
  if(error||data.error){$('#pairErr').textContent=data&&data.error==='too_many_attempts'?'Te vaak geprobeerd. Wacht een kwartier.':errText(error||{message:data.error});return}
  const m=data.meta;S.profiles=S.profiles.filter(p=>p.remoteId!==data.id);
  const log=(data.answers||[]).map(a=>({...a,t:+a.t}));const rounds=(data.rounds||[]).map(r=>({...r,t:+r.t}));
  const p={id:'k'+Date.now().toString(36),remoteId:data.id,key:data.device_key,name:m.nickname,c:m.color,groep:m.groep,className:m.class_name,paid:!!m.paid,maxRounds:m.max_rounds,weekGoal:m.week_goal_min,voorlezen:!!m.voorlezen,toets:m.toets||null,toetsDatum:m.toets_datum||null,remind:!!m.remind,owned:m.owned||[],planDays:m.plan_days,reward:m.reward,created:Date.parse(m.created_at),log,rounds,sl:log.length,sr:rounds.length};if(m.state){applyState(p,m.state);p.baseC=m.color}
  S.profiles.push(p);save();$('#pairModal').classList.remove('on');sGood();cur=p.id;show('home');toast('Gekoppeld! Hoi '+p.name+'.');
};
$('#pairIn').addEventListener('keydown',e=>{if(e.key==='Enter')$('#pairGo').click()});
if(sb)sb.auth.onAuthStateChange((ev)=>{if(ev==='PASSWORD_RECOVERY'){recovery=true;aTab='account';openGate()}});

/* print */
$('#printGo').onclick=()=>window.print();$('#printClose').onclick=()=>document.body.classList.remove('show-print');
/* herstel: ingelogde ouder, maar op dit apparaat staat geen kikker meer (opslag gewist of andere browser): haal de kinderen uit de account terug */
async function restoreKids(){
  if(!sb||S.profiles.length)return false;
  try{
    const {data:ks}=await sb.rpc('sprong_my_kids');if(!ks||!ks.length)return false;
    for(const k of ks){
      const {data:code}=await sb.rpc('sprong_make_pair_code',{p_kid:k.id});if(!code)continue;
      const {data,error}=await sb.rpc('sprong_pair',{p_code:code});if(error||!data||data.error)continue;
      const m=data.meta;const log=(data.answers||[]).map(a=>({...a,t:+a.t}));const rounds=(data.rounds||[]).map(r=>({...r,t:+r.t}));
      const p={id:'k'+Date.now().toString(36)+S.profiles.length,remoteId:data.id,key:data.device_key,name:m.nickname,c:m.color,groep:m.groep,className:m.class_name,paid:!!m.paid,maxRounds:m.max_rounds,weekGoal:m.week_goal_min,voorlezen:!!m.voorlezen,toets:m.toets||null,toetsDatum:m.toets_datum||null,remind:!!m.remind,owned:m.owned||[],planDays:m.plan_days,reward:m.reward,created:Date.parse(m.created_at),log,rounds,sl:log.length,sr:rounds.length};
      if(m.state){applyState(p,m.state);p.baseC=m.color}
      S.profiles.push(p);
    }
    if(!S.profiles.length)return false;
    save();return true;
  }catch(e){return false}
}
/* start */
{const h0=location.hash;if(!h0&&S.profiles.length===1){cur=S.profiles[0].id;show('home')}else if(!h0&&!S.profiles.length){draft={c:pick(COLORS),groep:8};$('#nName').value='';$('#nSave').disabled=true;renderNew();show('nieuw')}else show('welkom')}navRestore();syncAll();{const bt=document.getElementById('boot');if(bt){const app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;const wait=Math.max(0,(app?450:250)-performance.now());setTimeout(()=>{bt.classList.add('weg');setTimeout(()=>bt.remove(),400)},wait)}}if(location.hash==='#probeer'){history.replaceState(null,'',location.pathname);if(!S.profiles.length){const gp={id:'k'+Date.now().toString(36),name:'Kikker',c:pick(COLORS),groep:8,created:Date.now(),log:[],rounds:[],guest:1};S.profiles.push(gp);save();cur=gp.id;window.TKStat&&TKStat.event('gast_start');setTimeout(()=>start('mix'),700)}}if(location.hash==='#account'||location.hash==='#ouder'||location.hash==='#account-maken'){if(location.hash==='#account'||location.hash==='#account-maken'){aTab='account';window.__gateTab='account'}if(location.hash==='#account-maken')authMode='register';history.replaceState(null,'',location.pathname);setTimeout(openGate,50)}if(sb){loadMe().then(async()=>{if(!S.profiles.length&&ME&&await restoreKids()){if(S.profiles.length===1){cur=S.profiles[0].id;show('home')}else show('welkom');toast('Welkom terug!')}if(location.hash==='#betaald'){history.replaceState(null,'',location.pathname);toast('Bedankt! We checken je betaling.');let n=0;const iv=setInterval(async()=>{await loadMe();if((ME&&ME.paid)||++n>8){clearInterval(iv);if(ME&&ME.paid){toast(ME.sub&&ME.sub.status==='active'?'Welkom als lid.':'Je toetspas is actief.');syncAll()}}},3000)}}).catch(()=>{})}
if('serviceWorker' in navigator){let had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!window.__tkRl&&!document.querySelector('.modal.on,.kpauze')&&!document.querySelector('#v-les.on,#v-oef.on')){window.__tkRl=1;location.reload()}had=true})}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('../sw.js',{scope:'../',updateViaCache:'none'}).then(r=>r.update()).catch(()=>{});
document.addEventListener('click',e=>{const b=e.target.closest('[data-csv]');if(!b)return;const t=b.parentElement.querySelector('table');if(!t)return;const rows=[...t.querySelectorAll('tr')].map(r=>[...r.children].map(c=>'"'+c.textContent.trim().replace(/"/g,'""')+'"').join(';'));const blob=new Blob(['\ufeff'+rows.join('\r\n')],{type:'text/csv;charset=utf-8'});const l=document.createElement('a');l.href=URL.createObjectURL(blob);l.download=b.dataset.csv+'-'+new Date().toISOString().slice(0,10)+'.csv';document.body.appendChild(l);l.click();l.remove();toast('Bestand gedownload.')});
let _lgT=0;
function logAns(o){const p=P();if(!p)return;p.log=p.log||[];if(o.ok)p.okTot=(p.okTot==null?okN(p):p.okTot)+1;p.log.push({t:Date.now(),sub:o.sub,skill:o.skill,ok:!!o.ok,ms:Math.max(1500,Math.min(o.ms||5000,20000)),q:String(o.q||'').slice(0,90),g:String(o.g==null?'':o.g).slice(0,40),a:o.a==null?'':o.a,tafel:o.tafel,spel:1});if(p.log.length>2000){const cut=p.log.length-2000;p.log=p.log.slice(cut);p.sl=Math.max(0,(p.sl||0)-cut)}clearTimeout(_lgT);_lgT=setTimeout(save,1500)}
function gameWeak(){const p=P();if(!p)return[];const sk={};(p.log||[]).slice(-300).forEach(x=>{if(!x.skill)return;(sk[x.skill]=sk[x.skill]||{n:0,no:0});sk[x.skill].n++;if(!x.ok)sk[x.skill].no++});return Object.entries(sk).filter(([k,v])=>v.n>=4&&v.no>0).map(([k,v])=>({k,n:v.n,pct:Math.round((1-v.no/v.n)*100)})).sort((a,b)=>a.pct-b.pct)}
window.TKG={TGEN,GEN,start,makeRound,P,save,frog,SFX,cheer,toast,openMini,tafelWeak,logAns,gameWeak,toggleSound,soundOn:()=>!!S.settings.sound,skillName:k=>SKILLNAME[k]||k,say:s=>speakSegs([s])};
try{if(window.TKSeason)document.querySelectorAll('.hero,.pond').forEach(e=>TKSeason.decorate(e))}catch(e){}
addEventListener('load',()=>{try{if(document.querySelector('#v-home.on'))R.home()}catch(e){}});

let roomLast=0;
function roomReact(ri){
  const now=Date.now();if(now-roomLast<700)return;roomLast=now;
  const k=ri.dataset.k||'',slot=(ri.getAttribute('class').match(/ri-([a-z]+)/)||[])[1]||'',svg=ri.closest('svg'),wrap=ri.closest('.kroomwrap'),fk=svg&&svg.querySelector('.fk'),K=window.Kikker;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const anim=c=>{['rtap','rsway','rswing'].forEach(x=>ri.classList.remove(x));void ri.getBoundingClientRect();ri.classList.add(c)};
  const say=t=>{if(fk&&K&&K.say)try{K.say(fk,t)}catch(e){}};
  const frogDo=f=>{if(fk&&K&&K[f])try{K[f](fk)}catch(e){}};
  const note=()=>{try{bell(660+Math.random()*660,0,.05)}catch(e){}};
  try{
   if(slot==='links'){anim('rtap');frogDo('hop');say(/^(z_bed|z_sardien|z_hangmat|z_zak|z_padstoel)$/.test(k)?'Zzz...':'Lekker zitten!');SFX.pop()}
   else if(slot==='rechts'){
     if(/^(r_piano|r_grammofoon)$/.test(k)){anim('rtap');note();setTimeout(note,140);setTimeout(note,300);frogDo('wobble');say('Muziek!')}
     else if(k==='r_arcade'){anim('rtap');SFX.tik();setTimeout(SFX.tik,80);setTimeout(SFX.pop,200);frogDo('hop');say('Nog een keer!')}
     else if(/^(r_aqua|r_fontein|r_waterval|r_eend|r_boot|r_draakboot|r_lelie)$/.test(k)){anim('rsway');SFX.plons();frogDo('blink');say('Plons!')}
     else if(k==='r_vuur'){anim('rsway');SFX.tik();setTimeout(SFX.tik,90);say('Lekker warm!')}
     else if(/^(r_plant|r_slak|r_riet|r_boom|r_zeester|r_koraal|r_cactus)$/.test(k)){anim('rsway');frogDo('tongue');say(k==='r_cactus'?'Au!':'Hap!');SFX.pop()}
     else{anim('rsway');frogDo('hop');say(pick(['Mooi!','Kijk eens!','Wauw!']));SFX.tik()}}
   else if(slot==='muur'){anim('rswing');frogDo('blink');say(k==='m_klok'?'Tik tak':k==='m_kikker'?'Dat ben ik!':'Mooi hè?');SFX.tik()}
   else if(slot==='plafond'){anim('rswing');
     if(k==='l_disco'){if(wrap){wrap.classList.add('disco');setTimeout(()=>wrap.classList.remove('disco'),2600)}frogDo('wobble');say('Feest!');note();setTimeout(note,160);setTimeout(note,320)}
     else if(wrap){const off=wrap.classList.toggle('lights-off');say(off?'Licht uit!':'Licht aan!');frogDo('blink');SFX.tik()}}
   else if(slot==='kleed'){anim('rtap');frogDo('wobble');say('Dansen!');SFX.pop()}
   else{anim('rtap');SFX.tik()}
  }catch(e){}
}
/* telefoon-terugknop: elke tik op terug sluit een popup of gaat een scherm terug, net als de pijl */
(()=>{
 const anyOv=()=>{if(document.querySelector('.htip,#stopAsk,#tkPick,.cele.on,.kpauze,.modal.on')||document.body.classList.contains('show-print'))return true;const bs=document.querySelector('.bsheet');return !!(bs&&getComputedStyle(bs).display!=='none')};
 const topModal=()=>{const l=[...document.querySelectorAll('.modal.on')];if(!l.length)return null;return l.map((m,i)=>[+getComputedStyle(m).zIndex||0,i,m]).sort((a,b)=>b[0]-a[0]||b[1]-a[1])[0][2]};
 const closeOverlay=()=>{
  if(document.querySelector('.htip')){try{hideTip()}catch(e){}return true}
  if($('#stopAsk')&&$('#saGo')){$('#saGo').click();return true}
  let e=document.querySelector('#tkPick .tkbd');if(e){e.click();return true}
  e=document.querySelector('.cele.on [data-c=x]');if(e){e.click();return true}
  const bs=document.querySelector('.bsheet');if(bs&&getComputedStyle(bs).display!=='none'){bs.click();return true}
  if(document.querySelector('.kpauze'))return true;
  if(document.body.classList.contains('show-print')){const c=$('#printClose');if(c){c.click();return true}}
  const m=topModal();if(m){const tb=m.querySelector('.thback');if(tb){tb.click();return true}const b=m.querySelector('button[aria-label="Terug"],button[aria-label="Sluiten"]');if(b){b.click();return true}m.classList.remove('on');return true}
  return false};
 const viewId=()=>{const v=document.querySelector('.view.on');return v?v.id:''};
 const isRoot=()=>{const v=viewId();return !v||v==='v-welkom'||(v==='v-nieuw'&&!S.profiles.length)};
 const goBack=()=>{
  if(closeOverlay())return true;
  const v=viewId();
  if(v==='v-quiz'){const c=$('#qClose');if(c){c.click();return true}}
  if(v==='v-res'){const c=$('#resHome');if(c){c.click();return true}}
  if(!isRoot()){const c=document.querySelector('#'+v+' .icon-btn[data-go]');if(c){c.click();return true}}
  return false};
 let onBuf=!!(history.state&&history.state.tkb),bufHref=location.href;
 const sync=()=>{try{if(onBuf)return;if(anyOv()||!isRoot()){history.pushState({tkb:1},'');onBuf=true;bufHref=location.href}}catch(e){}};
 window.__tkSync=sync;
 addEventListener('popstate',()=>{
  const nowBuf=!!(history.state&&history.state.tkb);
  if(onBuf&&!nowBuf&&location.href===bufHref){onBuf=false;if(goBack())setTimeout(sync,60);else if(typeof toast==='function')toast('Terug nog een keer om af te sluiten.')}
  else onBuf=nowBuf;
 });
 try{new MutationObserver(()=>{if(!onBuf)sync()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})}catch(e){}
 setTimeout(sync,300);
})();
/* verborgen dingetjes in Jouw eiland: tik op het raam of de kikker */
let eggTaps=0;
document.addEventListener('click',e=>{
 const w=e.target.closest&&e.target.closest('.kroomwrap .rwin');
 if(w){const svg=w.closest('svg'),fl=w.querySelector('.rwfly'),G=window.gsap,fk=svg.querySelector('.fk');sTap();
  if(fl&&G&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!fl._on){fl._on=1;const o={t:0};fl.setAttribute('opacity','1');
   G.to(o,{t:1,duration:1.6,ease:'none',onUpdate:()=>{const x=190-o.t*34,y=22+Math.sin(o.t*14)*4+o.t*10;fl.setAttribute('transform',`translate(${x-14*.3} ${y-14*.3}) scale(.3)`)},onComplete:()=>{fl.setAttribute('opacity','0');fl._on=0;if(fk&&window.Kikker)try{Kikker.hop(fk)}catch(x){}try{SFX.munt&&SFX.munt()}catch(x){}}})}
  else if(fk&&window.Kikker)try{Kikker.hop(fk)}catch(x){}
  return}
 const ri=e.target.closest&&e.target.closest('.kroomwrap .ri');
 if(ri){roomReact(ri);return}
 const f=e.target.closest&&e.target.closest('.kroomwrap .fk');
 if(f){eggTaps++;if(eggTaps%5===0){try{Kikker.hop(f);setTimeout(()=>Kikker.hop(f),420);party(24);toast('Wat een sprong!')}catch(x){}}}
},false);
}
