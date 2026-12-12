(function(){
'use strict';
const $=s=>document.querySelector(s);
const st={tafels:[2,5,10],soort:'keer',aantal:10,tijd:10};
const tb=$('#tb');
for(let i=2;i<=10;i++){const b=document.createElement('button');b.type='button';b.textContent=i;b.dataset.t=i;b.setAttribute('aria-pressed',st.tafels.includes(i));tb.appendChild(b)}
const sync=()=>tb.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',st.tafels.includes(+b.dataset.t)));
tb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const t=+b.dataset.t;st.tafels=st.tafels.includes(t)?st.tafels.filter(x=>x!==t):st.tafels.concat(t).sort((a,b)=>a-b);sync()});
$('#pre').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.tafels=b.dataset.p.split(',').map(Number);sync()});
const seg=(id,key,num)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st[key]=num?+b.dataset.v:b.dataset.v;$(id).querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
seg('#soort','soort');seg('#aantal','aantal',1);seg('#tijd','tijd',1);
const show=id=>{document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id))};
let sommen=[],i=0,open=false,timer=null,pa=0,pb=0,t0=0;
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function maak(){
  const out=[],seen=new Set();let guard=0;
  while(out.length<st.aantal&&guard++<2000){
    const t=st.tafels[rnd(0,st.tafels.length-1)],b=rnd(2,10);
    const soort=st.soort==='beide'?(Math.random()<.5?'keer':'deel'):st.soort;
    let q,a;
    if(soort==='keer'){const flip=Math.random()<.5;q=flip?`${t} × ${b}`:`${b} × ${t}`;a=t*b}
    else{q=`${t*b} : ${t}`;a=b}
    const k=q;if(seen.has(k)&&guard<1000)continue;seen.add(k);out.push({q,a});
  }
  return out;
}
function stopT(){if(timer){cancelAnimationFrame(timer);timer=null}$('#ring').classList.remove('on')}
function toon(){open=true;stopT();$('#ans').classList.add('on');$('#tap').textContent=i>=sommen.length-1?'Klaar':'Volgende som'}
function next(){
  if(i>=sommen.length-1&&open){eind();return}
  if(open){i++}
  open=false;volg()}
function volg(){
  const s=sommen[i];$('#sum').textContent=s.q;$('#ans').textContent=s.a;$('#ans').classList.remove('on');$('#tap').textContent='Toon het antwoord';
  $('#pn').textContent=`${i+1} / ${sommen.length}`;$('#pb').style.width=`${(i)/sommen.length*100}%`;
  stopT();
  if(st.tijd>0){const arc=$('#arc'),ring=$('#ring');ring.classList.add('on');t0=performance.now();
    const tick=now=>{const f=Math.min(1,(now-t0)/(st.tijd*1000));arc.style.strokeDashoffset=String(339.3*f);if(f<1){timer=requestAnimationFrame(tick)}else{timer=null;toon()}};
    arc.style.strokeDashoffset='0';timer=requestAnimationFrame(tick)}
}
function eind(){stopT();$('#ea').textContent=pa;$('#eb').textContent=pb;$('#es').textContent=`${sommen.length} sommen gedaan.`+(pa===pb?' Gelijkspel!':pa>pb?' Team 1 wint!':' Team 2 wint!');show('end')}
$('#go').addEventListener('click',()=>{if(!st.tafels.length){tb.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:240});return}
  sommen=maak();i=0;open=false;pa=0;pb=0;$('#pa').textContent=0;$('#pb2').textContent=0;show('play');volg()});
$('#tap').addEventListener('click',()=>{open?next():toon()});
$('#stop').addEventListener('click',()=>{stopT();show('set')});
$('#again').addEventListener('click',()=>show('set'));
const pt=(el,d,which)=>{if(which==='a')pa=Math.max(0,pa+d);else pb=Math.max(0,pb+d);$('#pa').textContent=pa;$('#pb2').textContent=pb};
$('#aPlus').addEventListener('click',()=>pt(0,1,'a'));$('#aMin').addEventListener('click',()=>pt(0,-1,'a'));
$('#bPlus').addEventListener('click',()=>pt(0,1,'b'));$('#bMin').addEventListener('click',()=>pt(0,-1,'b'));
document.addEventListener('keydown',e=>{if(!$('#play').classList.contains('on'))return;if(e.code==='Space'||e.code==='ArrowRight'||e.code==='Enter'){e.preventDefault();open?next():toon()}if(e.code==='Escape'){stopT();show('set')}});
})();
