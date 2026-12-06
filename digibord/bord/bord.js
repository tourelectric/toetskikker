(function(){
'use strict';
var $=function(i){return document.getElementById(i)};
var TAU=Math.PI*2,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var c=$('cv'),x=c.getContext('2d'),W=0,H=0,dpr=Math.min(2,window.devicePixelRatio||1);
function R(a,b){return a+Math.random()*(b-a)}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function rr(ctx,X,Y,w,h,r){ctx.beginPath();ctx.moveTo(X+r,Y);ctx.arcTo(X+w,Y,X+w,Y+h,r);ctx.arcTo(X+w,Y+h,X,Y+h,r);ctx.arcTo(X,Y+h,X,Y,r);ctx.arcTo(X,Y,X+w,Y,r);ctx.closePath()}
function star(ctx,X,Y,r,n,ir){ctx.beginPath();for(var i=0;i<n*2;i++){var a=-Math.PI/2+i*Math.PI/n,rad=i%2?r*(ir||.45):r;ctx.lineTo(X+Math.cos(a)*rad,Y+Math.sin(a)*rad)}ctx.closePath()}
function glow(ctx,X,Y,r,col,al){var g=ctx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,col.replace('A',al));g.addColorStop(1,col.replace('A',0));ctx.fillStyle=g;ctx.fillRect(X-r,Y-r,r*2,r*2)}
var PCOL=['#E53935','#FFC531','#2B7DE9','#2FC468','#FF8AB8','#7B5CE0','#FF8A3D'];
function pakje(ctx,X,Y,w,h,col,rot,lint){ctx.save();ctx.translate(X,Y);ctx.rotate(rot||0);ctx.fillStyle=col;rr(ctx,-w/2,-h/2,w,h,w*.08);ctx.fill();ctx.fillStyle='rgba(255,255,255,.28)';ctx.fillRect(-w/2,-h/2,w,h*.18);ctx.fillStyle=lint||'#FFF3C4';ctx.fillRect(-w*.07,-h/2,w*.14,h);ctx.fillRect(-w/2,-h*.07,w,h*.14);ctx.beginPath();ctx.ellipse(-w*.14,-h/2-h*.08,w*.14,h*.1,-.5,0,TAU);ctx.ellipse(w*.14,-h/2-h*.08,w*.14,h*.1,.5,0,TAU);ctx.fill();ctx.restore()}
/* sneeuw */
function mkSnow(n,v){var a=[];for(var i=0;i<n;i++)a.push({x:Math.random(),y:Math.random(),r:R(1.2,4.2),v:R(.5,1.6)*(v||1),p:R(0,TAU)});return a}
function drawSnow(a,t,dt,col){x.fillStyle=col||'rgba(255,255,255,.9)';for(var i=0;i<a.length;i++){var f=a[i];if(!rm){f.y+=f.v*dt*.00012*H/10;f.p+=dt*.0008;f.x+=Math.sin(f.p)*.0004*dt/16}if(f.y>1.02){f.y=-.02;f.x=Math.random()}if(f.x>1.02)f.x=-.02;if(f.x<-.02)f.x=1.02;x.beginPath();x.arc(f.x*W,f.y*H,f.r*(H/900+.5),0,TAU);x.fill()}}
function ground(col1,col2){var y=H*.84;var g=x.createLinearGradient(0,y,0,H);g.addColorStop(0,col1||'#F2FAFC');g.addColorStop(1,col2||'#BFE0EA');x.fillStyle=g;x.beginPath();x.moveTo(0,H);x.lineTo(0,y+H*.03);x.bezierCurveTo(W*.25,y-H*.04,W*.55,y+H*.05,W,y-H*.01);x.lineTo(W,H);x.closePath();x.fill()}
/* licht */
function lights(n,cols){var L=$('lights');L.innerHTML='';for(var i=0;i<n;i++){var e=document.createElement('i');e.style.setProperty('--c',cols[i%cols.length]);e.style.setProperty('--t',(i*.27)+'s');e.style.setProperty('--d',[0,6,0,10,2,8][i%6]);L.appendChild(e)}L.style.display='flex'}
/* ---------- thema's ---------- */
var TH={};
TH.sneeuw={naam:'Sneeuwbord',bg:['#17594A','#0E3B2E','#09261D'],outfit:'kerstmuts',fy:.9,lights:['#FFC531','#FF5A36','#7EC8FF','#8EE6A8','#FF8AB8'],
 msgs:[['Fijne feestdagen!','van Toetskikker'],['Goed gewerkt dit jaar!','Jullie mogen trots zijn'],['Even rust, even sneeuw','Kwaak!'],['Nog even volhouden','De vakantie komt eraan'],['Hoeveel sneeuwvlokken zie jij?','Tel maar eens mee']],
 init:function(S){S.s=mkSnow(Math.round(W*H/9000))},draw:function(t,dt,S){drawSnow(S.s,t,dt);ground()}};
TH.kerstboom={naam:'Kerstboom',bg:['#14305E','#0B1B3A','#060F22'],outfit:'kerstmuts',fx:.18,fy:.9,
 msgs:[['Kijk eens hoe hij schittert!','De kerstboom staat klaar'],['Welke bal is jouw favoriet?','Kies er maar een'],['Fijne kerst!','Gezellig samen'],['Hoeveel pakjes liggen er?','Tel ze maar']],
 init:function(S){S.s=mkSnow(Math.round(W*H/16000),.6);S.b=[];for(var i=0;i<46;i++)S.b.push({u:R(0,1),v:R(0,1),c:pick(PCOL),p:R(0,TAU)});},
 draw:function(t,dt,S){drawSnow(S.s,t,dt);ground('#EAF3F8','#AFC9DA');var cx=W*.64,base=H*.84,th=H*.74,tw=Math.min(W*.34,th*.66);
  x.fillStyle='#5B3A24';x.fillRect(cx-tw*.07,base-th*.06,tw*.14,th*.09);
  var tiers=4,i;for(i=0;i<tiers;i++){var yb=base-th*.06-i*th*.2,yt=yb-th*.3,w=tw*(1-i*.22)*.52;var g=x.createLinearGradient(cx-w,0,cx+w,0);g.addColorStop(0,'#0E6B3A');g.addColorStop(.5,'#1FA05A');g.addColorStop(1,'#0B5A31');x.fillStyle=g;x.beginPath();x.moveTo(cx,yt);x.lineTo(cx+w,yb);x.quadraticCurveTo(cx,yb+th*.04,cx-w,yb);x.closePath();x.fill();
   x.strokeStyle='rgba(255,215,100,.85)';x.lineWidth=3;x.beginPath();for(var k=0;k<=8;k++){var u=k/8,yy=yt+(yb-yt)*(.25+.55*u),ww=w*(.2+.8*u)*(k%2?.9:-.9);x.lineTo(cx+ww*(1),yy)}x.stroke()}
  var top=base-th*.06-(tiers-1)*th*.2-th*.3;
  for(i=0;i<S.b.length;i++){var b=S.b[i],yy=top+th*.05+b.v*(th*.62),half=tw*.5*(1-(base-th*.06-yy)/th*0)*Math.min(1,(yy-top)/(th*.62))*.82,bx=cx+(b.u*2-1)*Math.max(8,half),tw2=.5+.5*Math.sin(t*.003+b.p);glow(x,bx,yy,14+tw2*10,'rgba(255,230,160,A)',.35*tw2+.1);x.fillStyle=b.c;x.beginPath();x.arc(bx,yy,7+tw2,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.arc(bx-2,yy-2,2,0,TAU);x.fill()}
  var pul=.8+.2*Math.sin(t*.004);glow(x,cx,top-6,80*pul,'rgba(255,220,120,A)',.55);x.save();x.translate(cx,top-4);x.rotate(t*.0004);x.fillStyle='#FFD34D';star(x,0,0,26,5,.5);x.fill();x.restore();
  pakje(x,cx-tw*.3,base+4,tw*.2,tw*.15,'#E53935',-.05);pakje(x,cx+tw*.28,base+6,tw*.22,tw*.13,'#2B7DE9',.04);pakje(x,cx+tw*.06,base+12,tw*.15,tw*.15,'#FFC531',.02);pakje(x,cx-tw*.52,base+12,tw*.13,tw*.1,'#2FC468',.05)}};
TH.haard={naam:'Haardvuur',bg:['#3A2118','#24130E','#150A07'],outfit:'kerstmuts',fx:.8,fy:.9,
 msgs:[['Het is lekker warm hier','Kwaak!'],['Hoeveel kousen hangen er?','Tel maar mee'],['Kerst bij de haard','Even tot rust komen'],['Fijne feestdagen!','van Toetskikker']],
 init:function(S){S.sp=[];S.f=[];for(var i=0;i<9;i++)S.f.push({p:R(0,TAU),s:R(.8,1.3)});},
 draw:function(t,dt,S){var fl=H*.84;var g=x.createLinearGradient(0,fl,0,H);g.addColorStop(0,'#5C3A22');g.addColorStop(1,'#3A2414');x.fillStyle=g;x.fillRect(0,fl,W,H-fl);
  var mw=Math.min(W*.5,H*1.1),mx=W*.5-mw/2,mt=H*.2,mh=fl-mt;x.fillStyle='#7A4A38';rr(x,mx,mt,mw,mh,8);x.fill();x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=2;for(var r=0;r<9;r++){for(var cc=0;cc<7;cc++){var bx=mx+cc*mw/7+(r%2?mw/14:0),by=mt+r*mh/9;x.strokeRect(bx,by,mw/7,mh/9)}}
  var ox=mx+mw*.16,ow=mw*.68,oy=mt+mh*.34,oh=mh*.66;x.fillStyle='#120807';rr(x,ox,oy,ow,oh,ow*.1);x.fill();
  x.fillStyle='#8B5A3F';rr(x,mx-mw*.06,mt-12,mw*1.12,22,6);x.fill();
  var fire=.85+.15*Math.sin(t*.01)+.1*Math.sin(t*.023);glow(x,W*.5,fl-oh*.2,ow*.9*fire,'rgba(255,150,40,A)',.45);glow(x,W*.5,fl,W*.7,'rgba(255,120,30,A)',.18*fire);
  x.fillStyle='#4A2E1F';x.fillRect(ox+ow*.12,fl-oh*.1,ow*.76,oh*.1);x.fillRect(ox+ow*.2,fl-oh*.18,ow*.6,oh*.1);
  var i,n=S.f.length;for(i=0;i<n;i++){var f=S.f[i],fx=ox+ow*(.12+.76*i/(n-1)),hh=oh*(.34+.18*Math.sin(t*.008*f.s+f.p))*(1-Math.abs(i-(n-1)/2)/(n*.9)),fw=ow*.11;var gg=x.createLinearGradient(0,fl-oh*.1,0,fl-oh*.1-hh);gg.addColorStop(0,'#FFD34D');gg.addColorStop(.5,'#FF8A1F');gg.addColorStop(1,'rgba(229,57,53,.0)');x.fillStyle=gg;x.beginPath();x.moveTo(fx-fw,fl-oh*.1);x.quadraticCurveTo(fx-fw*.4,fl-oh*.1-hh*.5,fx+Math.sin(t*.01+f.p)*fw*.6,fl-oh*.1-hh);x.quadraticCurveTo(fx+fw*.5,fl-oh*.1-hh*.5,fx+fw,fl-oh*.1);x.closePath();x.fill()}
  if(!rm&&Math.random()<.35)S.sp.push({x:ox+ow*R(.2,.8),y:fl-oh*.2,vx:R(-.3,.3),vy:R(-1.6,-.6),l:1});
  for(i=S.sp.length-1;i>=0;i--){var p=S.sp[i];p.x+=p.vx*dt*.06;p.y+=p.vy*dt*.06;p.l-=dt*.0006;if(p.l<=0||p.y<mt){S.sp.splice(i,1);continue}x.fillStyle='rgba(255,200,90,'+p.l+')';x.beginPath();x.arc(p.x,p.y,2,0,TAU);x.fill()}
  var cols=['#E53935','#2FC468','#FFC531'];for(i=0;i<3;i++){var sx=mx+mw*(.2+.3*i),sw=Math.sin(t*.0018+i)*.06;x.save();x.translate(sx,mt+10);x.rotate(sw);x.fillStyle=cols[i];x.beginPath();x.moveTo(-16,0);x.lineTo(16,0);x.lineTo(14,70);x.quadraticCurveTo(14,96,-18,96);x.quadraticCurveTo(-26,90,-16,78);x.closePath();x.fill();x.fillStyle='#fff';rr(x,-19,-6,38,16,6);x.fill();x.restore()}
  x.strokeStyle='#1F8A4C';x.lineWidth=7;x.beginPath();x.moveTo(mx-mw*.06,mt-14);x.quadraticCurveTo(W*.5,mt+18,mx+mw*1.06,mt-14);x.stroke();for(i=0;i<14;i++){var u=i/13,gx=mx-mw*.06+u*mw*1.12,gy=mt-14+Math.sin(u*Math.PI)*32*.96+ (u<.5?0:0);var tw3=.5+.5*Math.sin(t*.004+i);glow(x,gx,gy,16,'rgba(255,230,150,A)',.4*tw3);x.fillStyle=PCOL[i%PCOL.length];x.beginPath();x.arc(gx,gy,5,0,TAU);x.fill()}
  x.fillStyle='#8E2B2B';x.beginPath();x.ellipse(W*.8,fl+(H-fl)*.45,Math.min(W*.2,260),(H-fl)*.32,0,0,TAU);x.fill();x.strokeStyle='#C94B4B';x.lineWidth=4;x.beginPath();x.ellipse(W*.8,fl+(H-fl)*.45,Math.min(W*.2,260)*.8,(H-fl)*.22,0,0,TAU);x.stroke()}};
TH.nacht={naam:'Kerstnacht',bg:['#0B1E4A','#0B2A55','#061330'],outfit:'kerstmuts',fx:.82,fy:.78,
 msgs:[['Stille nacht','Even naar de sterren kijken'],['Heb jij de vallende ster gezien?','Doe maar een wens'],['Fijne feestdagen!','van Toetskikker'],['Hoeveel lichtjes zie jij?','In het huisje brandt licht']],
 init:function(S){S.st=[];for(var i=0;i<170;i++)S.st.push({x:Math.random(),y:Math.random()*.7,r:R(.6,2),p:R(0,TAU)});S.s=mkSnow(Math.round(W*H/22000),.5);S.sh=null;S.nx=3000},
 draw:function(t,dt,S){var i;for(i=0;i<S.st.length;i++){var s=S.st[i],a=.4+.6*(.5+.5*Math.sin(t*.002+s.p));x.fillStyle='rgba(255,255,255,'+a+')';x.beginPath();x.arc(s.x*W,s.y*H,s.r,0,TAU);x.fill()}
  for(var b=0;b<3;b++){var gg=x.createLinearGradient(0,H*.05,0,H*.5);var cl=[['80,255,170','60,200,255'],['120,255,200','150,120,255'],['60,255,160','80,180,255']][b];gg.addColorStop(0,'rgba('+cl[0]+',0)');gg.addColorStop(.5,'rgba('+cl[0]+',.22)');gg.addColorStop(1,'rgba('+cl[1]+',0)');x.fillStyle=gg;x.beginPath();x.moveTo(0,H*.55);for(var k=0;k<=40;k++){var u=k/40;x.lineTo(u*W,H*(.22+b*.07)+Math.sin(u*5+t*.0005*(b+1)+b)*H*.06+Math.sin(u*11+t*.0009)*H*.015)}x.lineTo(W,H*.6);x.closePath();x.fill()}
  S.nx-=dt;if(S.nx<0&&!S.sh&&!rm){S.sh={x:R(.1,.7)*W,y:R(.05,.25)*H,l:1};S.nx=R(5000,9000)}if(S.sh){var q=S.sh;q.x+=dt*.9;q.y+=dt*.4;q.l-=dt*.0009;x.strokeStyle='rgba(255,255,255,'+Math.max(0,q.l)+')';x.lineWidth=3;x.beginPath();x.moveTo(q.x,q.y);x.lineTo(q.x-90,q.y-40);x.stroke();if(q.l<=0)S.sh=null}
  x.fillStyle='#0A1A38';x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.74);x.bezierCurveTo(W*.2,H*.66,W*.4,H*.78,W*.6,H*.72);x.bezierCurveTo(W*.8,H*.66,W*.9,H*.74,W,H*.7);x.lineTo(W,H);x.closePath();x.fill();
  var g2=x.createLinearGradient(0,H*.76,0,H);g2.addColorStop(0,'#E4EEF8');g2.addColorStop(1,'#9FB8D2');x.fillStyle=g2;x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.86);x.bezierCurveTo(W*.3,H*.8,W*.6,H*.9,W,H*.84);x.lineTo(W,H);x.closePath();x.fill();
  var hx=W*.2,hy=H*.8,hw=Math.min(W*.14,170);x.fillStyle='#5C3A28';x.fillRect(hx,hy-hw*.55,hw,hw*.55);x.fillStyle='#F4F8FC';x.beginPath();x.moveTo(hx-8,hy-hw*.55);x.lineTo(hx+hw/2,hy-hw*1.05);x.lineTo(hx+hw+8,hy-hw*.55);x.closePath();x.fill();var fl2=.8+.2*Math.sin(t*.01);glow(x,hx+hw*.3,hy-hw*.3,hw*.7*fl2,'rgba(255,200,90,A)',.5);x.fillStyle='#FFD36B';x.fillRect(hx+hw*.2,hy-hw*.4,hw*.22,hw*.22);x.fillRect(hx+hw*.6,hy-hw*.4,hw*.2,hw*.22);
  for(i=0;i<4;i++){var px=W*(.04+.05*i)+i*8,ph=H*(.16+.03*(i%2));x.fillStyle='#0C3D2B';x.beginPath();x.moveTo(px,H*.86-ph);x.lineTo(px+ph*.3,H*.86);x.lineTo(px-ph*.3,H*.86);x.closePath();x.fill()}
  drawSnow(S.s,t,dt)}};
/* sinterklaas */
TH.pakjes={naam:'Pakjesavond',bg:['#8A1A2B','#5A0F1C','#2E0710'],outfit:'mijter',fy:.9,lights:['#FFC531','#fff','#FF8AB8','#7EC8FF'],
 msgs:[['Wie heeft er een pakje?','Het is pakjesavond!'],['Hoeveel pakjes tel jij?','Kijk maar goed'],['Een gedicht voor jou','Rijm maar mee'],['Fijne Sinterklaasavond!','van Toetskikker']],
 init:function(S){S.p=[];for(var i=0;i<26;i++)S.p.push({x:Math.random(),y:Math.random(),w:R(26,64),c:pick(PCOL),v:R(.5,1.4),r:R(0,TAU),vr:R(-.002,.002),p:R(0,TAU)});S.cf=[];for(i=0;i<70;i++)S.cf.push({x:Math.random(),y:Math.random(),c:pick(PCOL),v:R(.3,.9),p:R(0,TAU)})},
 draw:function(t,dt,S){var i;for(i=0;i<S.cf.length;i++){var f=S.cf[i];if(!rm){f.y+=f.v*dt*.00006;f.p+=dt*.003}if(f.y>1.03)f.y=-.03;x.save();x.translate(f.x*W+Math.sin(f.p)*8,f.y*H);x.rotate(f.p);x.fillStyle=f.c;x.fillRect(-4,-2,8,4);x.restore()}
  for(i=0;i<S.p.length;i++){var p=S.p[i];if(!rm){p.y+=p.v*dt*.00005;p.r+=p.vr*dt}if(p.y>1.1){p.y=-.12;p.x=Math.random()}pakje(x,p.x*W+Math.sin(t*.0008+p.p)*10,p.y*H,p.w*(H/800+.4),p.w*.8*(H/800+.4),p.c,p.r)}
  var g=x.createLinearGradient(0,H*.85,0,H);g.addColorStop(0,'#6B1424');g.addColorStop(1,'#3A0A14');x.fillStyle=g;x.fillRect(0,H*.88,W,H*.12);
  var base=H*.9;[[.08,70,50,'#2B7DE9'],[.14,50,60,'#FFC531'],[.86,80,56,'#2FC468'],[.92,56,70,'#FF8AB8'],[.2,46,40,'#E53935'],[.8,50,44,'#7B5CE0']].forEach(function(b){var k=H/800+.4;pakje(x,W*b[0],base-b[2]*k*.4,b[1]*k,b[2]*k,b[3],0)})}};
TH.noten={naam:'Pepernotenregen',bg:['#3D2A6B','#2A1B52','#150C30'],outfit:'mijter',fy:.9,
 msgs:[['Het regent pepernoten!','Vang er maar een'],['Pepernoten of kruidnoten?','Stem maar met je hand'],['Hoeveel noten vallen er?','Tel ze maar'],['Lekker, hoor!','Maar niet te veel']],
 init:function(S){S.n=[];for(var i=0;i<90;i++)S.n.push({x:Math.random(),y:Math.random(),r:R(7,14),v:R(.7,1.6),p:R(0,TAU),b:0});S.pile=[];for(i=0;i<110;i++)S.pile.push({x:Math.random(),y:Math.random(),r:R(8,13)})},
 draw:function(t,dt,S){var i,k=H/800+.45;for(i=0;i<S.n.length;i++){var n=S.n[i];if(!rm){n.y+=n.v*dt*.00006}if(n.y>.9){n.y=-.04;n.x=Math.random()}var X=n.x*W,Y=n.y*H,rad=n.r*k;x.save();x.translate(X,Y);x.rotate(t*.001+n.p);var g=x.createRadialGradient(-rad*.3,-rad*.3,1,0,0,rad);g.addColorStop(0,'#C98B52');g.addColorStop(1,'#7A4A22');x.fillStyle=g;x.beginPath();x.arc(0,0,rad,0,TAU);x.fill();x.fillStyle='rgba(60,30,10,.5)';x.beginPath();x.arc(rad*.3,rad*.2,rad*.12,0,TAU);x.arc(-rad*.3,rad*.1,rad*.1,0,TAU);x.arc(0,-rad*.4,rad*.1,0,TAU);x.fill();x.restore()}
  x.fillStyle='#4A2E1F';x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.9);x.bezierCurveTo(W*.25,H*.82,W*.75,H*.82,W,H*.9);x.lineTo(W,H);x.closePath();x.fill();for(i=0;i<S.pile.length;i++){var q=S.pile[i],px=q.x*W,py=H*(.88+q.y*.12)-Math.sin(q.x*Math.PI)*H*.06,rd=q.r*k;var g2=x.createRadialGradient(px-rd*.3,py-rd*.3,1,px,py,rd);g2.addColorStop(0,'#D39A5E');g2.addColorStop(1,'#7A4A22');x.fillStyle=g2;x.beginPath();x.arc(px,py,rd,0,TAU);x.fill()}}};
TH.dak={naam:'Schoen zetten',bg:['#0F2A5C','#0B1B40','#060F26'],outfit:'mijter',fx:.74,fy:.8,
 msgs:[['Zet je schoen!','Misschien komt er iets in'],['Hoor je de paardenhoeven?','Op het dak, tiktaktak'],['Eén pakje door de schoorsteen','Hoeveel passen er in?'],['Welterusten, en tot morgen!','Kwaak!']],
 init:function(S){S.st=[];for(var i=0;i<130;i++)S.st.push({x:Math.random(),y:Math.random()*.6,r:R(.6,1.9),p:R(0,TAU)});S.d=[];S.nx=500;S.sm=[];S.sp=[]},
 draw:function(t,dt,S){var i;for(i=0;i<S.st.length;i++){var s=S.st[i],a=.4+.6*(.5+.5*Math.sin(t*.002+s.p));x.fillStyle='rgba(255,255,255,'+a+')';x.beginPath();x.arc(s.x*W,s.y*H,s.r,0,TAU);x.fill()}
  glow(x,W*.2,H*.2,H*.28,'rgba(255,240,190,A)',.35);x.fillStyle='#FFF1C4';x.beginPath();x.arc(W*.2,H*.2,H*.08,0,TAU);x.fill();x.fillStyle='rgba(220,200,150,.45)';x.beginPath();x.arc(W*.19,H*.19,H*.012,0,TAU);x.arc(W*.215,H*.225,H*.018,0,TAU);x.fill();
  var rx=W*.38,ry=H*.5,sx=W*1.05,sy=H*.86;x.fillStyle='#2A1F3D';x.beginPath();x.moveTo(rx,ry);x.lineTo(sx,sy-H*.28);x.lineTo(sx,H);x.lineTo(rx-W*.06,H);x.closePath();x.fill();x.strokeStyle='rgba(255,255,255,.07)';x.lineWidth=2;for(i=0;i<9;i++){x.beginPath();x.moveTo(rx-W*.06+i*W*.08,H);x.lineTo(rx+i*W*.1,ry+(sy-H*.28-ry)*(i/9));x.stroke()}
  x.fillStyle='#F0F6FF';x.beginPath();x.moveTo(rx-8,ry+4);x.lineTo(sx,sy-H*.28-4);x.lineTo(sx,sy-H*.28+14);x.lineTo(rx-8,ry+22);x.closePath();x.fill();
  var cx=W*.62,cy=H*.5+(W*.62-rx)/(sx-rx)*(sy-H*.28-ry*1)+ (ry-H*.5)*0;cy=ry+(cx-rx)/(sx-rx)*(sy-H*.28-ry);var cw=Math.min(W*.08,100),chh=cw*1.5;x.fillStyle='#7A3E2E';x.fillRect(cx,cy-chh,cw,chh);x.fillStyle='#4A2418';x.fillRect(cx-6,cy-chh-8,cw+12,12);x.fillStyle='#F0F6FF';x.fillRect(cx-6,cy-chh-14,cw+12,8);
  if(!rm&&Math.random()<.08)S.sm.push({x:cx+cw/2,y:cy-chh-14,r:6,l:1});for(i=S.sm.length-1;i>=0;i--){var m=S.sm[i];m.y-=dt*.04;m.x+=dt*.015;m.r+=dt*.006;m.l-=dt*.0004;if(m.l<=0){S.sm.splice(i,1);continue}x.fillStyle='rgba(220,225,240,'+m.l*.35+')';x.beginPath();x.arc(m.x,m.y,m.r,0,TAU);x.fill()}
  S.nx-=dt;if(S.nx<0&&!rm){S.d.push({x0:W*R(.45,.75),y0:-40,t:0,c:pick(PCOL),w:R(34,50)});S.nx=R(2200,3600)}
  for(i=S.d.length-1;i>=0;i--){var d=S.d[i];d.t+=dt*.00045;var u=Math.min(1,d.t),px=d.x0+(cx+cw/2-d.x0)*u,py=d.y0+(cy-chh-14-d.y0)*u*u;pakje(x,px,py,d.w*(1-u*.5)*(H/800+.4),d.w*.8*(1-u*.5)*(H/800+.4),d.c,u*TAU*1.5);if(u>=1){for(var q=0;q<10;q++)S.sp.push({x:px,y:py,vx:R(-.15,.15)*dt,vy:R(-.2,-.02)*dt,l:1});S.d.splice(i,1)}}
  for(i=S.sp.length-1;i>=0;i--){var p=S.sp[i];p.x+=p.vx*5;p.y+=p.vy*5+1;p.l-=.03;if(p.l<=0){S.sp.splice(i,1);continue}x.fillStyle='rgba(255,220,100,'+p.l+')';star(x,p.x,p.y,4,4,.4);x.fill()}
  var sh=H*.12,shx=W*.1,shy=H*.9;x.fillStyle='#7B4B2A';x.beginPath();x.moveTo(shx,shy-sh);x.lineTo(shx+sh*.55,shy-sh);x.lineTo(shx+sh*.7,shy-sh*.45);x.quadraticCurveTo(shx+sh*1.3,shy-sh*.4,shx+sh*1.3,shy);x.lineTo(shx,shy);x.closePath();x.fill();x.fillStyle='#E8B94A';x.fillRect(shx-4,shy-sh*.2,sh*1.4,sh*.2);x.fillStyle='#FF8A1F';x.beginPath();x.moveTo(shx+sh*.15,shy-sh);x.lineTo(shx+sh*.3,shy-sh*1.7);x.lineTo(shx+sh*.42,shy-sh);x.closePath();x.fill();x.fillStyle='#2FC468';x.beginPath();x.arc(shx+sh*.3,shy-sh*1.74,5,0,TAU);x.fill();x.fillStyle='#E8B94A';for(i=0;i<9;i++){x.fillRect(shx+sh*.1+i*5,shy-sh-8-(i%3)*3,2,12)}}};
TH.boot={naam:'Stoomboot',bg:['#FFB36B','#E5736B','#6B4C8F'],outfit:'mijter',fx:.13,fy:.97,
 msgs:[['Daar komt de stoomboot!','Hij is er bijna'],['Hoor je de scheepshoorn?','Toet toet!'],['Hoeveel vlaggetjes zie je?','Tel ze maar'],['Welkom in Nederland!','Fijne Sinterklaas!']],
 init:function(S){S.g=[];for(var i=0;i<5;i++)S.g.push({x:Math.random(),y:R(.12,.4),v:R(.4,.9),p:R(0,TAU)});S.sm=[];S.cl=[];for(i=0;i<5;i++)S.cl.push({x:Math.random(),y:R(.08,.3),w:R(.1,.22),v:R(.2,.5)});S.fw=[];S.nf=2500},
 draw:function(t,dt,S){var i;glow(x,W*.78,H*.5,H*.5,'rgba(255,230,160,A)',.5);x.fillStyle='#FFF1B8';x.beginPath();x.arc(W*.78,H*.5,H*.1,0,TAU);x.fill();
  for(i=0;i<S.cl.length;i++){var cl=S.cl[i];if(!rm)cl.x+=cl.v*dt*.000006;if(cl.x>1.2)cl.x=-.2;x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(cl.x*W,cl.y*H,cl.w*W,cl.w*W*.18,0,0,TAU);x.ellipse(cl.x*W+cl.w*W*.3,cl.y*H-8,cl.w*W*.5,cl.w*W*.14,0,0,TAU);x.fill()}
  S.nf-=dt;if(S.nf<0&&!rm){S.fw.push({x:W*R(.15,.6),y:H*R(.1,.3),t:0,c:pick(PCOL)});S.nf=R(2500,4500)}for(i=S.fw.length-1;i>=0;i--){var f=S.fw[i];f.t+=dt*.0008;if(f.t>1){S.fw.splice(i,1);continue}for(var k=0;k<16;k++){var a=k/16*TAU,r2=f.t*H*.12;x.fillStyle=f.c;x.globalAlpha=1-f.t;x.beginPath();x.arc(f.x+Math.cos(a)*r2,f.y+Math.sin(a)*r2+f.t*14,3,0,TAU);x.fill()}x.globalAlpha=1}
  for(i=0;i<S.g.length;i++){var g=S.g[i];if(!rm)g.x+=g.v*dt*.00003;if(g.x>1.1)g.x=-.1;var gx=g.x*W,gy=g.y*H+Math.sin(t*.002+g.p)*10,fl=Math.sin(t*.008+g.p)*6;x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(gx-14,gy+fl);x.quadraticCurveTo(gx-6,gy-8,gx,gy);x.quadraticCurveTo(gx+6,gy-8,gx+14,gy+fl);x.stroke()}
  var hz=H*.72;function sea(off,col,amp,sp,ph){x.fillStyle=col;x.beginPath();x.moveTo(0,H);for(var k=0;k<=60;k++){var u=k/60;x.lineTo(u*W,hz+off+Math.sin(u*9+t*sp+ph)*amp+Math.sin(u*4+t*sp*.6)*amp*.6)}x.lineTo(W,H);x.closePath();x.fill()}
  sea(0,'#5B7FB5',8,.0012,0);
  var bx=W*.5,by=hz+14+Math.sin(t*.0015)*8,bw=Math.min(W*.5,H*.9),bh=bw*.14,rot=Math.sin(t*.0012)*.03;x.save();x.translate(bx,by);x.rotate(rot);
  x.fillStyle='#233B66';x.beginPath();x.moveTo(-bw/2,-bh);x.lineTo(bw/2,-bh);x.quadraticCurveTo(bw*.46,bh*.6,bw*.36,bh*.7);x.lineTo(-bw*.38,bh*.7);x.quadraticCurveTo(-bw*.48,bh*.5,-bw/2,-bh);x.fill();x.fillStyle='#E53935';x.fillRect(-bw*.47,-bh*.5,bw*.94,bh*.28);x.fillStyle='#fff';x.fillRect(-bw*.49,-bh*1.08,bw*.98,bh*.14);
  x.fillStyle='#F6EFE0';rr(x,-bw*.28,-bh*2.6,bw*.5,bh*1.5,10);x.fill();for(i=0;i<5;i++){x.fillStyle='#7EC8FF';x.beginPath();x.arc(-bw*.22+i*bw*.1,-bh*1.9,bh*.26,0,TAU);x.fill()}
  x.fillStyle='#E53935';rr(x,bw*.12,-bh*3.6,bw*.09,bh*1.3,6);x.fill();x.fillStyle='#FFC531';x.fillRect(bw*.12,-bh*3.2,bw*.09,bh*.2);x.fillStyle='#222';x.fillRect(bw*.12,-bh*3.7,bw*.09,bh*.12);
  x.strokeStyle='#5C3A24';x.lineWidth=4;x.beginPath();x.moveTo(-bw*.36,-bh);x.lineTo(-bw*.36,-bh*4);x.stroke();for(i=0;i<9;i++){x.fillStyle=PCOL[i%PCOL.length];x.beginPath();var X0=-bw*.36+i*bw*.07,Y0=-bh*4+Math.sin(i)*3+i*bh*.3;x.moveTo(X0,Y0);x.lineTo(X0+bw*.025,Y0+bh*.35);x.lineTo(X0+bw*.05,Y0);x.fill()}
  x.restore();
  if(!rm&&Math.random()<.2)S.sm.push({x:bx+bw*.165,y:by-bh*3.7,r:8,l:1});for(i=S.sm.length-1;i>=0;i--){var m=S.sm[i];m.y-=dt*.04;m.x-=dt*.02;m.r+=dt*.01;m.l-=dt*.0005;if(m.l<=0){S.sm.splice(i,1);continue}x.fillStyle='rgba(240,240,250,'+m.l*.5+')';x.beginPath();x.arc(m.x,m.y,m.r,0,TAU);x.fill()}
  sea(H*.06,'#3E5F98',10,.0015,2);sea(H*.14,'#2C4777',12,.0017,4)}};
TH.aftellen={naam:'Aftellen tot Kerst',bg:['#7B1E2E','#4A1020','#2A0912'],outfit:'kerstmuts',fx:.87,fy:.92,count:true,lights:['#FFC531','#7EC8FF','#8EE6A8','#FF8AB8','#fff'],
 init:function(S){S.s=mkSnow(Math.round(W*H/12000),.8);S.o=[];for(var i=0;i<9;i++)S.o.push({x:(i+.5)/9,l:R(.1,.32),c:pick(PCOL),p:R(0,TAU),r:R(18,30)})},
 draw:function(t,dt,S){drawSnow(S.s,t,dt);var i;for(i=0;i<S.o.length;i++){var o=S.o[i],sw=Math.sin(t*.0014+o.p)*.07,X=o.x*W,L=o.l*H;x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2;x.beginPath();x.moveTo(X,0);x.lineTo(X+Math.sin(sw)*L,Math.cos(sw)*L);x.stroke();var ox=X+Math.sin(sw)*L,oy=Math.cos(sw)*L,rad=o.r*(H/800+.4);var g=x.createRadialGradient(ox-rad*.3,oy-rad*.3,2,ox,oy+rad,rad*1.2);g.addColorStop(0,'#fff');g.addColorStop(.25,o.c);g.addColorStop(1,'rgba(0,0,0,.4)');x.fillStyle=o.c;x.beginPath();x.arc(ox,oy+rad,rad,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.arc(ox-rad*.3,oy+rad*.7,rad*.25,0,TAU);x.fill();x.fillStyle='#E8B94A';x.fillRect(ox-rad*.2,oy-2,rad*.4,8)}ground('#F7E9EA','#D9B6BC')}};
function quizTheme(base,naam,bg,outfit,kind){var o=Object.assign({},base);o.naam=naam;o.bg=bg;o.outfit=outfit;o.quiz=kind;o.msgs=null;o.fx=.88;o.fy=.94;return o}
TH.sintrekenen=quizTheme(TH.pakjes,'Sinterklaas-rekenen',['#8A1A2B','#5A0F1C','#2E0710'],'mijter','sint');
TH.kerstrekenen=quizTheme(TH.sneeuw,'Kerst-rekenen',['#17594A','#0E3B2E','#09261D'],'kerstmuts','kerst');
window.__TH=TH;
/* ---------- engine ---------- */
var id=(location.hash||'#sneeuw').slice(1);if(!TH[id])id='sneeuw';var T=TH[id],S={};
if(id==='boot')$('msg').style.top='4vh';
document.title=T.naam+' | Digibord Toetskikker';
document.body.style.background='radial-gradient(120% 90% at 50% 20%,'+T.bg[0]+' 0%,'+T.bg[1]+' 60%,'+T.bg[2]+' 100%)';
var fr=$('frog');function fogFrog(){fr.innerHTML=Kikker.svg('#2FC468',300,'blij',T.outfit)}fogFrog();
fr.style.left=((T.fx==null?.5:T.fx)*100)+'%';fr.style.bottom=((1-(T.fy||.9))*100*.9)+'vh';
if(T.lights)lights(18,T.lights);
function rs(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);T.init&&T.init(S)}
rs();addEventListener('resize',rs);
var last=performance.now();
function loop(now){var dt=Math.min(60,now-last);last=now;x.clearRect(0,0,W,H);if(T.quiz)x.globalAlpha=.4;T.draw(now,rm?0:dt,S);x.globalAlpha=1;requestAnimationFrame(loop)}requestAnimationFrame(loop);
/* berichten */
var m=$('msg'),k=0;
function say(step){if(T.quiz||T.count)return;k=(k+(step||1)+T.msgs.length)%T.msgs.length;m.style.opacity=0;setTimeout(function(){var a=T.msgs[k];m.innerHTML=a[0]+'<small>'+a[1]+'</small>';m.style.opacity=1;try{Kikker.kwaak(fr.querySelector('svg'),'Kwaak!')}catch(e){}},400)}
var msgTimer;
if(T.msgs){var a0=T.msgs[0];m.innerHTML=a0[0]+'<small>'+a0[1]+'</small>';msgTimer=setInterval(function(){say(1)},9000)}
setInterval(function(){try{Kikker.hop(fr.querySelector('svg'))}catch(e){}},4200);
/* aftellen */
if(T.count){var now=new Date(),y=now.getFullYear(),tgt=new Date(y,11,25);var d0=new Date(y,now.getMonth(),now.getDate());var days=Math.round((tgt-d0)/864e5);if(days<0){tgt=new Date(y+1,11,25);days=Math.round((tgt-d0)/864e5)}
 m.innerHTML=days===0?'Het is Kerst!<small>Fijne feestdagen</small>':'<span class="big">'+days+'</span>'+(days===1?'dag':'dagen')+' tot Kerst<small>'+(days===0?'':'Elke dag een stukje dichterbij')+'</small>';m.classList.add('count')}
/* quiz */
var qz=$('quiz');
if(T.quiz){var lv=1,qi=0,ans=false,qT,qTime=12000,qStart=0;
 var LV=['Makkelijk','Gemiddeld','Pittig'];
 function gen(){var r=Math.random(),a,b;if(lv===0){if(r<.5){a=Math.floor(R(3,10));b=Math.floor(R(3,10));return [a+' × '+b,a*b]}a=Math.floor(R(20,90));b=Math.floor(R(10,50));return [a+' + '+b,a+b]}
  if(lv===1){if(r<.3){a=Math.floor(R(6,13));b=Math.floor(R(6,13));return [a+' × '+b,a*b]}if(r<.55){b=Math.floor(R(4,10));a=b*Math.floor(R(6,13));return [a+' : '+b,a/b]}if(r<.8){a=pick([10,20,25,50]);b=pick([40,60,80,120,200]);return [a+'% van '+b,a*b/100]}a=pick([2,3,4,5]);b=pick([20,24,30,40]);var d=pick([4,5,8,10]);return null}
  if(r<.25){a=Math.floor(R(12,35));b=Math.floor(R(6,19));return [a+' × '+b,a*b]}if(r<.5){var p=pick([15,30,35,60,75]),q=pick([40,80,120,200,360]);return [p+'% van '+q,p*q/100]}if(r<.75){a=Math.floor(R(300,990));b=Math.floor(R(120,480));return [a+' + '+b+' − '+Math.floor(R(10,90)),null]}a=pick([3,5,7]);var dd=pick([4,8,10]);var mm=dd*Math.floor(R(3,9));return [a+'/'+dd+' van '+mm,mm/dd*a]}
 function nq(){var q=null,g=0;while(!q||q[1]===null){q=gen();g++;if(g>30){q=['6 × 7',42];break}if(q&&q[1]===null){var mt=q[0].match(/(\d+) \+ (\d+) − (\d+)/);if(mt)q=[q[0],+mt[1]+ +mt[2]-+mt[3]]}}return q}
 var cur,tick;
 function show(){cur=nq();ans=false;qStart=performance.now();$('qn').textContent='Vraag '+(++qi);$('qq').textContent=cur[0]+' = ?';$('qa').textContent='';$('qa').style.opacity=0;$('qb').style.width='100%';$('qh').textContent='Tik op het bord voor het antwoord';clearInterval(tick);tick=setInterval(function(){var u=1-(performance.now()-qStart)/qTime;$('qb').style.width=Math.max(0,u*100)+'%';if(u<=0&&!ans)reveal()},100)}
 function reveal(){ans=true;clearInterval(tick);$('qa').textContent=cur[1];$('qa').style.opacity=1;$('qh').textContent='Tik voor de volgende vraag';try{Kikker.kwaak(fr.querySelector('svg'),'Goed zo!')}catch(e){}}
 qz.style.display='block';$('qlv').onclick=function(e){e.stopPropagation();lv=(lv+1)%3;$('qlv').textContent='Niveau: '+LV[lv];show()};$('qlv').textContent='Niveau: '+LV[lv];
 window.__quizTap=function(){if(!ans)reveal();else show()};show()}
/* knoppen */
var bar=$('bar'),hide;function wake(){bar.classList.add('on');clearTimeout(hide);hide=setTimeout(function(){bar.classList.remove('on')},3500)}
addEventListener('mousemove',wake);addEventListener('touchstart',wake,{passive:true});wake();
function fs(){var d=document.documentElement;if(!document.fullscreenElement&&d.requestFullscreen)d.requestFullscreen().catch(function(){});else if(document.exitFullscreen)document.exitFullscreen()}
$('bFs').onclick=function(e){e.stopPropagation();fs()};
$('bNext').onclick=function(e){e.stopPropagation();if(T.quiz)window.__quizTap();else say(1)};
$('bPrev').onclick=function(e){e.stopPropagation();say(-1)};
if(T.quiz||T.count){$('bPrev').style.display='none';if(T.count)$('bNext').style.display='none'}
/* timer */
var tmr=$('timer'),tInt,tEnd=0;function fmt(s){return Math.floor(s/60)+':'+('0'+Math.floor(s%60)).slice(-2)}
function startT(min){clearInterval(tInt);tEnd=Date.now()+min*60000;tmr.style.display='block';tmr.classList.remove('done');tick2();tInt=setInterval(tick2,250)}
function tick2(){var l=(tEnd-Date.now())/1000;if(l<=0){clearInterval(tInt);tmr.textContent='Tijd is om!';tmr.classList.add('done');try{Kikker.kwaak(fr.querySelector('svg'),'Tijd!')}catch(e){}setTimeout(function(){tmr.style.display='none'},8000);return}tmr.textContent=fmt(l)}
var tp=$('tpop');$('bTim').onclick=function(e){e.stopPropagation();tp.classList.toggle('on')};
tp.onclick=function(e){e.stopPropagation();var b=e.target.closest('button');if(!b)return;if(b.dataset.m==='0'){clearInterval(tInt);tmr.style.display='none'}else startT(+b.dataset.m);tp.classList.remove('on')};
tmr.onclick=function(e){e.stopPropagation()};
/* tikken op het bord */
document.body.addEventListener('click',function(e){if(e.target.closest('#bar,#tpop,#quiz button'))return;if(T.quiz){window.__quizTap();return}try{Kikker.hop(fr.querySelector('svg'));Kikker.kwaak(fr.querySelector('svg'),'Kwaak!')}catch(x2){}});
addEventListener('keydown',function(e){if(e.key==='f'||e.key==='F')fs();else if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();if(T.quiz)window.__quizTap();else say(1)}else if(e.key==='ArrowLeft')say(-1);else if(e.key==='t'||e.key==='T')tp.classList.toggle('on')});
})();
