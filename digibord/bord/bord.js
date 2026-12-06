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
/* ===== nieuwe borden ===== */
var ST={},BP=[],DEMO=/demo/.test(location.search),DEMO0=Date.now(),LASTMS=1e12;
function sg(k,d){try{var v=localStorage.getItem('tk_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function ss(k,v){try{localStorage.setItem('tk_'+k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function beep(f){try{var ac=new (window.AudioContext||window.webkitAudioContext)(),o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f||660;g.gain.setValueAtTime(.0001,ac.currentTime);g.gain.exponentialRampToValueAtTime(.22,ac.currentTime+.05);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+1.1);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+1.2)}catch(e){}}
function burst(X,Y,n,type,cols){for(var i=0;i<n;i++){var a=R(0,TAU),v=type==='spark'?R(1.5,6.5):R(2,9);BP.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(type==='conf'?3:0),l:1,c:pick(cols||PCOL),t:type,r:R(2,4),p:R(0,TAU)})}}
function drawBP(dt){var s=dt/16;for(var i=BP.length-1;i>=0;i--){var p=BP[i];p.x+=p.vx*s;p.y+=p.vy*s;p.vy+=(p.t==='spark'?.07:.12)*s;p.vx*=.992;p.l-=(p.t==='spark'?.012:.007)*s;if(p.l<=0){BP.splice(i,1);continue}x.globalAlpha=Math.min(1,p.l*1.5);x.fillStyle=p.c;if(p.t==='spark'){x.beginPath();x.arc(p.x,p.y,p.r*p.l+.5,0,TAU);x.fill()}else{x.save();x.translate(p.x,p.y);p.p+=.1*s;x.rotate(p.p);x.fillRect(-4,-2.5,8,5);x.restore()}}x.globalAlpha=1}
function daysTo(t){var n=new Date(),a=new Date(n.getFullYear(),n.getMonth(),n.getDate()),b=new Date(t.getFullYear(),t.getMonth(),t.getDate());return Math.round((b-a)/864e5)}
function bunting(n,y0,sag,cols,t){x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=2;x.beginPath();for(var i=0;i<=40;i++){var u=i/40;x.lineTo(u*W,y0+Math.sin(u*Math.PI)*sag)}x.stroke();for(var j=0;j<n;j++){var u2=(j+.5)/n,X=u2*W,Y=y0+Math.sin(u2*Math.PI)*sag,sw=Math.sin(t*.002+j)*.08;x.save();x.translate(X,Y);x.rotate(sw);x.fillStyle=cols[j%cols.length];x.beginPath();x.moveTo(-16,0);x.lineTo(16,0);x.lineTo(0,34);x.closePath();x.fill();x.restore()}}
function pencil(X,Y,rot,s,c){x.save();x.translate(X,Y);x.rotate(rot);x.fillStyle=c;x.fillRect(-s*.1,-s*.5,s*.2,s*.8);x.fillStyle='#F4C58A';x.beginPath();x.moveTo(-s*.1,s*.3);x.lineTo(s*.1,s*.3);x.lineTo(0,s*.5);x.fill();x.fillStyle='#333';x.beginPath();x.moveTo(-s*.03,s*.44);x.lineTo(s*.03,s*.44);x.lineTo(0,s*.5);x.fill();x.fillStyle='#C9D2D9';x.fillRect(-s*.1,-s*.5,s*.2,s*.06);x.fillStyle='#FF8AB8';x.fillRect(-s*.1,-s*.56,s*.2,s*.06);x.restore()}
function skyline(col){x.fillStyle=col;var bw=W/16;for(var i=0;i<16;i++){var h=H*(.08+.07*Math.abs(Math.sin(i*2.3)));x.fillRect(i*bw,H-h,bw+1,h)}}
function stars(S,t,n){for(var i=0;i<S.st.length;i++){var s=S.st[i],a=.35+.65*(.5+.5*Math.sin(t*.002+s.p));x.fillStyle='rgba(255,255,255,'+a+')';x.beginPath();x.arc(s.x*W,s.y*H,s.r,0,TAU);x.fill()}}
function mkStars(S,n,lim){S.st=[];for(var i=0;i<n;i++)S.st.push({x:Math.random(),y:Math.random()*(lim||.7),r:R(.6,1.9),p:R(0,TAU)})}
/* verjaardag */
TH.verjaardag={naam:'Verjaardagsbord',bg:['#7B3FA0','#4B2370','#2A1245'],outfit:'feest',fx:.2,fy:.92,custom:true,noTimer:true,edit:true,
 init:function(S){S.bal=[];for(var i=0;i<16;i++)S.bal.push({x:Math.random(),y:Math.random()*1.2,r:R(26,48),c:pick(PCOL),v:R(.6,1.4),p:R(0,TAU)});S.nx=1200},
 draw:function(t,dt,S){var i,k=H/800+.45;for(var j=0;j<3;j++){x.strokeStyle=PCOL[j*2];x.lineWidth=5;x.beginPath();for(var q=0;q<=30;q++){var u=q/30;x.lineTo(u*W,12+j*14+Math.sin(u*12+t*.002+j)*10)}x.stroke()}
  for(i=0;i<S.bal.length;i++){var b=S.bal[i];if(!rm)b.y-=b.v*dt*.00004;if(b.y<-.2){b.y=1.2;b.x=Math.random()}var X=b.x*W+Math.sin(t*.001+b.p)*14,Y=b.y*H,r=b.r*k;x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=1.5;x.beginPath();x.moveTo(X,Y+r*1.2);x.quadraticCurveTo(X+8,Y+r*2.2,X,Y+r*3.2);x.stroke();var g=x.createRadialGradient(X-r*.3,Y-r*.35,2,X,Y,r*1.2);g.addColorStop(0,'#fff');g.addColorStop(.28,b.c);g.addColorStop(1,'rgba(0,0,0,.4)');x.fillStyle=g;x.beginPath();x.ellipse(X,Y,r,r*1.18,0,0,TAU);x.fill()}
  var cw=Math.min(W*.2,H*.42),cx=W*.8,cb=H*.9;x.fillStyle='#F2EDE6';x.beginPath();x.ellipse(cx,cb,cw*.62,cw*.1,0,0,TAU);x.fill();x.fillStyle='#F7B6D2';rr(x,cx-cw/2,cb-cw*.34,cw,cw*.34,10);x.fill();x.fillStyle='#fff';x.beginPath();for(i=0;i<=8;i++)x.lineTo(cx-cw/2+i*cw/8,cb-cw*.34+(i%2?cw*.06:0));x.lineTo(cx+cw/2,cb-cw*.36);x.lineTo(cx-cw/2,cb-cw*.36);x.fill();
  x.fillStyle='#FFE6A8';rr(x,cx-cw*.33,cb-cw*.62,cw*.66,cw*.28,10);x.fill();x.fillStyle='#fff';x.fillRect(cx-cw*.33,cb-cw*.62,cw*.66,cw*.04);
  var nc=Math.max(1,Math.min(ST.age||5,12));for(i=0;i<nc;i++){var px=cx-cw*.27+(cw*.54)*(nc===1?.5:i/(nc-1)),py=cb-cw*.62;x.fillStyle=PCOL[i%PCOL.length];x.fillRect(px-3,py-cw*.14,6,cw*.14);var fl=.8+.2*Math.sin(t*.012+i);glow(x,px,py-cw*.17,18*fl,'rgba(255,200,80,A)',.7);x.fillStyle='#FFB020';x.beginPath();x.ellipse(px,py-cw*.17,3.5,6*fl,0,0,TAU);x.fill()}
  S.nx-=dt;if(S.nx<0&&!rm){burst(W*R(.15,.85),H*R(.25,.55),70,'conf');S.nx=R(3500,5500)}},
 ui:function(S,A){function open(){var d=sg('bd',{n:'',a:''});A.card('<div class="ttl">Wie is er jarig?</div><label>Naam<input id="bdn" maxlength="24" value="'+esc(d.n)+'" placeholder="Naam van het kind"></label><label>Leeftijd (mag leeg)<input id="bda" type="number" min="1" max="99" value="'+esc(d.a)+'"></label><button class="go" id="bdg" type="button">Start het feest</button>','modal');setTimeout(function(){var e=document.getElementById('bdn');e&&e.focus()},50);document.getElementById('bdg').onclick=function(){var n=document.getElementById('bdn').value.trim()||'jarige',a=parseInt(document.getElementById('bda').value,10)||0;ss('bd',{n:n==='jarige'?'':n,a:a||''});ST.age=a;A.close();A.set('','Hoera '+n+'!',a?'Je wordt vandaag '+a+' jaar':'Van harte gefeliciteerd');burst(W*.5,H*.4,120,'conf');setTimeout(function(){burst(W*.3,H*.35,80,'conf');burst(W*.7,H*.35,80,'conf')},500);A.kwaak('Hoera!')}}
  A.onEdit=open;var d=sg('bd',null);if(d&&d.n){ST.age=+d.a||0;A.set('','Hoera '+d.n+'!',d.a?'Je wordt vandaag '+d.a+' jaar':'Van harte gefeliciteerd')}else open()}};
/* stoplicht */
TH.stoplicht={naam:'Stoplicht-timer',bg:['#1FA75B','#178A48','#0F6B37'],outfit:'nohat',fx:.88,fy:.94,custom:true,noTimer:true,
 init:function(S){},
 draw:function(t,dt,S){var f=ST.tot?ST.rem/ST.tot:1,col=ST.done?'#C93636':f>.3?'#1FA75B':f>.1?'#E8913A':'#C93636';var g=x.createRadialGradient(W*.5,H*.4,H*.1,W*.5,H*.5,H*1.1);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,.45)');x.fillStyle=col;x.fillRect(0,0,W,H);x.fillStyle=g;x.fillRect(0,0,W,H);
  var hw=Math.min(W*.12,H*.2),hh=hw*2.7,hx=W*.08,hy=H*.14;x.fillStyle='#14181C';rr(x,hx,hy,hw,hh,hw*.25);x.fill();x.fillStyle='#232A30';x.fillRect(hx+hw*.43,hy+hh,hw*.14,H*.5);
  var lamps=['#E5493F','#F5A83A','#3BD16F'],on=ST.done||f<=.1?0:f<=.3?1:2;for(var i=0;i<3;i++){var ly=hy+hw*.55+i*hw*.9,lit=i===on;if(lit)glow(x,hx+hw/2,ly,hw*1.1,'rgba(255,255,255,A)',.25);x.fillStyle=lit?lamps[i]:'rgba(255,255,255,.08)';x.beginPath();x.arc(hx+hw/2,ly,hw*.34,0,TAU);x.fill();if(lit){x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(hx+hw/2-hw*.1,ly-hw*.1,hw*.1,0,TAU);x.fill()}}
  if(ST.run&&ST.tot){x.fillStyle='rgba(255,255,255,.25)';rr(x,W*.2,H*.84,W*.6,12,6);x.fill();x.fillStyle='#fff';rr(x,W*.2,H*.84,Math.max(12,W*.6*f),12,6);x.fill()}},
 ui:function(S,A){var mode='Werktijd',MODES=['Werktijd','Stil werken','Samen werken','Opruimen','Pauze'],mins=[1,2,3,5,10,15,20,30],tmr;ST.tot=300;ST.rem=300;
  function fm(s){s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
  function show(){A.set(ST.done?'Tijd is om!':fm(ST.rem),ST.done?'':mode,'',ST.done?'big t':'big t')}
  function ui2(){A.card('<div class="row">'+MODES.map(function(m){return '<button type="button" class="chip'+(m===mode?' on':'')+'" data-mo="'+m+'">'+m+'</button>'}).join('')+'</div><div class="row">'+mins.map(function(m){return '<button type="button" class="chip'+(ST.tot===m*60?' on':'')+'" data-mi="'+m+'">'+m+' min</button>'}).join('')+'</div><div class="row"><button type="button" class="go" id="slg">'+(ST.run?'Pauze':'Start')+'</button><button type="button" class="chip" id="slr">Opnieuw</button></div>','');}
  function tick(){if(!ST.run)return;ST.rem=(ST.end-Date.now())/1000;if(ST.rem<=0){ST.rem=0;ST.run=false;ST.done=true;clearInterval(tmr);beep(660);setTimeout(function(){beep(520)},700);A.kwaak('Tijd!');ui2()}show()}
  function start(){if(ST.done){ST.rem=ST.tot;ST.done=false}ST.end=Date.now()+ST.rem*1000;ST.run=true;clearInterval(tmr);tmr=setInterval(tick,200);ui2();show()}
  document.getElementById('ctl').onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.mo){mode=b.dataset.mo;ui2();show()}else if(b.dataset.mi){ST.tot=+b.dataset.mi*60;ST.rem=ST.tot;ST.done=false;ST.run=false;clearInterval(tmr);ui2();show()}else if(b.id==='slg'){if(ST.run){ST.run=false;clearInterval(tmr);ui2();show()}else start()}else if(b.id==='slr'){ST.run=false;ST.done=false;ST.rem=ST.tot;clearInterval(tmr);ui2();show()}};
  ui2();show();A.keepCard=true;A.dock=true}};
/* beurtenrad */
TH.rad={fs:'clamp(24px,4vw,54px)',naam:'Beurtenrad',bg:['#1E4B8F','#14336A','#0A1E40'],outfit:'kroon',fx:.1,fy:.96,custom:true,noTimer:true,edit:true,
 init:function(S){S.sn=[];for(var i=0;i<40;i++)S.sn.push({x:Math.random(),y:Math.random(),r:R(1,2.4),p:R(0,TAU)})},
 draw:function(t,dt,S){var i;x.fillStyle='rgba(255,255,255,.5)';for(i=0;i<S.sn.length;i++){var s=S.sn[i];x.globalAlpha=.3+.5*Math.sin(t*.002+s.p)*.5+.2;x.beginPath();x.arc(s.x*W,s.y*H,s.r,0,TAU);x.fill()}x.globalAlpha=1;
  var cx=W*.5,cy=H*.63,r=Math.min(H*.3,W*.26),names=ST.pool&&ST.pool.length?ST.pool:['Voeg namen toe'],n=names.length,seg=TAU/n;
  if(ST.spin){var u=Math.min(1,(performance.now()-ST.t0)/ST.dur),e=1-Math.pow(1-u,4);ST.ang=ST.a0+(ST.a1-ST.a0)*e;if(u>=1){ST.spin=false;ST.fin()}}
  glow(x,cx,cy,r*1.5,'rgba(255,255,255,A)',.12);x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.arc(cx,cy+8,r+14,0,TAU);x.fill();x.fillStyle='#FFD34D';x.beginPath();x.arc(cx,cy,r+12,0,TAU);x.fill();
  x.save();x.translate(cx,cy);x.rotate(ST.ang||0);var cols=['#E53935','#2B7DE9','#2FC468','#FFC531','#7B5CE0','#FF8A3D','#FF8AB8'];for(i=0;i<n;i++){x.fillStyle=n>1&&i===n-1&&n%cols.length===1?'#00A5A5':cols[i%cols.length];x.beginPath();x.moveTo(0,0);x.arc(0,0,r,i*seg,(i+1)*seg);x.closePath();x.fill();x.save();x.rotate(i*seg+seg/2);x.fillStyle='#fff';x.font='800 '+Math.max(13,Math.min(r*.13,(r*TAU/n)*.42))+'px Nunito,sans-serif';x.textAlign='right';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=4;x.fillText(names[i].slice(0,16),r*.93,0);x.restore()}x.restore();
  x.fillStyle='#fff';x.beginPath();x.arc(cx,cy,r*.1,0,TAU);x.fill();x.fillStyle='#E53935';x.beginPath();x.arc(cx,cy,r*.05,0,TAU);x.fill();
  x.fillStyle='#fff';x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=3;x.beginPath();x.moveTo(cx-18,cy-r-20);x.lineTo(cx+18,cy-r-20);x.lineTo(cx,cy-r+14);x.closePath();x.fill();x.stroke()},
 tap:function(){ST.go&&ST.go()},
 ui:function(S,A){ST.names=sg('rad_n','Mila\nNoor\nSem\nLars\nEva\nFinn\nZoë\nDaan\nLisa\nJesse');ST.once=sg('rad_o',false);ST.ang=0;function parse(){return ST.names.split('\n').map(function(s){return s.trim()}).filter(Boolean).slice(0,40)}ST.pool=parse();ST.hist=[];
  function card(){A.card('<div class="ttl">Namen (één per regel)</div><textarea id="rn" rows="9">'+esc(ST.names)+'</textarea><label class="ck"><input type="checkbox" id="ro"'+(ST.once?' checked':'')+'> Elke naam maar één keer</label><div class="row"><button type="button" class="go" id="rg">Draai het rad</button><button type="button" class="chip" id="rc">Klaar</button></div>','side')}
  A.onEdit=card;
  ST.fin=function(){var seg=TAU/ST.pool.length,rel=(((-Math.PI/2-ST.a1)%TAU)+TAU)%TAU,i=Math.min(ST.pool.length-1,Math.floor(rel/seg)),w=ST.pool[i];A.set('','Het is '+w+'!','Gefeliciteerd, jij bent aan de beurt');A.top('3vh');burst(W*.5,H*.5,90,'conf');A.kwaak('Jij!');if(ST.once){ST.pool.splice(i,1);if(!ST.pool.length)ST.pool=parse()}};
  ST.go=function(){if(ST.spin||ST.pool.length<2)return;A.close();A.top('3vh');A.set('','Draaien...','');ST.a0=ST.ang||0;ST.a1=ST.a0+TAU*R(5,8)+R(0,TAU);ST.t0=performance.now();ST.dur=5200;ST.spin=true};
  document.getElementById('ctl').onclick=function(e){var b=e.target.closest('button');if(!b)return;var ta=document.getElementById('rn');if(ta){ST.names=ta.value;ST.once=document.getElementById('ro').checked;ss('rad_n',ST.names);ss('rad_o',ST.once);ST.pool=parse()}if(b.id==='rg')ST.go();else if(b.id==='rc')A.close()};
  A.set('','Wie is er aan de beurt?','Tik op het rad om te draaien');A.top('3vh');card()}};
/* ademhaling */
TH.adem={naam:'Ademhalingskikker',bg:['#1B5E73','#103F55','#082636'],outfit:'nohat',fx:.5,fy:.66,custom:true,noTimer:true,
 init:function(S){S.b=[];for(var i=0;i<30;i++)S.b.push({x:Math.random(),y:Math.random(),r:R(3,11),v:R(.3,.8),p:R(0,TAU)})},
 draw:function(t,dt,S){var i,P=ST.pace||[4,2,6],cyc=(P[0]+P[1]+P[2])*1000,pos=(performance.now()%cyc)/1000,ph,pr;if(pos<P[0]){ph=0;pr=pos/P[0]}else if(pos<P[0]+P[1]){ph=1;pr=1}else{ph=2;pr=1-(pos-P[0]-P[1])/P[2]}
  var e=.5-.5*Math.cos(Math.PI*pr);if(ph!==ST.ph){ST.ph=ph;if(ph===0)ST.round=(ST.round||0)+1;ST.upd&&ST.upd(ph)}
  for(i=0;i<S.b.length;i++){var b=S.b[i];if(!rm)b.y-=b.v*dt*.00003;if(b.y<-.05){b.y=1.05;b.x=Math.random()}x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.arc(b.x*W+Math.sin(t*.001+b.p)*10,b.y*H,b.r,0,TAU);x.fill()}
  var cx=W*.5,cy=H*.54,r0=Math.min(H,W)*.2,r=r0+Math.min(H,W)*.2*e;for(var k=3;k>=0;k--){x.fillStyle='rgba(126,230,255,'+(.05+.04*(3-k))+')';x.beginPath();x.arc(cx,cy,r*(1+k*.16),0,TAU);x.fill()}glow(x,cx,cy,r*1.8,'rgba(150,235,255,A)',.25+.2*e)},
 ui:function(S,A){var PA={'Rustig':[4,2,6],'Kort':[3,1,4],'Diep':[5,3,7]};ST.pace=PA.Rustig;var cur='Rustig';
  ST.upd=function(ph){var r=ST.round||1;A.set('',['Adem in','Even vasthouden','Adem uit'][ph],r>=6&&ph===0?'Goed gedaan, ga gerust door':'Ronde '+r)};
  function card(){A.card('<div class="row">'+Object.keys(PA).map(function(k){return '<button type="button" class="chip'+(k===cur?' on':'')+'" data-p="'+k+'">'+k+'</button>'}).join('')+'</div>','')}
  document.getElementById('ctl').onclick=function(e){var b=e.target.closest('button');if(!b||!b.dataset.p)return;cur=b.dataset.p;ST.pace=PA[cur];ST.round=0;ST.ph=-1;card()};card();A.dock=true}};
/* toetsbord */
TH.toets={naam:'Stil, we toetsen',bg:['#1D5C7A','#12405A','#0B2A3D'],outfit:'nohat',fy:.92,fx:.12,every:20000,presets:[20,30,45,60,90],noTimer:false,
 msgs:[['Stil, we toetsen','Neem de tijd die je nodig hebt'],['Lees elke vraag goed','Dan pas het antwoord'],['Weet je het niet?','Sla het over en kom terug'],['Nog tijd over?','Kijk je werk nog eens na'],['Je kunt dit','Adem rustig']],
 init:function(S){S.o=[];for(var i=0;i<14;i++)S.o.push({x:Math.random(),y:Math.random(),r:R(30,90),v:R(.2,.5),p:R(0,TAU)});mkStars(S,60,.6)},
 draw:function(t,dt,S){var i;stars(S,t);for(i=0;i<S.o.length;i++){var o=S.o[i];if(!rm)o.y-=o.v*dt*.000012;if(o.y<-.15)o.y=1.15;glow(x,o.x*W+Math.sin(t*.0004+o.p)*30,o.y*H,o.r,'rgba(150,220,255,A)',.14)}
  x.fillStyle='#0A2A3C';x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.86);x.bezierCurveTo(W*.25,H*.8,W*.6,H*.9,W,H*.84);x.lineTo(W,H);x.fill()}};
/* oud en nieuw */
TH.nieuwjaar={naam:'Oud en nieuw',bg:['#0D1B4D','#08123A','#040A24'],outfit:'feest',fx:.1,fy:.97,count:function(){var n=new Date(),tgt=new Date(n.getFullYear()+1,0,1);if(DEMO)tgt=new Date(DEMO0+25000);var ms=tgt-n;if(!DEMO&&n.getMonth()===0&&n.getDate()<=3){LASTMS=-1;return {big:'',lab:'Gelukkig nieuwjaar!',sm:'Op een gezond en fijn jaar'}}LASTMS=ms;if(ms<=0)return {big:'',lab:'Gelukkig nieuwjaar!',sm:'Op een gezond en fijn jaar'};if(ms<864e5){var s=Math.floor(ms/1000),h=Math.floor(s/3600),mi=Math.floor(s%3600/60),se=s%60,f=function(v){return ('0'+v).slice(-2)};return {big:f(h)+':'+f(mi)+':'+f(se),cls:'big t',lab:'tot het nieuwe jaar',sm:'Bijna middernacht'}}var d=daysTo(tgt);return {big:d,lab:d===1?'dag tot het nieuwe jaar':'dagen tot het nieuwe jaar',sm:'Oud en nieuw komt eraan'}},
 init:function(S){mkStars(S,150,.6);S.rk=[];S.nx=800},
 draw:function(t,dt,S){var i;stars(S,t);S.nx-=dt;if(S.nx<0&&!rm){S.rk.push({x:W*R(.1,.9),y:H,ty:H*R(.12,.45),c:pick(PCOL)});S.nx=LASTMS<0?140:LASTMS<15000?260:R(900,1900)}
  for(i=S.rk.length-1;i>=0;i--){var r=S.rk[i];r.y-=dt*.55;x.fillStyle='#FFE9A8';x.beginPath();x.arc(r.x,r.y,3,0,TAU);x.fill();glow(x,r.x,r.y,24,'rgba(255,220,140,A)',.4);if(r.y<=r.ty){burst(r.x,r.y,70,'spark',[r.c,'#fff',r.c,'#FFE9A8']);S.rk.splice(i,1)}}
  skyline('#050B22');for(i=0;i<16;i++){if(Math.sin(i*7.1)>.1){x.fillStyle='rgba(255,210,110,.7)';x.fillRect(i*W/16+8,H-H*.05,6,8)}}}};
/* carnaval */
TH.carnaval={naam:'Carnaval',bg:['#8A2A8A','#561256','#2D0A34'],outfit:'narrenkap',fx:.5,fy:.94,
 msgs:[['Alaaf!','Veel plezier!'],['Wie heeft het leukste kostuum?','Kijk maar rond'],['Confetti!','Strooi maar'],['Hoeveel kleuren zie jij?','Tel maar mee']],
 init:function(S){S.cf=[];for(var i=0;i<130;i++)S.cf.push({x:Math.random(),y:Math.random(),c:pick(PCOL),v:R(.4,1.2),p:R(0,TAU)});S.sr=[];for(i=0;i<9;i++)S.sr.push({x:R(.03,.97),y:R(-.6,.2),v:R(.3,.7),c:pick(PCOL),ph:R(0,TAU),L:R(.3,.6)})},
 draw:function(t,dt,S){var i;for(i=0;i<S.sr.length;i++){var s=S.sr[i];if(!rm)s.y+=s.v*dt*.00005;if(s.y-s.L>1){s.y=-.1;s.x=R(.03,.97)}x.strokeStyle=s.c;x.lineWidth=7;x.lineCap='round';x.beginPath();for(var q=0;q<=40;q++){var yy=(s.y-s.L*(1-q/40))*H;x.lineTo(s.x*W+Math.sin(q*.5+t*.002+s.ph)*22,yy)}x.stroke()}
  for(i=0;i<S.cf.length;i++){var f=S.cf[i];if(!rm){f.y+=f.v*dt*.00006;f.p+=dt*.004}if(f.y>1.03)f.y=-.03;x.save();x.translate(f.x*W+Math.sin(f.p*.5)*10,f.y*H);x.rotate(f.p);x.fillStyle=f.c;x.fillRect(-5,-2.5,10,5);x.restore()}
  bunting(14,8,26,PCOL,t);x.fillStyle='#2D0A34';x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.9);x.bezierCurveTo(W*.3,H*.86,W*.7,H*.95,W,H*.88);x.lineTo(W,H);x.fill()}};
/* sint-maarten */
TH.sintmaarten={naam:'Sint-Maarten',bg:['#2C1E5E','#1B1240','#0B0723'],outfit:'muts',fx:.5,fy:.94,
 msgs:[['Lampionnen lopen!','Doe je jas maar aan'],['Wie heeft de mooiste lantaarn?','Kijk maar rond'],['Een warm lichtje','In het donker'],['Fijne Sint-Maarten','Samen lopen']],
 init:function(S){mkStars(S,110,.6);S.ln=[];for(var i=0;i<8;i++)S.ln.push({x:(i+.6)/8.2,y:R(.42,.72),r:R(26,40),c:pick(['#FFC531','#FF8A3D','#FF5A7A','#7EC8FF','#8EE6A8','#FF9CE0']),p:R(0,TAU)});S.ff=[];for(i=0;i<40;i++)S.ff.push({x:Math.random(),y:R(.5,.95),p:R(0,TAU)})},
 draw:function(t,dt,S){var i;stars(S,t);glow(x,W*.86,H*.2,H*.3,'rgba(255,240,190,A)',.3);x.fillStyle='#FFF1C4';x.beginPath();x.arc(W*.86,H*.2,H*.07,0,TAU);x.fill();
  skyline('#0A0620');for(i=0;i<16;i++){if(Math.sin(i*5.7)>0){x.fillStyle='rgba(255,200,100,.75)';x.fillRect(i*W/16+10,H-H*.06,7,9)}}
  for(i=0;i<S.ln.length;i++){var l=S.ln[i],X=l.x*W+Math.sin(t*.0012+l.p)*10,Y=l.y*H+Math.sin(t*.0016+l.p)*14,r=l.r*(H/800+.45);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2;x.beginPath();x.moveTo(X,Y-r*1.6);x.lineTo(X,Y-r*1.1);x.stroke();glow(x,X,Y,r*3,'rgba(255,200,100,A)',.35+.1*Math.sin(t*.01+l.p));x.fillStyle=l.c;rr(x,X-r*.7,Y-r*1.1,r*1.4,r*1.9,r*.45);x.fill();x.fillStyle='rgba(255,245,200,.85)';rr(x,X-r*.45,Y-r*.8,r*.9,r*1.3,r*.3);x.fill();x.fillStyle='#3A2A18';x.fillRect(X-r*.55,Y-r*1.2,r*1.1,r*.2);x.fillRect(X-r*.55,Y+r*.7,r*1.1,r*.2)}
  for(i=0;i<S.ff.length;i++){var f=S.ff[i],a=.3+.7*(.5+.5*Math.sin(t*.003+f.p));x.fillStyle='rgba(255,240,140,'+a+')';x.beginPath();x.arc(f.x*W+Math.sin(t*.0007+f.p)*20,f.y*H+Math.cos(t*.0009+f.p)*14,2.4,0,TAU);x.fill()}}};
/* pasen */
TH.pasen={naam:'Pasen',bg:['#3FA9E6','#7FD0F0','#BDEBF5'],outfit:'konijn',fx:.5,fy:.94,
 msgs:[['Zoek de eieren!','Wie vindt de meeste?'],['Hoeveel eieren zie jij?','Tel maar mee'],['Vrolijk Pasen!','Veel chocolade'],['Welk ei is het mooist?','Kies er maar een']],
 init:function(S){S.cl=[];for(var i=0;i<5;i++)S.cl.push({x:Math.random(),y:i%2?R(.03,.08):R(.62,.7),w:R(.1,.2),v:R(.3,.7)});S.eg=[];for(i=0;i<9;i++)S.eg.push({x:(i+.5)/9,y:R(.82,.95),c:pick(['#FF8AB8','#FFC531','#7B5CE0','#2FC468','#FF8A3D','#2B7DE9']),c2:pick(['#fff','#FFF3C4']),p:R(0,TAU),r:R(22,34)});S.fl=[];for(i=0;i<16;i++)S.fl.push({x:Math.random(),y:R(.78,.97),c:pick(['#FF5A8A','#FFC531','#fff','#FF8A3D']),p:R(0,TAU)});S.bf=[];for(i=0;i<4;i++)S.bf.push({x:Math.random(),y:R(.3,.6),p:R(0,TAU),c:pick(['#FF8AB8','#FFC531'])})},
 draw:function(t,dt,S){var i;glow(x,W*.85,H*.18,H*.35,'rgba(255,240,170,A)',.6);x.fillStyle='#FFE27A';x.beginPath();x.arc(W*.85,H*.18,H*.07,0,TAU);x.fill();
  for(i=0;i<S.cl.length;i++){var c=S.cl[i];if(!rm)c.x+=c.v*dt*.000006;if(c.x>1.2)c.x=-.2;x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.ellipse(c.x*W,c.y*H,c.w*W,c.w*W*.2,0,0,TAU);x.ellipse(c.x*W+c.w*W*.3,c.y*H-12,c.w*W*.5,c.w*W*.16,0,0,TAU);x.fill()}
  x.fillStyle='#5BC25A';x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.78);x.bezierCurveTo(W*.25,H*.7,W*.5,H*.8,W*.75,H*.74);x.bezierCurveTo(W*.88,H*.72,W*.95,H*.76,W,H*.75);x.lineTo(W,H);x.fill();x.fillStyle='#46AE4A';x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.88);x.bezierCurveTo(W*.3,H*.82,W*.6,H*.92,W,H*.85);x.lineTo(W,H);x.fill();
  for(i=0;i<S.fl.length;i++){var f=S.fl[i],sw=Math.sin(t*.002+f.p)*5,fx=f.x*W,fy=f.y*H;x.strokeStyle='#2E8B3A';x.lineWidth=3;x.beginPath();x.moveTo(fx,fy+26);x.lineTo(fx+sw,fy);x.stroke();x.fillStyle=f.c;x.beginPath();x.arc(fx+sw,fy-3,9,0,TAU);x.fill();x.fillStyle='#FFE27A';x.beginPath();x.arc(fx+sw,fy-3,3.5,0,TAU);x.fill()}
  for(i=0;i<S.eg.length;i++){var e=S.eg[i],X=e.x*W,Y=e.y*H,r=e.r*(H/800+.45),wb=Math.sin(t*.002+e.p)*.06;x.save();x.translate(X,Y);x.rotate(wb);x.fillStyle=e.c;x.beginPath();x.ellipse(0,-r*.2,r*.78,r,0,0,TAU);x.fill();x.fillStyle=e.c2;x.beginPath();x.moveTo(-r*.75,-r*.35);for(var q=0;q<=6;q++)x.lineTo(-r*.75+q*r*.25,-r*.35+(q%2?r*.18:-r*.05));x.lineTo(r*.75,-r*.2);x.lineTo(r*.75,-r*.05);x.lineTo(-r*.75,-r*.05);x.fill();x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.ellipse(-r*.3,-r*.7,r*.12,r*.25,.5,0,TAU);x.fill();x.restore()}
  for(i=0;i<S.bf.length;i++){var b=S.bf[i],bx=((b.x+t*.00003)%1.1)*W,by=b.y*H+Math.sin(t*.003+b.p)*30,fl2=Math.sin(t*.02+b.p);x.fillStyle=b.c;x.beginPath();x.ellipse(bx-6,by,7*Math.abs(fl2)+1,9,-.4,0,TAU);x.ellipse(bx+6,by,7*Math.abs(fl2)+1,9,.4,0,TAU);x.fill()}}};
/* koningsdag */
TH.koningsdag={naam:'Koningsdag',bg:['#FF9A2E','#E8660A','#A83F00'],outfit:'oranjepruik',fx:.3,fy:.94,
 msgs:[['Oranje boven!','Fijne Koningsdag'],['Welke kleuren heeft de vlag?','Rood, wit en blauw'],['Vrijmarkt!','Wat ga jij verkopen?'],['Hiep hiep hoera!','Voor de koning']],
 init:function(S){S.cf=[];for(var i=0;i<110;i++)S.cf.push({x:Math.random(),y:Math.random(),c:pick(['#fff','#FFC27A','#FF7A00','#2B3FA0','#E53935','#fff']),v:R(.4,1.1),p:R(0,TAU)})},
 draw:function(t,dt,S){var i;for(i=0;i<S.cf.length;i++){var f=S.cf[i];if(!rm){f.y+=f.v*dt*.00006;f.p+=dt*.004}if(f.y>1.03)f.y=-.03;x.save();x.translate(f.x*W+Math.sin(f.p*.5)*10,f.y*H);x.rotate(f.p);x.fillStyle=f.c;x.fillRect(-5,-2.5,10,5);x.restore()}
  bunting(14,8,24,['#fff','#2B3FA0','#E53935','#FF7A00'],t);
  var px=W*.78,pt=H*.18,pb=H*.9,fw=Math.min(W*.2,H*.5),fh=fw*.66;x.fillStyle='#5C3A24';x.fillRect(px-4,pt-10,8,pb-pt+10);x.fillStyle='#FFD34D';x.beginPath();x.arc(px,pt-14,9,0,TAU);x.fill();
  var bands=['#E53935','#fff','#2B3FA0'];for(var b=0;b<3;b++){x.fillStyle=bands[b];x.beginPath();var y0=pt+b*fh/3;x.moveTo(px,y0);for(var q=0;q<=24;q++){var u=q/24;x.lineTo(px+u*fw,y0+Math.sin(u*6-t*.005)*8*u)}for(q=24;q>=0;q--){u=q/24;x.lineTo(px+u*fw,y0+fh/3+Math.sin(u*6-t*.005)*8*u+1)}x.fill()}
  var cx=W*.12,cy=H*.3,cs=Math.min(H*.2,W*.1),gl=.8+.2*Math.sin(t*.004);glow(x,cx,cy,cs*2,'rgba(255,220,100,A)',.5*gl);x.fillStyle='#FFD34D';x.beginPath();x.moveTo(cx-cs,cy+cs*.5);x.lineTo(cx-cs*1.05,cy-cs*.5);x.lineTo(cx-cs*.5,cy-cs*.05);x.lineTo(cx,cy-cs*.7);x.lineTo(cx+cs*.5,cy-cs*.05);x.lineTo(cx+cs*1.05,cy-cs*.5);x.lineTo(cx+cs,cy+cs*.5);x.closePath();x.fill();x.fillStyle='#E53935';x.beginPath();x.arc(cx,cy+cs*.2,cs*.12,0,TAU);x.fill();x.fillStyle='#2B3FA0';x.beginPath();x.arc(cx-cs*.5,cy+cs*.25,cs*.09,0,TAU);x.arc(cx+cs*.5,cy+cs*.25,cs*.09,0,TAU);x.fill();
  x.fillStyle='#A83F00';x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.92);x.bezierCurveTo(W*.3,H*.88,W*.7,H*.96,W,H*.9);x.lineTo(W,H);x.fill()}};
/* halloween */
TH.halloween={naam:'Halloween',bg:['#2B1055','#1A0B38','#0D051F'],outfit:'pompoen',fx:.5,fy:.94,
 msgs:[['Boe!','Maar niet bang zijn'],['Hoeveel vleermuizen zie je?','Tel maar mee'],['Trick or treat?','Een snoepje graag'],['Gezellig griezelen','Met een lichtje aan']],
 init:function(S){mkStars(S,90,.6);S.bt=[];for(var i=0;i<7;i++)S.bt.push({x:Math.random(),y:R(.1,.55),v:R(.4,1),p:R(0,TAU),s:R(.6,1.2)});S.gh=[];for(i=0;i<3;i++)S.gh.push({x:[.1,.3,.9][i],y:R(.45,.62),p:R(0,TAU),s:R(.8,1.2)})},
 draw:function(t,dt,S){var i;stars(S,t);glow(x,W*.2,H*.22,H*.4,'rgba(255,200,120,A)',.3);x.fillStyle='#FFE9B0';x.beginPath();x.arc(W*.2,H*.22,H*.11,0,TAU);x.fill();x.fillStyle='rgba(220,180,110,.4)';x.beginPath();x.arc(W*.18,H*.2,H*.016,0,TAU);x.arc(W*.225,H*.25,H*.024,0,TAU);x.arc(W*.2,H*.16,H*.01,0,TAU);x.fill();
  x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=1.5;for(i=1;i<6;i++){x.beginPath();x.moveTo(0,0);x.lineTo(W*.12*i/5*1.2,H*.0+H*.12*i/5*0+0);x.stroke()}for(i=0;i<5;i++){x.beginPath();x.moveTo(W,0);x.lineTo(W-W*.18*(i/4),H*.2);x.stroke()}for(i=1;i<5;i++){x.beginPath();x.arc(W,0,H*.05*i,Math.PI/2,Math.PI);x.stroke()}
  for(i=0;i<S.bt.length;i++){var b=S.bt[i];if(!rm)b.x+=b.v*dt*.00006;if(b.x>1.1)b.x=-.1;var bx=b.x*W,by=b.y*H+Math.sin(t*.003+b.p)*30,fl=Math.sin(t*.025+b.p),s=b.s*(H/800+.45)*18;x.fillStyle='#0B0414';x.beginPath();x.ellipse(bx,by,s*.4,s*.55,0,0,TAU);x.fill();for(var sd=-1;sd<=1;sd+=2){x.beginPath();x.moveTo(bx,by);x.quadraticCurveTo(bx+sd*s*1.2,by-s*(.9+fl*.5),bx+sd*s*2.2,by-s*(.1+fl*.6));x.quadraticCurveTo(bx+sd*s*1.6,by+s*.2,bx+sd*s*1.1,by+s*.1);x.quadraticCurveTo(bx+sd*s*.6,by+s*.5,bx,by+s*.3);x.fill()}x.fillStyle='#FF5A5A';x.fillRect(bx-s*.2,by-s*.15,s*.1,s*.1);x.fillRect(bx+s*.1,by-s*.15,s*.1,s*.1)}
  for(i=0;i<S.gh.length;i++){var g=S.gh[i],gx=g.x*W+Math.sin(t*.001+g.p)*30,gy=g.y*H+Math.sin(t*.0017+g.p)*22,gs=g.s*(H/800+.45)*46;x.fillStyle='rgba(255,255,255,.78)';x.beginPath();x.arc(gx,gy,gs,Math.PI,0);x.lineTo(gx+gs,gy+gs*1.3);for(var q=0;q<5;q++)x.quadraticCurveTo(gx+gs-(q*2+1)*gs/5,gy+gs*1.6+(q%2?6:-6),gx+gs-(q+1)*gs*2/5,gy+gs*1.3);x.closePath();x.fill();x.fillStyle='#1A0B38';x.beginPath();x.ellipse(gx-gs*.35,gy-gs*.1,gs*.12,gs*.2,0,0,TAU);x.ellipse(gx+gs*.35,gy-gs*.1,gs*.12,gs*.2,0,0,TAU);x.fill();x.beginPath();x.ellipse(gx,gy+gs*.4,gs*.14,gs*.2,0,0,TAU);x.fill()}
  x.fillStyle='#0B0414';x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.9);x.bezierCurveTo(W*.3,H*.86,W*.7,H*.94,W,H*.88);x.lineTo(W,H);x.fill();
  [.14,.84,.7].forEach(function(px,k){var py=H*(.93-.01*k),pr=Math.min(H*.08,W*.05)*(1+.2*(k%2)),fl=.85+.15*Math.sin(t*.008+k*2);glow(x,px*W,py-pr*.2,pr*2.4,'rgba(255,150,40,A)',.35*fl);x.fillStyle='#FF7A00';x.beginPath();x.ellipse(px*W,py-pr*.5,pr*1.1,pr*.9,0,0,TAU);x.fill();x.strokeStyle='rgba(160,60,0,.5)';x.lineWidth=3;x.beginPath();x.ellipse(px*W,py-pr*.5,pr*.5,pr*.9,0,0,TAU);x.stroke();x.fillStyle='#2D6B2D';x.fillRect(px*W-4,py-pr*1.5,8,pr*.4);x.fillStyle='#FFE27A';x.beginPath();x.moveTo(px*W-pr*.6,py-pr*.8);x.lineTo(px*W-pr*.2,py-pr*.8);x.lineTo(px*W-pr*.4,py-pr*1.1);x.fill();x.beginPath();x.moveTo(px*W+pr*.2,py-pr*.8);x.lineTo(px*W+pr*.6,py-pr*.8);x.lineTo(px*W+pr*.4,py-pr*1.1);x.fill();x.beginPath();x.moveTo(px*W-pr*.6,py-pr*.35);for(var q=0;q<=6;q++)x.lineTo(px*W-pr*.6+q*pr*.2,py-pr*.35+(q%2?pr*.18:0));x.lineTo(px*W+pr*.6,py-pr*.3);x.fill()})}};
/* zomervakantie */
var ZV={Noord:['2026-07-04','2027-07-10'],Midden:['2026-07-18','2027-07-17'],Zuid:['2026-07-11','2027-07-24']};
TH.zomer={naam:'Zomervakantie-aftellen',bg:['#4FC3F0','#2FA7E0','#1B7DB8'],outfit:'zonnehoed',fx:.11,fy:.94,count:function(){var reg=sg('zv_r','Zuid'),n=new Date(),tg=null,L=ZV[reg]||ZV.Zuid;for(var i=0;i<L.length;i++){var d=new Date(L[i]+'T00:00:00');if(daysTo(d)>=0){tg=d;break}}if(!tg)return {big:'',lab:'Fijne vakantie!',sm:'Geniet van de zomer'};var dd=daysTo(tg);return dd===0?{big:'',lab:'Het is vakantie!',sm:'Fijne zomer'}:{big:dd,lab:dd===1?'dag tot de zomervakantie':'dagen tot de zomervakantie',sm:'Regio '+reg}},
 edit:true,
 init:function(S){S.cl=[];for(var i=0;i<5;i++)S.cl.push({x:Math.random(),y:R(.08,.3),w:R(.1,.2),v:R(.3,.7)})},
 draw:function(t,dt,S){var i;x.save();x.translate(W*.84,H*.2);x.rotate(t*.0002);x.strokeStyle='rgba(255,230,120,.5)';x.lineWidth=8;x.lineCap='round';for(i=0;i<12;i++){var a=i*TAU/12;x.beginPath();x.moveTo(Math.cos(a)*H*.12,Math.sin(a)*H*.12);x.lineTo(Math.cos(a)*H*.17,Math.sin(a)*H*.17);x.stroke()}x.restore();glow(x,W*.84,H*.2,H*.3,'rgba(255,240,170,A)',.5);x.fillStyle='#FFD93D';x.beginPath();x.arc(W*.84,H*.2,H*.09,0,TAU);x.fill();
  for(i=0;i<S.cl.length;i++){var c=S.cl[i];if(!rm)c.x+=c.v*dt*.000006;if(c.x>1.2)c.x=-.2;x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.ellipse(c.x*W,c.y*H,c.w*W,c.w*W*.2,0,0,TAU);x.ellipse(c.x*W+c.w*W*.3,c.y*H-12,c.w*W*.5,c.w*W*.16,0,0,TAU);x.fill()}
  var hz=H*.72;function sea(off,col,amp,sp,ph){x.fillStyle=col;x.beginPath();x.moveTo(0,H);for(var k=0;k<=60;k++){var u=k/60;x.lineTo(u*W,hz+off+Math.sin(u*10+t*sp+ph)*amp)}x.lineTo(W,H);x.fill()}sea(0,'#1F9BD6',6,.0015,0);sea(H*.04,'#1788C0',8,.0018,2);
  x.fillStyle='#F6D58E';x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.88);x.bezierCurveTo(W*.3,H*.84,W*.6,H*.92,W,H*.86);x.lineTo(W,H);x.fill();
  var tx=W*.9,tb=H*.9;x.strokeStyle='#8B5A2B';x.lineWidth=12;x.lineCap='round';x.beginPath();x.moveTo(tx,tb);x.quadraticCurveTo(tx-30,tb-H*.2,tx-10,tb-H*.38);x.stroke();for(i=0;i<6;i++){var a2=-Math.PI*.9+i*Math.PI*.36+Math.sin(t*.0015+i)*.06;x.strokeStyle='#2E9B4A';x.lineWidth=9;x.beginPath();x.moveTo(tx-10,tb-H*.38);x.quadraticCurveTo(tx-10+Math.cos(a2)*H*.12,tb-H*.38+Math.sin(a2)*H*.12-30,tx-10+Math.cos(a2)*H*.22,tb-H*.38+Math.sin(a2)*H*.22+20);x.stroke()}
  var bb=Math.abs(Math.sin(t*.003))*H*.1,bx=W*.5,by=H*.92-bb,br=Math.min(H*.05,40);x.save();x.translate(bx,by);x.rotate(t*.002);x.fillStyle='#fff';x.beginPath();x.arc(0,0,br,0,TAU);x.fill();['#E53935','#FFC531','#2B7DE9'].forEach(function(c,k){x.fillStyle=c;x.beginPath();x.moveTo(0,0);x.arc(0,0,br,k*TAU/3,k*TAU/3+TAU/6);x.closePath();x.fill()});x.restore()},
 ui:function(S,A){function card(){var r=sg('zv_r','Zuid');A.card('<div class="ttl">Welke regio?</div><div class="row">'+Object.keys(ZV).map(function(k){return '<button type="button" class="chip'+(k===r?' on':'')+'" data-r="'+k+'">'+k+'</button>'}).join('')+'</div>','')}A.onEdit=card;document.getElementById('ctl').onclick=function(e){var b=e.target.closest('button');if(!b||!b.dataset.r)return;ss('zv_r',b.dataset.r);A.close();A.refresh()}}};
/* toetsaftellen */
TH.toetsaftellen={naam:'Aftellen tot de doorstroomtoets',bg:['#14677A','#0E4A5C','#082F3B'],outfit:'nohat',fx:.11,fy:.94,count:function(){var n=new Date(),a=new Date('2027-01-25T00:00:00'),b=new Date('2027-02-12T23:59:59');if(n>=a&&n<=b)return {big:'',lab:'De toets is bezig',sm:'Veel succes, je kunt dit'};var d=daysTo(a);if(d<0)return {big:'',lab:'Goed gedaan!',sm:'Jij hebt het gedaan'};return {big:d,lab:d===1?'dag tot de doorstroomtoets':'dagen tot de doorstroomtoets',sm:'Oefen elke dag een beetje, dan komt het goed'}},
 init:function(S){S.pn=[];for(var i=0;i<12;i++)S.pn.push({x:Math.random(),y:Math.random(),s:R(50,90),r:R(0,TAU),v:R(.3,.7),c:pick(['#FFC531','#FF8AB8','#7EC8FF','#8EE6A8','#FF8A3D']),p:R(0,TAU)});mkStars(S,70,.6)},
 draw:function(t,dt,S){var i;stars(S,t);for(i=0;i<S.pn.length;i++){var p=S.pn[i];if(!rm){p.y-=p.v*dt*.00002;p.r+=dt*.0003}if(p.y<-.1)p.y=1.1;pencil(p.x*W+Math.sin(t*.0006+p.p)*20,p.y*H,p.r,p.s*(H/800+.4),p.c)}
  x.fillStyle='#07222C';x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.88);x.bezierCurveTo(W*.3,H*.82,W*.7,H*.93,W,H*.86);x.lineTo(W,H);x.fill();var fx2=W*.86,fy2=H*.86;x.strokeStyle='#C9D2D9';x.lineWidth=5;x.beginPath();x.moveTo(fx2,fy2);x.lineTo(fx2,fy2-H*.16);x.stroke();x.fillStyle='#FFC531';x.beginPath();x.moveTo(fx2,fy2-H*.16);for(var q=0;q<=10;q++){var u=q/10;x.lineTo(fx2+u*H*.1,fy2-H*.16+Math.sin(u*5-t*.005)*4)}for(q=10;q>=0;q--){u=q/10;x.lineTo(fx2+u*H*.1,fy2-H*.11+Math.sin(u*5-t*.005)*4)}x.fill()}};
/* tafelrace */
TH.tafelrace={naam:'Tafelrace',bg:['#0E6B5C','#0A4A40','#052B26'],outfit:'pet',fx:.12,fy:.94,custom:true,noTimer:true,
 init:function(S){S.ln=0},
 draw:function(t,dt,S){var sp=ST.state==='run'?.5:.08;S.ln=(S.ln+dt*sp)%120;x.fillStyle='rgba(255,255,255,.1)';for(var j=0;j<4;j++){var y=H*(.2+.2*j);for(var X=-120+S.ln;X<W;X+=120)x.fillRect(X,y,60,6)}
  var fx2=W*.9,fy2=H*.2,sq=Math.min(H*.03,22);for(var a=0;a<10;a++)for(var b=0;b<3;b++){x.fillStyle=(a+b)%2?'#fff':'#111';x.fillRect(fx2+b*sq,fy2+a*sq,sq,sq)}x.fillStyle='#C9D2D9';x.fillRect(fx2-5,fy2,5,H*.3)},
 ui:function(S,A){var tf=sg('tr_t',[2,3,4,5,6,7,8,9,10]),dur=sg('tr_d',60),tmr;ST.state='setup';
  function setup(){ST.state='setup';clearInterval(tmr);A.set('','Tafelrace','Hoeveel sommen lukt de klas in '+dur+' seconden?');var rec=sg('tr_rec',0);A.card('<div class="ttl">Welke tafels?</div><div class="row">'+[2,3,4,5,6,7,8,9,10,11,12].map(function(n){return '<button type="button" class="chip'+(tf.indexOf(n)>-1?' on':'')+'" data-t="'+n+'">'+n+'</button>'}).join('')+'</div><div class="row">'+[30,60,90].map(function(d){return '<button type="button" class="chip'+(d===dur?' on':'')+'" data-d="'+d+'">'+d+' seconden</button>'}).join('')+'</div><div class="row"><button type="button" class="go" id="trs">Start de race</button></div>'+(rec?'<div class="rec">Record: '+rec+' goed</div>':''),'')}
  function nq(){var a=tf[Math.floor(Math.random()*tf.length)],b=Math.floor(R(2,11));ST.q=[a,b];ST.ans=false;A.set(a+' × '+b,'','','big t')}
  function hud(){var l=Math.max(0,Math.ceil((ST.end-Date.now())/1000));A.card('<div class="hud">Goed: <b>'+ST.sc+'</b> · nog <b>'+l+'</b> s</div><div class="row"><button type="button" class="go" id="trg">Goed</button><button type="button" class="chip" id="tra">Antwoord</button><button type="button" class="chip" id="trn">Volgende</button></div>','');if(l<=0)end()}
  function end(){clearInterval(tmr);ST.state='end';var rec=sg('tr_rec',0),nw=ST.sc>rec;if(nw)ss('tr_rec',ST.sc);beep(660);A.set(ST.sc,'goed in '+dur+' seconden',nw&&ST.sc>0?'Nieuw record!':'Record: '+Math.max(rec,ST.sc));if(nw)burst(W*.5,H*.4,120,'conf');A.kwaak(nw?'Record!':'Goed zo!');A.card('<div class="row"><button type="button" class="go" id="trs">Nog een keer</button><button type="button" class="chip" id="trb">Andere tafels</button></div>','')}
  function good(){if(ST.state!=='run')return;ST.sc++;A.hop();nq();hud()}
  function start(){ST.sc=0;ST.state='run';ST.end=Date.now()+dur*1000;nq();hud();clearInterval(tmr);tmr=setInterval(hud,500)}
  ST.go=good;document.getElementById('ctl').onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.t){var n=+b.dataset.t,i=tf.indexOf(n);if(i>-1){if(tf.length>1)tf.splice(i,1)}else tf.push(n);ss('tr_t',tf);setup()}else if(b.dataset.d){dur=+b.dataset.d;ss('tr_d',dur);setup()}else if(b.id==='trs')start();else if(b.id==='trb')setup();else if(b.id==='trg')good();else if(b.id==='trn'){nq();hud()}else if(b.id==='tra'){ST.ans=true;A.set(ST.q[0]+' × '+ST.q[1],'= '+ST.q[0]*ST.q[1],'','big t')}};
  setup()}};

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
function loop(now){var dt=Math.min(60,now-last);last=now;x.clearRect(0,0,W,H);if(T.quiz)x.globalAlpha=.4;T.draw(now,rm?0:dt,S);x.globalAlpha=1;drawBP(rm?0:dt);requestAnimationFrame(loop)}requestAnimationFrame(loop);
/* berichten */
var m=$('msg'),k=0;if(T.fs)m.style.fontSize=T.fs;
function say(step){if(T.quiz||T.count||T.custom||!T.msgs)return;k=(k+(step||1)+T.msgs.length)%T.msgs.length;m.style.opacity=0;setTimeout(function(){var a=T.msgs[k];m.innerHTML=a[0]+'<small>'+a[1]+'</small>';m.style.opacity=1;try{Kikker.kwaak(fr.querySelector('svg'),'Kwaak!')}catch(e){}},400)}
var msgTimer;
if(T.msgs){var a0=T.msgs[0];m.innerHTML=a0[0]+'<small>'+a0[1]+'</small>';msgTimer=setInterval(function(){say(1)},T.every||9000)}
setInterval(function(){try{Kikker.hop(fr.querySelector('svg'))}catch(e){}},4200);
/* aftellen */
function kerstCount(){var now=new Date(),y=now.getFullYear(),tgt=new Date(y,11,25),days=daysTo(tgt);if(days<0){tgt=new Date(y+1,11,25);days=daysTo(tgt)}return days===0?{big:'',lab:'Het is Kerst!',sm:'Fijne feestdagen'}:{big:days,lab:days===1?'dag tot Kerst':'dagen tot Kerst',sm:'Elke dag een stukje dichterbij'}}
function A_set(big,lab,sm,cls){m.innerHTML=(big!==''?'<span class="'+(cls||'big')+'">'+big+'</span>':'')+lab+(sm?'<small>'+sm+'</small>':'');m.style.opacity=1}
function updCount(){var r=(typeof T.count==='function'?T.count:kerstCount)();A_set(r.big,r.lab,r.sm,r.cls)}
if(T.count){m.classList.add('count');updCount();setInterval(updCount,1000)}
/* api voor eigen borden */
var ctl=$('ctl');
var A={set:A_set,card:function(h,cls){ctl.className='on '+(cls||'');ctl.innerHTML='<div class="card">'+h+'</div>'},close:function(){ctl.className='';ctl.innerHTML=''},kwaak:function(t){try{Kikker.kwaak(fr.querySelector('svg'),t||'Kwaak!')}catch(e){}},hop:function(){try{Kikker.hop(fr.querySelector('svg'))}catch(e){}},top:function(v){m.style.top=v},refresh:function(){updCount()}};
if(T.custom)m.classList.add('cust');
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
if(T.quiz||T.count||T.custom){$('bPrev').style.display='none';if(T.count||T.custom)$('bNext').style.display='none'}
if(T.noTimer)$('bTim').style.display='none';
if(T.edit){$('bEdit').style.display='';$('bEdit').onclick=function(e){e.stopPropagation();A.onEdit&&A.onEdit()}}
if(T.presets){$('tpop').innerHTML=T.presets.map(function(v){return '<button data-m="'+v+'">'+v+' min</button>'}).join('')+'<button data-m="0">Stop</button>'}
if(T.ui)T.ui(S,A);
/* timer */
var tmr=$('timer'),tInt,tEnd=0;function fmt(s){return Math.floor(s/60)+':'+('0'+Math.floor(s%60)).slice(-2)}
function startT(min){clearInterval(tInt);tEnd=Date.now()+min*60000;tmr.style.display='block';tmr.classList.remove('done');tick2();tInt=setInterval(tick2,250)}
function tick2(){var l=(tEnd-Date.now())/1000;if(l<=0){clearInterval(tInt);tmr.textContent='Tijd is om!';tmr.classList.add('done');try{Kikker.kwaak(fr.querySelector('svg'),'Tijd!')}catch(e){}setTimeout(function(){tmr.style.display='none'},8000);return}tmr.textContent=fmt(l)}
var tp=$('tpop');$('bTim').onclick=function(e){e.stopPropagation();tp.classList.toggle('on')};
tp.onclick=function(e){e.stopPropagation();var b=e.target.closest('button');if(!b)return;if(b.dataset.m==='0'){clearInterval(tInt);tmr.style.display='none'}else startT(+b.dataset.m);tp.classList.remove('on')};
tmr.onclick=function(e){e.stopPropagation()};
/* tikken op het bord */
document.body.addEventListener('click',function(e){if(e.target.closest('#bar,#tpop,#quiz button,#ctl'))return;if(T.tap){T.tap();return}if(T.quiz){window.__quizTap();return}try{Kikker.hop(fr.querySelector('svg'));Kikker.kwaak(fr.querySelector('svg'),'Kwaak!')}catch(x2){}});
addEventListener('keydown',function(e){if(e.key==='f'||e.key==='F')fs();else if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();if(T.quiz)window.__quizTap();else say(1)}else if(e.key==='ArrowLeft')say(-1);else if(e.key==='t'||e.key==='T')tp.classList.toggle('on')});
})();
