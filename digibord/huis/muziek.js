(function(){
/* ===== muziek: eigen arrangementen, speelt via WebAudio ===== */
var NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function fq(n){var m=/^([A-G])(#?)(\d)$/.exec(n);if(!m)return 440;var s=NOTE[m[1]]+(m[2]?1:0)+(+m[3]+1)*12;return 440*Math.pow(2,(s-69)/12)}
function mel(str){return str.trim().split(/\s+/).map(function(p){var a=p.split(':');return [a[0],+a[1]]})}
var CH={C:['C3','G3','E4','G4','C5','G4','E4','G3'],Am:['A2','E3','C4','E4','A4','E4','C4','E3'],F:['F2','C3','A3','C4','F4','C4','A3','C3'],G:['G2','D3','B3','D4','G4','D4','B3','D3'],Dm:['D3','A3','F4','A4','D5','A4','F4','A3'],Em:['E3','B3','G4','B4','E5','B4','G4','B3']};
var TRACKS=[
 {naam:'Zachte sneeuw',bpm:70,beats:4,chords:['C','Am','F','G','C','Am','Dm','G'],arp:true,bells:false,
  mel:mel('E5:1 G5:1 E5:.5 D5:.5 C5:1  C5:1 E5:1 A5:2  A5:1 G5:.5 F5:.5 E5:1 F5:1  D5:2 B4:1 G4:1  E5:1 G5:1 C6:1 B5:.5 A5:.5  G5:1 E5:1 A5:1 C6:1  D6:1 C6:.5 A5:.5 F5:1 A5:1  G5:2 D5:1 B4:1')},
 {naam:'Sleebellen',bpm:118,beats:4,chords:['C','C','C','C','F','C','G','C'],arp:false,bells:true,
  mel:mel('E5:1 E5:1 E5:2  E5:1 E5:1 E5:2  E5:1 G5:1 C5:1.5 D5:.5  E5:4  F5:1 F5:1 F5:1.5 F5:.5  F5:1 E5:1 E5:1 E5:.5 E5:.5  E5:1 D5:1 D5:1 E5:1  D5:2 G5:2')},
 {naam:'Vrolijk Kerstfeest',bpm:104,beats:3,chords:['C','Dm','G','G','C','F','G','C'],arp:false,bells:true,pick:['G4:1'],
  mel:mel('G4:1 C5:1 C5:.5 D5:.5 C5:.5 B4:.5  A4:1 A4:1 A4:1  D5:1 D5:.5 E5:.5 D5:.5 C5:.5  B4:1 G4:1 G4:1  E5:1 E5:.5 F5:.5 E5:.5 D5:.5  C5:1 A4:1 G4:.5 G4:.5  A4:1 D5:1 B4:1  C5:3')}
];
var MU={ac:null,on:false,ti:0,loop:0,nextT:0,idx:0,ev:[],timer:null,master:null,rev:null,len:0};
function compile(tr){var ev=[],bt=60/tr.bpm,b=0,i;var bar=tr.beats;var off=0;if(tr.pick){off=1}
 var cur=off;for(i=0;i<tr.mel.length;i++){var n=tr.mel[i];ev.push({t:cur*bt,f:fq(n[0]),d:n[1]*bt,v:.5,k:'box'});cur+=n[1]}
 var total=Math.ceil(cur/bar)*bar;if(tr.pick)total=off+(Math.ceil((cur-off)/bar))*bar;
 var nb=Math.round((total-off)/bar);for(var c=0;c<nb;c++){var ch=CH[tr.chords[c%tr.chords.length]],st=(off+c*bar)*bt;
  ev.push({t:st,f:fq(ch[0]),d:bar*bt*.95,v:.34,k:'bass'});
  if(tr.arp){for(var a=0;a<8;a++)ev.push({t:st+a*bt*bar/8,f:fq(ch[a%8]),d:bt*1.2,v:.14,k:'box'})}
  else{ev.push({t:st+bt*2,f:fq(ch[1]),d:bt,v:.16,k:'box'});ev.push({t:st+bt*2,f:fq(ch[2]),d:bt,v:.12,k:'box'});if(bar===4){ev.push({t:st+bt*3,f:fq(ch[3]),d:bt,v:.1,k:'box'})}}
  if(tr.bells){for(var h=0;h<bar*2;h++)ev.push({t:st+h*bt*.5,f:0,d:.08,v:h%2?.05:.09,k:'bell'})}}
 ev.sort(function(a,b){return a.t-b.t});return {ev:ev,len:total*bt+bt}}
function irNoise(ac){var len=ac.sampleRate*2.6,buf=ac.createBuffer(2,len,ac.sampleRate);for(var ch=0;ch<2;ch++){var d=buf.getChannelData(ch);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.4)}return buf}
function voice(ac,out,e,t0){var t=t0+e.t;if(e.k==='bell'){var nb=ac.createBuffer(1,ac.sampleRate*.1,ac.sampleRate),dd=nb.getChannelData(0);for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);var s=ac.createBufferSource();s.buffer=nb;var f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=7200;f.Q.value=4;var g=ac.createGain();g.gain.value=e.v;s.connect(f);f.connect(g);g.connect(out);s.start(t);return}
 var g2=ac.createGain(),dur=e.k==='bass'?e.d:Math.max(e.d*1.4,1.1);g2.gain.setValueAtTime(.0001,t);g2.gain.exponentialRampToValueAtTime(e.v,t+(e.k==='bass'?.06:.006));g2.gain.exponentialRampToValueAtTime(.0001,t+dur);g2.connect(out);
 var parts=e.k==='bass'?[[1,1,'sine']]:[[1,1,'sine'],[2,.28,'sine'],[3,.1,'sine'],[4.01,.08,'sine']];parts.forEach(function(p){var o=ac.createOscillator();o.type=p[2];o.frequency.value=e.f*p[0];var pg=ac.createGain();pg.gain.value=p[1]*(p[0]>1?Math.max(.2,1-p[0]*.12):1);o.connect(pg);pg.connect(g2);o.start(t);o.stop(t+dur+.05)})}

function amb(ac){var id=(location.hash||'#atelier').slice(1);var fire=/atelier|kikkerhuis|sinterklaas|haard|noorderlicht|nacht/.test(id);
 function nbuf(sec,brown){var b=ac.createBuffer(1,ac.sampleRate*sec,ac.sampleRate),d=b.getChannelData(0),l=0;for(var i=0;i<d.length;i++){var w=Math.random()*2-1;if(brown){l=(l+.02*w)/1.02;d[i]=l*3.5}else d[i]=w}return b}
 var out=ac.createGain();out.gain.value=1;out.connect(ac.destination);
 var wb=ac.createBufferSource();wb.buffer=nbuf(6,true);wb.loop=true;var wf=ac.createBiquadFilter();wf.type='lowpass';wf.frequency.value=420;var wg=ac.createGain();wg.gain.value=.05;wb.connect(wf);wf.connect(wg);wg.connect(out);wb.start();
 var lfo=ac.createOscillator();lfo.frequency.value=.08;var lg=ac.createGain();lg.gain.value=.03;lfo.connect(lg);lg.connect(wg.gain);lfo.start();
 var nb=nbuf(2,false);
 if(fire){var rb=ac.createBufferSource();rb.buffer=nbuf(5,true);rb.loop=true;var rf=ac.createBiquadFilter();rf.type='lowpass';rf.frequency.value=170;var rg=ac.createGain();rg.gain.value=.09;rb.connect(rf);rf.connect(rg);rg.connect(out);rb.start();
  setInterval(function(){if(!MU.on)return;if(Math.random()<.5){var s=ac.createBufferSource();s.buffer=nb;var hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=1500+Math.random()*2500;var g=ac.createGain(),t=ac.currentTime,v=.02+Math.random()*.08;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.02+Math.random()*.05);s.connect(hp);hp.connect(g);g.connect(out);s.start(t,Math.random()*1.5,.1)}},75)}
 if(id==='slee'){setInterval(function(){if(!MU.on)return;var t=ac.currentTime;for(var k=0;k<4;k++){var f=2900+Math.random()*2600;var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.0001,t+k*.07);g.gain.exponentialRampToValueAtTime(.035,t+k*.07+.01);g.gain.exponentialRampToValueAtTime(.0001,t+k*.07+.5);o.connect(g);g.connect(out);o.start(t+k*.07);o.stop(t+k*.07+.55)}},2600)}
}
function musGraph(ac){var master=ac.createGain();master.gain.value=.8;var dry=ac.createGain();dry.gain.value=.75;var wet=ac.createGain();wet.gain.value=.5;var cv=ac.createConvolver();cv.buffer=irNoise(ac);var comp=ac.createDynamicsCompressor();dry.connect(master);dry.connect(cv);cv.connect(wet);wet.connect(master);master.connect(comp);comp.connect(ac.destination);return {in:dry,master:master}}
function musTick(){var ac=MU.ac;if(!ac||!MU.on)return;while(MU.nextT<ac.currentTime+.35){var tr=MU.cur;if(MU.idx>=tr.ev.length){MU.ti=(MU.ti+1)%TRACKS.length;MU.cur=compile(TRACKS[MU.ti]);MU.nextT=Math.max(MU.nextT,MU.base+MU.cur.len*0)+2.5;MU.base=MU.nextT;MU.idx=0;MU.name=TRACKS[MU.ti].naam;MU.len=MU.cur.len;MU.endT=MU.base+MU.len;continue}var e=tr.ev[MU.idx];var tt=MU.base+e.t;if(tt>ac.currentTime+.35)break;voice(ac,MU.g.in,e,MU.base);MU.idx++;if(MU.idx>=tr.ev.length){MU.nextT=MU.base+tr.len+.0;MU.base=MU.base+tr.len;MU.idx=tr.ev.length;MU.pend=true}}
 if(MU.pend&&MU.idx>=MU.cur.ev.length&&ac.currentTime>=MU.base-.2){MU.pend=false;MU.ti=(MU.ti+1)%TRACKS.length;MU.cur=compile(TRACKS[MU.ti]);MU.base=MU.base+2;MU.idx=0;MU.name=TRACKS[MU.ti].naam}}
function musStart(){if(MU.on)return;var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!MU.ac){MU.ac=new AC();MU.g=musGraph(MU.ac);try{amb(MU.ac)}catch(e){}MU.cur=compile(TRACKS[MU.ti]);MU.name=TRACKS[MU.ti].naam}if(MU.ac.state==='suspended')MU.ac.resume();MU.on=true;MU.base=MU.ac.currentTime+.4;MU.idx=0;MU.pend=false;clearInterval(MU.timer);MU.timer=setInterval(musTick,60);musTick();musBtn()}
function musStop(){MU.on=false;clearInterval(MU.timer);try{MU.master&&0;if(MU.ac)MU.ac.suspend()}catch(e){}musBtn()}
function musBtn(){var b=document.getElementById('bMus');if(!b)return;b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'+(MU.on?'':'<path d="M3 3l18 18"/>')+'</svg>'+(MU.on?'Muziek aan':'Muziek uit');b.setAttribute('aria-pressed',MU.on)}
function musRender(ti,sec){var OC=window.OfflineAudioContext;var oc=new OC(2,44100*sec,44100),g=musGraph(oc),c=compile(TRACKS[ti]);c.ev.forEach(function(e){if(e.t<sec)voice(oc,g.in,e,0)});return oc.startRendering().then(function(b){var d=b.getChannelData(0),mx=0,s=0;for(var i=0;i<d.length;i++){var a=Math.abs(d[i]);if(a>mx)mx=a;s+=d[i]*d[i]}return {peak:mx,rms:Math.sqrt(s/d.length),len:c.len}})}
window.__musRender=musRender;window.__TRACKS=function(){return TRACKS.map(function(t){return t.naam})};

var mb=document.getElementById('bMus');var pref=null;try{pref=localStorage.getItem('tk_mus')}catch(e){}
musBtn();mb.onclick=function(e){e.stopPropagation();if(MU.on){musStop();try{localStorage.setItem('tk_mus','uit')}catch(e){}}else{musStart();try{localStorage.setItem('tk_mus','aan')}catch(e){}}};
var BORD=/[?&]bord=1/.test(location.search);
window.TKM={go:function(v){try{if(!MU.on)musStart();else if(MU.ac&&MU.ac.state==='suspended')MU.ac.resume();TKM.vol(v==null?1:v)}catch(x){}setTimeout(function(){try{parent.postMessage({tk:'audio',state:MU.ac?MU.ac.state:'none'},'*')}catch(x){}},500)},vol:function(v){MU.vv=v;if(MU.g&&v!=null)MU.g.master.gain.value=.8*v},fade:function(to,sec){if(!MU.g||!MU.ac)return;var g=MU.g.master.gain,t=MU.ac.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(.8*to,t+sec);if(to===0)setTimeout(function(){musStop()},sec*1000+120)}};
addEventListener('message',function(e){var d=e.data;if(!d||!d.tk)return;
 if(d.tk==='go'){TKM.go(d.v)}
 else if(d.tk==='stop'){musStop()}else if(d.tk==='vol'){TKM.vol(d.v)}else if(d.tk==='fade'){TKM.fade(d.to,d.sec||1)}});
if(pref!=='uit'&&!BORD){var first=function(){document.removeEventListener('pointerdown',first,true);document.removeEventListener('keydown',first,true);if(!MU.on)musStart()};document.addEventListener('pointerdown',first,true);document.addEventListener('keydown',first,true)}
})();
