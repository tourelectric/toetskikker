(function(){
var $=function(i){return document.getElementById(i)};
var L=$('lights'),cl=['#FFC531','#FF5A36','#7EC8FF','#8EE6A8','#FF8AB8'];
for(var i=0;i<18;i++){var e=document.createElement('i');e.style.setProperty('--c',cl[i%5]);e.style.setProperty('--t',(i*0.27)+'s');e.style.setProperty('--d',[0,6,0,10,2,8][i%6]);L.appendChild(e)}
var fr=$('frog');fr.innerHTML=Kikker.svg('#2FC468',300,'blij','kerstmuts');
var MSG=[['Fijne feestdagen!','van Toetskikker'],['Goed gewerkt dit jaar!','Jullie mogen trots zijn'],['Even rust, even sneeuw','Kwaak!'],['Nog even volhouden','De vakantie komt eraan'],['Hoeveel sneeuwvlokken zie jij?','Tel maar mee']];
var m=$('msg'),k=0;function say(){m.style.opacity=0;setTimeout(function(){var a=MSG[k++%MSG.length];m.innerHTML=a[0]+'<small>'+a[1]+'</small>';m.style.opacity=1;try{Kikker.kwaak(fr.querySelector('svg'))}catch(e){}},700)}
say();setInterval(say,9000);
function hop(){try{Kikker.hop(fr.querySelector('svg'))}catch(e){}}setInterval(hop,4200);
var c=$('snow'),x=c.getContext('2d'),W,H,fl=[],dpr=Math.min(2,window.devicePixelRatio||1);
function rs(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);var n=Math.round(W*H/9000);fl=[];for(var i=0;i<n;i++)fl.push({x:Math.random()*W,y:Math.random()*H,r:1.5+Math.random()*4.5,v:.35+Math.random()*1.2,p:Math.random()*6.28,s:.4+Math.random()*.8})}
rs();addEventListener('resize',rs);
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function t(){x.clearRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.9)';for(var i=0;i<fl.length;i++){var f=fl[i];if(!rm){f.y+=f.v;f.p+=.01*f.s;f.x+=Math.sin(f.p)*.5}if(f.y>H+6){f.y=-6;f.x=Math.random()*W}x.beginPath();x.arc(f.x,f.y,f.r,0,6.283);x.fill()}requestAnimationFrame(t)}t();
document.body.addEventListener('click',function(){var d=document.documentElement;if(!document.fullscreenElement&&d.requestFullscreen){d.requestFullscreen().catch(function(){});$('hint').style.display='none'}else if(document.exitFullscreen){document.exitFullscreen()}});
})();
