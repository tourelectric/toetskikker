// Toetskikker: elke druk op een knop doet iets (indrukken, trilling op Android, zacht klikje op de pincode).
(function(){
  var RM=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  var bord=/[?&]bord=1/.test(location.search)||location.pathname.indexOf('/digibord/')>-1;
  var SEL='button,a[href],[role="button"],[data-go],[data-kal],[data-help],label,summary,select,.prof,.slink';
  function soundOn(){try{return !bord&&typeof S!=='undefined'&&S.settings&&S.settings.sound}catch(e){return false}}
  function buzz(p){try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}
  function tick(f,v,d){if(!soundOn())return;try{var c=typeof acx==='function'?acx():null;if(!c)return;var t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.6,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}

  // iOS laat :active alleen zien als er een touchstart-luisteraar is
  document.addEventListener('touchstart',function(){},{passive:true});

  var down=null;
  function release(){if(!down)return;var d=down;down=null;setTimeout(function(){d.classList.remove('tk-down')},90)}
  document.addEventListener('pointerdown',function(e){
    var el=e.target&&e.target.closest?e.target.closest(SEL):null;
    if(!el||el.disabled||el.getAttribute('aria-disabled')==='true')return;
    release();el.classList.add('tk-down');down=el;
    if(e.pointerType!=='mouse')buzz(el.closest('#pad')?12:8);
  },{passive:true,capture:true});
  ['pointerup','pointercancel','dragstart','scroll'].forEach(function(t){document.addEventListener(t,release,{passive:true,capture:true})});

  // Pincode: klikje per cijfer, schudden en trillen bij een foute code, kwaakje bij een goede
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest?e.target.closest('#pad button'):null;if(!b)return;
    var k=b.getAttribute('data-k')||b.textContent;tick(k==='⌫'?900:1500,.03,.04);
  },true);
  function wirePin(){
    var dots=document.getElementById('pinDots'),err=document.getElementById('gErr');if(!dots||!err)return;
    var last=0,okT=0;
    new MutationObserver(function(){
      if((err.textContent||'').trim()){clearTimeout(okT);buzz([35,60,35]);if(!RM.matches){dots.classList.remove('shake');void dots.offsetWidth;dots.classList.add('shake');setTimeout(function(){dots.classList.remove('shake')},400)}}
    }).observe(err,{childList:true,characterData:true,subtree:true});
    new MutationObserver(function(){
      var n=dots.querySelectorAll('i.f').length,all=dots.querySelectorAll('i').length;
      if(n===all&&n>last){clearTimeout(okT);okT=setTimeout(function(){if(!(err.textContent||'').trim()){buzz([10,40,20]);if(soundOn()&&typeof kwaakTap==='function'){try{kwaakTap()}catch(e){}}}},450)}
      last=n;
    }).observe(dots,{attributes:true,subtree:true,attributeFilter:['class']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wirePin);else wirePin();
})();
