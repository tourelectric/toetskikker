import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const gsap=window.gsap,rm=matchMedia('(prefers-reduced-motion: reduce)').matches,TAU=Math.PI*2;
const IDS={atelier:['Het Kerstatelier',buildAtelier],kikkerhuis:['Het Kikkerhuis',buildKikker],sinterklaas:['Het Sinterklaashuis',buildSint],nieuwjaar:['Oud en nieuw',buildNieuw]};const hid=(location.hash||'#atelier').slice(1);const which=IDS[hid]?hid:'atelier';
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
let seed=7;const sr=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
document.title=IDS[which][0]+' | Digibord Toetskikker';
/* ---------- renderer ---------- */
const cv=document.getElementById('gl'),renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(2,devicePixelRatio||1));renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(30,1,.1,200);
scene.fog=new THREE.FogExp2(0x1a2150,.012);
/* ---------- textures ---------- */
function ctex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
function woodT(base,dark,rep,vert){return ctex(512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);const n=8;for(let i=0;i<n;i++){const p=i*(vert?w:h)/n;g.fillStyle='rgba(0,0,0,.2)';vert?g.fillRect(p,0,3,h):g.fillRect(0,p,w,3);for(let k=0;k<26;k++){g.strokeStyle='rgba('+(dark)+','+(.05+sr()*.12)+')';g.lineWidth=1+sr()*1.6;g.beginPath();if(vert){const x0=p+sr()*(w/n);g.moveTo(x0,0);g.bezierCurveTo(x0+sr()*8-4,h*.3,x0+sr()*8-4,h*.6,x0+sr()*6-3,h)}else{const y0=p+sr()*(h/n);g.moveTo(0,y0);g.bezierCurveTo(w*.3,y0+sr()*8-4,w*.6,y0+sr()*8-4,w,y0+sr()*6-3)}g.stroke()}for(let k=0;k<2;k++){const kx=sr()*w,ky=p+sr()*(h/n);g.fillStyle='rgba('+dark+',.35)';g.beginPath();g.ellipse(kx,ky,6,3,0,0,TAU);g.fill()}}},rep)}
function brickT(rep){return ctex(512,512,(g,w,h)=>{g.fillStyle='#CBB9A6';g.fillRect(0,0,w,h);const rows=10,cols=5;for(let r=0;r<rows;r++)for(let c=0;c<cols+1;c++){const x=c*w/cols+(r%2?-w/cols/2:0),y=r*h/rows;g.fillStyle='hsl('+(10+sr()*10)+','+(40+sr()*15)+'%,'+(32+sr()*10)+'%)';g.fillRect(x+3,y+3,w/cols-6,h/rows-6)}},rep)}
function tileT(rep){return ctex(512,512,(g,w,h)=>{g.fillStyle='#7A1F26';g.fillRect(0,0,w,h);const rows=8,cols=8;for(let r=0;r<rows;r++)for(let c=0;c<cols+1;c++){const x=c*w/cols+(r%2?-w/cols/2:0),y=r*h/rows,l=40+sr()*8;g.fillStyle='hsl(355,55%,'+(l)+'%)';g.beginPath();g.moveTo(x+2,y);g.lineTo(x+w/cols-2,y);g.lineTo(x+w/cols-2,y+h/rows*.6);g.quadraticCurveTo(x+w/cols/2,y+h/rows*1.15,x+2,y+h/rows*.6);g.closePath();g.fill();g.strokeStyle='rgba(40,0,0,.45)';g.lineWidth=2;g.stroke()}},rep)}
function snowT(rep){return ctex(256,256,(g,w,h)=>{g.fillStyle='#EEF4FF';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle='rgba('+(200+sr()*40|0)+','+(215+sr()*30|0)+',255,'+sr()*.35+')';g.beginPath();g.arc(sr()*w,sr()*h,sr()*5+1,0,TAU);g.fill()}},rep)}
function nightT(sd){return ctex(256,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#15245A');gr.addColorStop(1,'#4A6AAE');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<30;i++){g.fillStyle='rgba(255,255,255,'+(.4+sr()*.6)+')';g.beginPath();g.arc(sr()*w,sr()*h,sr()*2.4+.6,0,TAU);g.fill()}g.fillStyle='#fff';g.beginPath();g.arc(w*.75,h*.25,16,0,TAU);g.fill();g.fillStyle='#1B2C66';g.beginPath();g.arc(w*.75+9,h*.25-4,15,0,TAU);g.fill()})}
function flameT(){return ctex(128,256,(g,w,h)=>{const gr=g.createRadialGradient(w/2,h*.75,4,w/2,h*.6,h*.5);gr.addColorStop(0,'rgba(255,240,170,1)');gr.addColorStop(.35,'rgba(255,160,40,.95)');gr.addColorStop(.75,'rgba(220,60,20,.5)');gr.addColorStop(1,'rgba(220,60,20,0)');g.fillStyle=gr;g.beginPath();g.moveTo(w*.5,h*.02);g.bezierCurveTo(w*.95,h*.45,w*.95,h*.95,w*.5,h*.98);g.bezierCurveTo(w*.05,h*.95,w*.05,h*.45,w*.5,h*.02);g.fill()})}
function glowT(){return ctex(128,128,(g,w,h)=>{const gr=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.3,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)})}
const T={flame:flameT(),glow:glowT(),snow:snowT([4,2]),night:[nightT(1),nightT(2),nightT(3)]};
const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.75,metalness:0},o));
const EM=(c,i=2)=>new THREE.MeshStandardMaterial({color:0x222222,emissive:c,emissiveIntensity:i,roughness:.5});
const mats={skin:M(0xF1C8A3,{roughness:.6}),dark:M(0x2A1A10),white:M(0xF7FBFF,{roughness:.9}),red:M(0xC6342E),green:M(0x1E7A4A),gold:M(0xD9A441,{metalness:.6,roughness:.35})};
/* ---------- bouwhulp ---------- */
const add=(p,o,x=0,y=0,z=0)=>{o.position.set(x,y,z);p.add(o);return o};
const bx=(p,w,h,d,m,x,y,z,r=0.02)=>{const o=new THREE.Mesh(r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2,h/2,d/2)):new THREE.BoxGeometry(w,h,d),m);o.castShadow=true;o.receiveShadow=true;return add(p,o,x,y,z)};
const cy=(p,rt,rb,h,m,x,y,z,seg=16)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),m);o.castShadow=true;return add(p,o,x,y,z)};
const sp=(p,r,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,20,16),m);o.scale.set(sx,sy,sz);o.castShadow=true;return add(p,o,x,y,z)};
const cone=(p,r,h,m,x,y,z,seg=16)=>{const o=new THREE.Mesh(new THREE.ConeGeometry(r,h,seg),m);o.castShadow=true;return add(p,o,x,y,z)};
const cap=(p,r,l,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.CapsuleGeometry(r,l,6,12),m);o.castShadow=true;return add(p,o,x,y,z)};
const lights=[],twink=[],flames=[],smokes=[],ticks=[];
function roomLight(p,x,y,z,c=0xffb261,i=26,d=9){const l=new THREE.PointLight(c,i,d,2);l.position.set(x,y,z);p.add(l);lights.push({l,base:i,ph:Math.random()*6});return l}
function glowSprite(p,x,y,z,c,s,o=.6){const m=new THREE.SpriteMaterial({map:T.glow,color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false});const sp2=new THREE.Sprite(m);sp2.scale.set(s,s,1);return add(p,sp2,x,y,z)}
function bulb(p,x,y,z,c,r=.05,i=3){const o=new THREE.Mesh(new THREE.SphereGeometry(r,12,10),EM(c,i));add(p,o,x,y,z);const g=glowSprite(p,x,y,z,c,r*9,.5);twink.push({m:o.material,g,base:i,ph:Math.random()*6,spd:rnd(1.5,3.2)});return o}
function fairy(p,a,b,sag,n,cols){const pts=[];for(let i=0;i<=12;i++){const u=i/12;pts.push(new THREE.Vector3(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u-Math.sin(u*Math.PI)*sag,a.z+(b.z-a.z)*u))}const cur=new THREE.CatmullRomCurve3(pts);add(p,new THREE.Mesh(new THREE.TubeGeometry(cur,24,.012,5),mats.dark));for(let i=0;i<n;i++){const q=cur.getPoint((i+.5)/n);bulb(p,q.x,q.y-.05,q.z,cols[i%cols.length],.045,3)}}
function steam(p,x,y,z,n=3,s=.5){for(let i=0;i<n;i++){const m=new THREE.SpriteMaterial({map:T.glow,color:0xffffff,transparent:true,opacity:.0,depthWrite:false});const sp2=new THREE.Sprite(m);sp2.scale.set(.2,.2,1);add(p,sp2,x,y,z);smokes.push({s:sp2,x0:x,y0:y,h:s,ph:i/n,sp:rnd(.12,.2)})}}
/* ---------- kamer ---------- */
function room(g,x,y,w,h,D,o){const r=new THREE.Group();r.position.set(x,y,0);g.add(r);
 const wt=woodT(o.wall,'40,20,5',[Math.max(1,w/1.6),1],true);const back=new THREE.Mesh(new THREE.PlaneGeometry(w,h),M(0xffffff,{map:wt,roughness:.9}));back.position.set(w/2,h/2,-D/2);back.receiveShadow=true;r.add(back);
 const wain=new THREE.Mesh(new THREE.PlaneGeometry(w,h*.3),M(0xffffff,{map:woodT(o.dado,'30,10,0',[Math.max(1,w/1.2),1],true),roughness:.85}));wain.position.set(w/2,h*.15+.12,-D/2+.01);r.add(wain);bx(r,w,.05,.04,M(o.trim),w/2,h*.3+.12,-D/2+.03,.01);bx(r,w,.14,.05,M(o.trim),w/2,.19,-D/2+.03,.01);
 const fl=bx(r,w,.22,D,M(0xffffff,{map:woodT(o.floor,'30,12,0',[w/1.6,D/1.4],false),roughness:.7}),w/2,.0,0,.0);fl.position.y=0;
 bx(r,w,.2,D,M(o.trim),w/2,h,0,.01);bx(r,.18,h,D,M(o.trim),0,h/2,0,.01);bx(r,.18,h,D,M(o.trim),w,h/2,0,.01);
 for(let i=1;i<3;i++)bx(r,w,.14,.14,M(o.trim),w/2,h-.2,-D/2+i*D/3,.02);
 const l=roomLight(r,w/2,h-.5,D*.15,o.light||0xffb261,o.i||28,w*1.5);l.castShadow=!!o.shadow;if(o.shadow){l.shadow.mapSize.set(512,512);l.shadow.bias=-.002;l.shadow.radius=4}
 r.userData={w,h,D};return r}
function lamp(p,x,y,s=1){add(p,new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,.4*s),mats.dark),x,y+.2*s,0);const sh=new THREE.Mesh(new THREE.ConeGeometry(.22*s,.2*s,20,1,true),M(0xE9B04A,{side:THREE.DoubleSide,emissive:0x8a5a10,emissiveIntensity:.6}));add(p,sh,x,y-.05*s,0);bulb(p,x,y-.08*s,0,0xFFE2A0,.07*s,4)}
function windowN(p,x,y,w,h,D,curt,sd=0){const g=new THREE.Group();add(p,g,x,y,-D/2+.04);const pane=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:T.night[sd%3]}));pane.position.z=.0;g.add(pane);const f=M(0xF3ECE0,{roughness:.6});bx(g,w+.16,.1,.1,f,0,h/2,.03,.02);bx(g,w+.16,.1,.1,f,0,-h/2,.03,.02);bx(g,.1,h,.1,f,-w/2,0,.03,.02);bx(g,.1,h,.1,f,w/2,0,.03,.02);bx(g,.05,h,.06,f,0,0,.03,.01);bx(g,w,.05,.06,f,0,0,.03,.01);bx(g,w+.35,.1,.28,f,0,-h/2-.1,.14,.03);bx(g,w+.2,.07,.22,M(0xFFFFFF,{emissive:0x8899bb,emissiveIntensity:.25}),0,-h/2-.04,.14,.03);
 if(curt){const cm=M(curt,{roughness:.95});for(const s of [-1,1]){const c=bx(g,w*.28,h*1.12,.12,cm,s*(w*.5-w*.1),.0,.14,.04);for(let k=0;k<3;k++)bx(g,.015,h*1.1,.13,M(0x000000,{transparent:true,opacity:.18}),s*(w*.5-w*.2)+k*s*.12*(s>0?-1:1)*-1,0,.2,0)}bx(g,w+.5,.05,.05,mats.gold,0,h*.6,.2,.01)}
 const sn=sp(g,.04,mats.white,0,0,0);sn.visible=false;const flakes=[];for(let i=0;i<12;i++){const fm=new THREE.Mesh(new THREE.CircleGeometry(.025,6),new THREE.MeshBasicMaterial({color:0xffffff}));fm.position.set(rnd(-w/2,w/2),rnd(-h/2,h/2),.01);g.add(fm);flakes.push({m:fm,v:rnd(.1,.3),x0:fm.position.x,ph:Math.random()*6,h})}ticks.push((t,dt)=>{for(const f of flakes){f.m.position.y-=f.v*dt;if(f.m.position.y<-f.h/2)f.m.position.y=f.h/2;f.m.position.x=f.x0+Math.sin(t*.8+f.ph)*.05}});return g}
function gift(p,x,y,z,s,c,rb=0xFFE9A8,ry=0){const g=new THREE.Group();bx(g,s,s*.8,s,M(c,{roughness:.55}),0,s*.4,0,.015);bx(g,s*.18,s*.82,s*1.02,M(rb,{roughness:.4,metalness:.2}),0,s*.4,0,.005);bx(g,s*1.02,s*.82,s*.18,M(rb,{roughness:.4,metalness:.2}),0,s*.4,0,.005);const b1=sp(g,s*.14,M(rb),-s*.12,s*.88,0,1.2,.6,.6),b2=sp(g,s*.14,M(rb),s*.12,s*.88,0,1.2,.6,.6);b1.rotation.z=.5;b2.rotation.z=-.5;g.rotation.y=ry;return add(p,g,x,y,z)}
function shelf(p,x,y,w,h,D,rows,kind,sd=0){const g=new THREE.Group();add(p,g,x,y,-D/2+.35);const wd=M(0x6A3A1E,{roughness:.8});bx(g,w,h,.08,M(0x2A140A),w/2,h/2,-.18,.01);bx(g,.08,h,.7,wd,0,h/2,0,.01);bx(g,.08,h,.7,wd,w,h/2,0,.01);for(let r=0;r<=rows;r++)bx(g,w,.07,.7,wd,w/2,r*h/rows,0,.01);const rh=h/rows;for(let r=0;r<rows;r++){if(kind==='books'){let xx=.12;let i=0;while(xx<w-.2){const bw=.07+sr()*.07,bh=rh*(.6+sr()*.3);bx(g,bw,bh,.4,M(pick([0xB8322E,0x2B6CB0,0x2F8F5B,0xE0A82E,0x7B4FB8,0xC96A2B,0x2A7F86]),{roughness:.7}),xx+bw/2,r*rh+.04+bh/2,.0,.008);xx+=bw+.01;i++}}else{const n=Math.floor(w/.45);for(let i=0;i<n;i++){const s=.28+sr()*.1;gift(g,.3+i*(w-.4)/n+.1,r*rh+.035,0,s,pick([0xC6342E,0x2F8F5B,0xE0A82E,0x2B6CB0,0x7B4FB8]),pick([0xFFE9A8,0xffffff]),sr()*.5-.25)}}}return g}
function fireplace(p,x,y,D,s=1){const g=new THREE.Group();add(p,g,x,y,-D/2+.55);const br=M(0xffffff,{map:brickT([1.5,1.2]),roughness:.9});bx(g,.5*s,2.1*s,.9,br,-.9*s,1.05*s,0,.02);bx(g,.5*s,2.1*s,.9,br,.9*s,1.05*s,0,.02);bx(g,2.3*s,.6*s,.9,br,0,1.85*s,0,.02);bx(g,2.3*s,.3*s,.9,br,0,.15*s,0,.02);bx(g,1.3*s,1.4*s,.12,M(0x120806),0,1.0*s,-.4,.01);bx(g,2.8*s,.16*s,1.15,M(0x8A5A32,{roughness:.6}),0,2.25*s,.06,.03);
 cy(g,.13*s,.13*s,1.0*s,M(0x4A2A14),-.2*s,.34*s,.0).rotation.z=Math.PI/2;cy(g,.12*s,.12*s,.9*s,M(0x3A2010),.2*s,.34*s,.1).rotation.z=Math.PI/2;
 for(let i=0;i<4;i++){const fm=new THREE.SpriteMaterial({map:T.flame,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.95});const f=new THREE.Sprite(fm);f.scale.set(.7*s,1.1*s,1);add(g,f,(i-1.5)*.28*s,.8*s,.1+i*.02);flames.push({s:f,ph:i*1.3,w:.7*s,h:1.1*s})}
 const l=roomLight(g,0,.9*s,.7,0xff8a30,30,7);flames.push({l,base:30});
 const cols=[0xE53935,0x2FC468,0xFFC531];for(let i=0;i<3;i++){const st=new THREE.Group();add(g,st,(-.9+i*.9)*s,2.15*s,.45);bx(st,.22,.1,.12,mats.white,0,0,0,.03);const bd=bx(st,.18,.5,.1,M(cols[i]),0,-.3,0,.04);bx(st,.22,.18,.1,M(cols[i]),.05,-.5,0,.05);gsap.to(st.rotation,{z:.06,duration:2+i*.4,yoyo:true,repeat:-1,ease:'sine.inOut'})}
 const pts=[];for(let i=0;i<=10;i++){const u=i/10;pts.push(new THREE.Vector3(-1.5*s+3*s*u,2.45*s-Math.sin(u*Math.PI)*.18*s,.55))}const cur=new THREE.CatmullRomCurve3(pts);add(g,new THREE.Mesh(new THREE.TubeGeometry(cur,30,.07,6),M(0x1F8A4C,{roughness:.9})));for(let i=0;i<9;i++){const q=cur.getPoint((i+.5)/9);bulb(g,q.x,q.y-.1,q.z+.05,[0xFFE29A,0xFF6B6B,0x7EC8FF][i%3],.05,3)}return g}
function armchair(p,x,y,z,c,rot=0){const g=new THREE.Group();const m=M(c,{roughness:.95}),m2=M(new THREE.Color(c).multiplyScalar(.8).getHex(),{roughness:.95});bx(g,1.3,.5,1.1,m,0,.4,0,.12);bx(g,1.3,1.1,.3,m,0,1.0,-.45,.14);bx(g,.28,.8,1.1,m2,-.62,.7,0,.1);bx(g,.28,.8,1.1,m2,.62,.7,0,.1);bx(g,.9,.2,.8,M(new THREE.Color(c).multiplyScalar(1.15).getHex(),{roughness:.95}),0,.7,.1,.08);for(const s of [-1,1])for(const t of [-1,1])bx(g,.08,.2,.08,mats.dark,s*.55,.1,t*.42);g.rotation.y=rot;return add(p,g,x,y,z)}
function cat(p,x,y,z){const g=new THREE.Group();const m=M(0xE8903A,{roughness:.95});const b=sp(g,.34,m,0,.2,0,1.3,.7,.9);sp(g,.18,m,.38,.28,0,1,1,1);cone(g,.07,.14,m,.33,.46,.07).rotation.z=.1;cone(g,.07,.14,m,.33,.46,-.07);const tail=new THREE.Group();add(g,tail,-.4,.15,0);cy(tail,.04,.03,.55,m,-.2,.1,0).rotation.z=Math.PI/2.6;gsap.to(tail.rotation,{y:.5,duration:1.4,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(b.scale,{y:.76,duration:1.8,yoyo:true,repeat:-1,ease:'sine.inOut'});return add(p,g,x,y,z)}
function clock(p,x,y,D){const g=new THREE.Group();add(p,g,x,y,-D/2+.45);bx(g,.75,2.6,.5,M(0x5A3018,{roughness:.6}),0,1.3,0,.06);bx(g,.9,.18,.6,M(0x6A3A1E),0,2.7,0,.04);const face=new THREE.Mesh(new THREE.CircleGeometry(.28,32),new THREE.MeshStandardMaterial({map:ctex(128,128,(c,w,h)=>{c.fillStyle='#F7EBD2';c.fillRect(0,0,w,h);c.strokeStyle='#3A2010';c.lineWidth=3;for(let i=0;i<12;i++){const a=i*TAU/12;c.beginPath();c.moveTo(w/2+Math.sin(a)*w*.38,h/2-Math.cos(a)*h*.38);c.lineTo(w/2+Math.sin(a)*w*.46,h/2-Math.cos(a)*h*.46);c.stroke()}}),roughness:.5}));add(g,face,0,2.05,.26);const hh=new THREE.Group();add(g,hh,0,2.05,.28);const hm=bx(hh,.025,.18,.01,mats.dark,0,.09,0,0),hr=bx(hh,.03,.12,.01,mats.dark,0,.06,0,0);ticks.push((t)=>{hm.parent.rotation.z=0;hm.rotation.z=0});const mh=new THREE.Group();add(g,mh,0,2.05,.29);const mn=bx(mh,.02,.22,.01,mats.dark,0,.11,0,0);ticks.push((t)=>{const d=new Date();mh.rotation.z=-d.getMinutes()/60*TAU;hh.rotation.z=-((d.getHours()%12)+d.getMinutes()/60)/12*TAU});const pend=new THREE.Group();add(g,pend,0,1.5,.26);bx(pend,.02,.7,.02,mats.gold,0,-.35,0,0);cy(pend,.1,.1,.04,mats.gold,0,-.72,0).rotation.x=Math.PI/2;gsap.fromTo(pend.rotation,{z:-.3},{z:.3,duration:1,yoyo:true,repeat:-1,ease:'sine.inOut'});return g}
function table(p,x,y,z,w,d,h=.9,c=0x6A3A1E){const g=new THREE.Group();bx(g,w,.1,d,M(c,{map:woodT('#9A5F2E','40,20,5',[2,1],false),roughness:.6}),0,h,0,.03);for(const s of [-1,1])for(const t of [-1,1])bx(g,.12,h,.12,M(0x4A2412),s*(w/2-.15),h/2,t*(d/2-.15),.03);return add(p,g,x,y,z)}
function mug(p,x,y,z,s=1){const g=new THREE.Group();cy(g,.1*s,.08*s,.16*s,M(0xF4EEE4,{roughness:.4}),0,.08*s,0);cy(g,.085*s,.085*s,.01,M(0x6A3A1E),0,.155*s,0);const t=new THREE.Mesh(new THREE.TorusGeometry(.05*s,.014*s,8,14,Math.PI),M(0xF4EEE4));t.position.set(.1*s,.08*s,0);t.rotation.z=-Math.PI/2;g.add(t);add(p,g,x,y,z);steam(p,x,y+.2*s,z,3,.6);return g}
function elf(p,x,y,z,o){const g=new THREE.Group();const b=M(o.body,{roughness:.8}),h=M(o.hat,{roughness:.8});const s=o.s||1;
 const legs=[cap(g,.07,.2,M(0x3A2A1E),-.09,.22,0),cap(g,.07,.2,M(0x3A2A1E),.09,.22,0)];
 const torso=cap(g,.2,.3,b,0,.6,0);bx(g,.42,.07,.3,M(0x3A2A1E),0,.55,0,.02);bx(g,.08,.08,.32,mats.gold,0,.55,0,.01);
 const head=new THREE.Group();add(g,head,0,1.0,0);sp(head,.2,M(o.skin||0xF1C8A3,{roughness:.6}),0,0,0);cone(head,.05,.2,M(o.skin||0xF1C8A3),-.22,.02,0).rotation.z=Math.PI/2+.4;cone(head,.05,.2,M(o.skin||0xF1C8A3),.22,.02,0).rotation.z=-Math.PI/2-.4;
 const eyes=[sp(head,.028,mats.dark,-.075,.03,.18),sp(head,.028,mats.dark,.075,.03,.18)];sp(head,.045,M(0xFF9A8A),0,-.02,.2,1,.7,.5);sp(head,.04,M(0xFF8A8A,{transparent:true,opacity:.5}),-.13,-.03,.16,1,.6,.4);sp(head,.04,M(0xFF8A8A,{transparent:true,opacity:.5}),.13,-.03,.16,1,.6,.4);
 const sm=new THREE.Mesh(new THREE.TorusGeometry(.06,.01,6,12,Math.PI),M(0x8A3A2A));sm.position.set(0,-.05,.19);sm.rotation.z=Math.PI;head.add(sm);
 const hat=new THREE.Group();add(head,hat,0,.14,0);const hc=cone(hat,.21,.5,h,0,.2,0);hc.rotation.z=.15;bx(hat,.44,.08,.44,mats.white,0,.0,0,.03);const pom=sp(hat,.06,mats.white,.07,.48,0);gsap.to(hat.rotation,{z:-.12,duration:1.6+Math.random(),yoyo:true,repeat:-1,ease:'sine.inOut'});
 const arms=[];for(const s2 of [-1,1]){const a=new THREE.Group();add(g,a,s2*.23,.8,0);cap(a,.05,.22,b,0,-.14,0);sp(a,.055,M(o.skin||0xF1C8A3),0,-.3,0);arms.push(a)}
 if(o.mode==='hammer'){const hm=new THREE.Group();add(arms[1],hm,0,-.3,.05);cy(hm,.015,.015,.28,M(0x5A3A20),0,.1,0);bx(hm,.14,.07,.07,M(0x8A8F98,{metalness:.7,roughness:.4}),0,.24,0,.01);arms[1].rotation.x=-.4;gsap.to(arms[1].rotation,{x:-1.5,duration:.35,yoyo:true,repeat:-1,ease:'power1.in',repeatDelay:.25})}
 else if(o.mode==='wave'){arms[1].rotation.z=-2.6;gsap.to(arms[1].rotation,{z:-3.0,duration:.5,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(arms[0].rotation,{z:.1,duration:2,yoyo:true,repeat:-1,ease:'sine.inOut'})}
 else if(o.mode==='read'){arms[0].rotation.x=-1.2;arms[1].rotation.x=-1.2;bx(g,.34,.04,.26,M(0xE53935),0,.72,.28,.01).rotation.x=-.4}
 else{gsap.to(arms[0].rotation,{z:.08,duration:2+Math.random(),yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(arms[1].rotation,{z:-.08,duration:2.4,yoyo:true,repeat:-1,ease:'sine.inOut'})}
 gsap.to(torso.position,{y:.62,duration:1.2+Math.random()*.5,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(head.rotation,{z:.07,duration:2+Math.random(),yoyo:true,repeat:-1,ease:'sine.inOut'});
 const blink=()=>{if(rm)return;gsap.to(eyes.map(e=>e.scale),{y:.1,duration:.07,yoyo:true,repeat:1});gsap.delayedCall(rnd(2,6),blink)};gsap.delayedCall(rnd(1,4),blink);
 g.scale.setScalar(s);g.rotation.y=o.ry||0;return add(p,g,x,y,z)}
function frog(p,x,y,z,o){const g=new THREE.Group();const c=M(o.col||0x2FC468,{roughness:.55}),d=M(0x1E9C55,{roughness:.6});const s=o.s||1;
 const body=sp(g,.34,c,0,.42,0,1,1.05,.95);sp(g,.24,M(0xCFF2D6,{roughness:.7}),0,.36,.17,1,1.05,.6);
 const head=new THREE.Group();add(head.parent||g,head,0,.0,0);g.add(head);
 const eyes=[];for(const s2 of [-1,1]){sp(g,.13,c,s2*.17,.84,.06);sp(g,.1,mats.white,s2*.17,.86,.12);eyes.push(sp(g,.055,mats.dark,s2*.17,.86,.2))}
 const mouth=new THREE.Mesh(new THREE.TorusGeometry(.12,.012,6,14,Math.PI),mats.dark);mouth.position.set(0,.6,.3);mouth.rotation.z=Math.PI;g.add(mouth);
 sp(g,.045,M(0xFF8AA8,{transparent:true,opacity:.55}),-.24,.58,.26,1,.6,.4);sp(g,.045,M(0xFF8AA8,{transparent:true,opacity:.55}),.24,.58,.26,1,.6,.4);
 sp(g,.14,d,-.2,.05,.2,1.3,.4,1.4);sp(g,.14,d,.2,.05,.2,1.3,.4,1.4);
 const arms=[];for(const s2 of [-1,1]){const a=new THREE.Group();add(g,a,s2*.3,.5,.05);cap(a,.05,.2,c,s2*.04,-.14,.02);arms.push(a)}
 if(o.mode==='wave'){arms[1].rotation.z=-2.5;gsap.to(arms[1].rotation,{z:-2.9,duration:.5,yoyo:true,repeat:-1,ease:'sine.inOut'})}else if(o.mode==='sleep'){}else{gsap.to(arms[0].rotation,{z:.08,duration:2,yoyo:true,repeat:-1,ease:'sine.inOut'})}
 if(o.scarf){const sc=new THREE.Mesh(new THREE.TorusGeometry(.26,.06,8,20),M(o.scarf,{roughness:.9}));sc.position.set(0,.62,.02);sc.rotation.x=Math.PI/2;g.add(sc);bx(g,.1,.3,.06,M(o.scarf),.14,.46,.28,.02)}
 if(o.hat==='santa'){const hc=cone(g,.19,.45,M(0xD0332E),0,1.12,.04);hc.rotation.z=.18;bx(g,.42,.08,.4,mats.white,0,.97,.05,.03);const pom=sp(g,.06,mats.white,.14,1.28,.04);gsap.to(pom.position,{x:.1,duration:1.4,yoyo:true,repeat:-1,ease:'sine.inOut'})}
 else if(o.hat==='chef'){cy(g,.17,.15,.2,mats.white,0,1.04,.05);sp(g,.17,mats.white,0,1.2,.05,1,.7,1)}else if(o.hat==='mijter'){mijterH(g,0,.98,.05,1.2);sp(g,.2,mats.white,0,.47,.2,1,.9,.5)}else if(o.hat==='feest'){const c2=pick([0xFF5A5A,0x2B7DE9,0xFFC531,0xFF8AD8]);const h2=cone(g,.14,.4,M(c2),0,1.15,.05);sp(g,.04,mats.white,0,1.37,.05);h2.rotation.z=.12}
 gsap.to(body.scale,{y:o.mode==='sleep'?1.0:1.09,duration:o.mode==='sleep'?2.4:1.4+Math.random()*.4,yoyo:true,repeat:-1,ease:'sine.inOut'});
 if(o.mode!=='sleep'){const blink=()=>{gsap.to(eyes.map(e=>e.scale),{y:.1,duration:.07,yoyo:true,repeat:1});gsap.delayedCall(rnd(2,6),blink)};gsap.delayedCall(rnd(1,4),blink)}else{eyes.forEach(e=>e.scale.y=.1)}
 g.scale.setScalar(s);g.rotation.y=o.ry||0;return add(p,g,x,y,z)}
function gear(p,x,y,z,r,teeth,color,dir,th=.14){const sh=new THREE.Shape();for(let i=0;i<teeth*4;i++){const a=i/(teeth*4)*TAU,ph=i%4,rad=(ph===1||ph===2)?r*1.18:r;if(i===0)sh.moveTo(Math.cos(a)*rad,Math.sin(a)*rad);else sh.lineTo(Math.cos(a)*rad,Math.sin(a)*rad)}sh.closePath();const hole=new THREE.Path();hole.absarc(0,0,r*.28,0,TAU,true);sh.holes.push(hole);const geo=new THREE.ExtrudeGeometry(sh,{depth:th,bevelEnabled:true,bevelThickness:.015,bevelSize:.015,bevelSegments:2});const m=new THREE.Mesh(geo,M(color,{metalness:.65,roughness:.35}));m.castShadow=true;const g=new THREE.Group();g.add(m);add(p,g,x,y,z);ticks.push((t)=>{g.rotation.z=t*.5*dir});return g}
function bunk(p,x,y,z,D){const g=new THREE.Group();const wd=M(0x8A5A32);for(const s of [-1,1])for(const t of [-1,1])bx(g,.12,2.6,.12,wd,s*1.0,1.3,t*.5);for(const yy of [.5,1.6]){bx(g,2.1,.1,1.2,wd,0,yy,0,.02);bx(g,1.9,.22,1.0,M(0xF4EEE4,{roughness:.95}),0,yy+.16,0,.08);bx(g,1.2,.18,.98,M(0x2B7DE9,{roughness:.95}),.35,yy+.28,0,.08);bx(g,.5,.14,.7,M(0xffffff,{roughness:.95}),-.65,yy+.28,0,.06)}bx(g,.06,1.2,.06,wd,1.1,1.1,.45);for(let i=0;i<5;i++)bx(g,.5,.05,.06,wd,1.1,.3+i*.28,.5+.02).rotation.y=.0;return add(p,g,x,y,z)}
function tree(p,x,y,z,s,seedN=0){const g=new THREE.Group();cy(g,.12*s,.16*s,.5*s,M(0x5B3A24),0,.25*s,0);const gm=M(0x0F6B3A,{roughness:.95});for(let i=0;i<5;i++){const r=(1.1-i*.18)*s,h=(1.1)*s,yy=(.45+i*.62)*s;const c=cone(g,r,h,gm,0,yy+h/2*.6,0,14);c.material=M(i%2?0x137A43:0x0E6B3A,{roughness:.95})}
 for(let i=0;i<36;i++){const v=sr(),a=sr()*TAU,rad=(1.05-v*.95)*s*.82,yy=(.6+v*3.0)*s;const col=pick([0xFF4B4B,0xFFC531,0x4BA3FF,0xFF8AD8,0xffffff,0x59E08A]);const bb=bulb(g,Math.cos(a)*rad,yy,Math.sin(a)*rad,col,.05*s,3);}
 for(let i=0;i<10;i++){const v=sr(),a=sr()*TAU,rad=(.95-v*.85)*s*.8,yy=(.65+v*2.8)*s;sp(g,.09*s,M(pick([0xD7263D,0xE8B63A,0x2B7DE9]),{metalness:.5,roughness:.25}),Math.cos(a)*rad,yy,Math.sin(a)*rad)}
 const st=new THREE.Mesh(new THREE.OctahedronGeometry(.17*s),EM(0xFFD34D,3.5));add(g,st,0,3.75*s,0);glowSprite(g,0,3.75*s,0,0xFFD34D,1.6*s,.7);gsap.to(st.rotation,{y:TAU,duration:6,repeat:-1,ease:'none'});
 return add(p,g,x,y,z)}
function roofSlab(p,x1,y1,x2,y2,len,thick,D,rep){const g=new THREE.Group();const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ang=Math.atan2(dy,dx);g.position.set((x1+x2)/2,(y1+y2)/2,0);g.rotation.z=ang;p.add(g);const tm=M(0xffffff,{map:tileT([L/1.3,D/1.3+.5]),roughness:.6});bx(g,L+.5,thick,D+1.2,tm,0,0,0,.03);const sm=M(0xffffff,{map:snowT([L/1.5,2]),roughness:.95});const sn=bx(g,L+.55,thick*.55,D+1.3,sm,0,thick*.55,0,.18);for(let i=0;i<22;i++){const ic=cone(g,.04+sr()*.03,.2+sr()*.35,M(0xDDF0FF,{transparent:true,opacity:.85,roughness:.2}),-L/2+i*(L/22)+.1,-thick/2-.12,D/2+.55);ic.rotation.x=Math.PI}return g}
function chimney(p,x,y,s=1){const g=new THREE.Group();bx(g,.9*s,1.5*s,.9*s,M(0xffffff,{map:brickT([1,1]),roughness:.9}),0,.75*s,0,.03);bx(g,1.1*s,.28*s,1.1*s,M(0xffffff,{map:snowT([1,1])}),0,1.55*s,0,.1);add(p,g,x,y,0);steam(p,x,y+1.8*s,0,5,3.2);return g}
function snowman(p,x,y,z,s){const g=new THREE.Group();const m=M(0xF2F7FF,{roughness:.95});sp(g,.55,m,0,.5,0);sp(g,.4,m,0,1.25,0);const hd=sp(g,.28,m,0,1.85,0);sp(g,.04,mats.dark,-.1,1.92,.25);sp(g,.04,mats.dark,.1,1.92,.25);const n=cone(g,.05,.3,M(0xFF8A1F),0,1.83,.34);n.rotation.x=Math.PI/2;const sc=new THREE.Mesh(new THREE.TorusGeometry(.26,.07,8,20),M(0xC6342E,{roughness:.9}));sc.position.set(0,1.6,0);sc.rotation.x=Math.PI/2;g.add(sc);cy(g,.2,.2,.3,mats.dark,0,2.2,0);cy(g,.34,.34,.04,mats.dark,0,2.07,0);for(let i=0;i<3;i++)sp(g,.035,mats.dark,0,1.35-i*.2,.38);for(const s2 of [-1,1]){const a=cy(g,.015,.015,.8,M(0x5A3A20),s2*.65,1.35,0);a.rotation.z=s2*.9}gsap.to(hd.rotation,{z:.08,duration:2,yoyo:true,repeat:-1,ease:'sine.inOut'});g.scale.setScalar(s);return add(p,g,x,y,z)}
function pine(p,x,z,s,lit){const g=new THREE.Group();cy(g,.15*s,.2*s,.8*s,M(0x4A2E1F),0,.4*s,0);for(let i=0;i<6;i++){const r=(1.3-i*.17)*s,h=1.3*s,yy=(.7+i*.8)*s;const c=cone(g,r,h,M(0x0C3B30,{roughness:1}),0,yy+h*.3,0,10);const sn=cone(g,r*.78,h*.55,M(0xE8F0FF,{roughness:1}),0,yy+h*.42,0,10);sn.scale.set(1,1,1)}if(lit)for(let i=0;i<14;i++){const v=sr(),a=sr()*TAU,rad=(1.1-v*.95)*s*.8,yy=(.8+v*4.4)*s;bulb(g,Math.cos(a)*rad,yy,Math.sin(a)*rad,pick([0xFFD34D,0xFF6B6B,0x7EC8FF,0x8EE6A8]),.07*s,2.5)}return add(p,g,x,0,z)}
function lampPost(p,x,y,z){const g=new THREE.Group();cy(g,.05,.07,3,M(0x1F1B2A),0,1.5,0);bx(g,.4,.08,.4,M(0x1F1B2A),0,3.05,0);bx(g,.28,.34,.28,EM(0xFFD27A,2.2),0,3.25,0,.04);cone(g,.28,.2,M(0x1F1B2A),0,3.55,0,4).rotation.y=Math.PI/4;glowSprite(g,0,3.25,0,0xFFB85A,3.2,.5);roomLight(g,0,3.2,.3,0xffb861,14,8);return add(p,g,x,y,z)}
/* ---------- wereld ---------- */
const world=new THREE.Group();scene.add(world);
const amb=new THREE.HemisphereLight(0x6f7fd0,0x2a1a30,.55);scene.add(amb);
const moon=new THREE.DirectionalLight(0x9fb4ff,.9);moon.position.set(-14,22,16);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);Object.assign(moon.shadow.camera,{left:-24,right:24,top:20,bottom:-10,near:1,far:70});moon.shadow.bias=-.0006;scene.add(moon);
function sky(){const c=ctex(16,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#070d2e');gr.addColorStop(.55,'#1d2a6b');gr.addColorStop(.85,'#53489a');gr.addColorStop(1,'#9a86c4');g.fillStyle=gr;g.fillRect(0,0,w,h)});const m=new THREE.Mesh(new THREE.SphereGeometry(90,16,16),new THREE.MeshBasicMaterial({map:c,side:THREE.BackSide,fog:false}));scene.add(m);
 const sg=new THREE.BufferGeometry(),n=500,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const a=Math.random()*TAU,e=Math.random()*1.2+.05,r=85;pos[i*3]=Math.cos(a)*Math.cos(e)*r;pos[i*3+1]=Math.sin(e)*r*.9;pos[i*3+2]=-Math.abs(Math.sin(a))*Math.cos(e)*r-5}sg.setAttribute('position',new THREE.BufferAttribute(pos,3));const st=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:.5,sizeAttenuation:true,transparent:true,opacity:.9,fog:false}));scene.add(st);gsap.to(st.material,{opacity:.4,duration:2.2,yoyo:true,repeat:-1,ease:'sine.inOut'});
 const mo=new THREE.Mesh(new THREE.SphereGeometry(3,32,24),new THREE.MeshBasicMaterial({color:0xFFF1C4,fog:false}));mo.position.set(-30,32,-60);scene.add(mo);const gs=glowSprite(scene,-30,32,-60,0xBFD0FF,34,.55);gs.material.fog=false}
sky();
const ground=new THREE.Mesh(new THREE.PlaneGeometry(160,80),M(0xffffff,{map:snowT([30,15]),roughness:.95}));ground.rotation.x=-Math.PI/2;ground.position.set(8.6,-.12,-6);ground.receiveShadow=true;scene.add(ground);
for(let i=0;i<26;i++){const m=sp(scene,rnd(1.5,4.5),M(0xEEF4FF,{roughness:1}),rnd(-30,46),-.5,rnd(-22,-6),1,rnd(.14,.3),rnd(.8,1.4));m.castShadow=false;m.receiveShadow=true}
function hills(){for(let i=0;i<6;i++){const m=sp(scene,rnd(12,22),M(i%2?0xDCE6FA:0xC9D7F2,{roughness:1,fog:true}),-40+i*20,-8,-38-i%2*6,1,.55,.8);m.castShadow=false}}
hills();
let snowPts;function snowfall(){const n=1400,g=new THREE.BufferGeometry(),p=new Float32Array(n*3),v=new Float32Array(n);for(let i=0;i<n;i++){p[i*3]=rnd(-18,36);p[i*3+1]=rnd(-1,22);p[i*3+2]=rnd(-12,22);v[i]=rnd(.5,1.4)}g.setAttribute('position',new THREE.BufferAttribute(p,3));const c=ctex(32,32,(g2,w,h)=>{const gr=g2.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');g2.fillStyle=gr;g2.fillRect(0,0,w,h)});snowPts=new THREE.Points(g,new THREE.PointsMaterial({map:c,size:.22,transparent:true,depthWrite:false,opacity:.9,sizeAttenuation:true}));snowPts.userData.v=v;scene.add(snowPts);ticks.push((t,dt)=>{const a=snowPts.geometry.attributes.position.array;for(let i=0;i<n;i++){a[i*3+1]-=v[i]*dt;a[i*3]+=Math.sin(t*.6+i)*.004;if(a[i*3+1]<-.1){a[i*3+1]=22;a[i*3]=rnd(-18,36)}}snowPts.geometry.attributes.position.needsUpdate=true})}
if(!rm)snowfall();
/* ---------- gedeelde huisbouw ---------- */
const RW=5.7,RH=3.7,RD=4.4,GAP=.14;
function shell(g,roofW){const W3=RW*3+GAP*2,top=RH*2+GAP;
 const gable=new THREE.Shape();gable.moveTo(-.1,0);gable.lineTo(W3/2,4.1);gable.lineTo(W3+.1,0);gable.closePath();const gm=new THREE.Mesh(new THREE.ShapeGeometry(gable),M(0xffffff,{map:woodT('#6E4426','30,10,0',[4,2],true),roughness:.9}));gm.position.set(0,top+.1,-RD/2+.02);gm.receiveShadow=true;g.add(gm);
 const dk=new THREE.Mesh(new THREE.BoxGeometry(W3+.8,.3,RD+.2),M(0x4A2412));dk.position.set(W3/2,0,0);g.add(dk);dk.receiveShadow=true;
 const ax=W3/2-4.4;room(g,ax,top,8.8,2.3,RD,{wall:'#C98A4E',dado:'#9A5F2E',trim:0x5A2E1A,floor:'#6E4426',light:0xffc27a,i:24});
 const ex=-.6,ey=top+.1,mx=W3/2,my=top+4.2;roofSlab(g,ex,ey,mx+.1,my,0,.5,RD,1);roofSlab(g,mx-.1,my,W3+.6,ey,0,.5,RD,1);
 bx(g,.5,4.6,RD+1.3,M(0x4A2412),-.1,top+2.2,0,.02).visible=false;
 return {W3,top}}
function stage(){const g=new THREE.Group();world.add(g);return g}
/* ---------- huis 1: Kerstatelier ---------- */
function buildAtelier(){const g=stage(),{W3,top}=shell(g);const x0=0,x1=RW+GAP,x2=2*(RW+GAP),y1=0.15,y2=RH+GAP+.15;
 const pal=(w,d,t,f)=>({wall:w,dado:d,trim:t,floor:f,i:26});
 /* beneden */
 const A=room(g,x0,y1,RW,RH,RD,pal('#B9803E','#8A5A2A',0x5A2E1A,'#6E4426'));const B=room(g,x1,y1,RW,RH,RD,pal('#B5504A','#8A3A36',0x5A2E1A,'#6E4426'));const C=room(g,x2,y1,RW,RH,RD,pal('#D9B07A','#B9803E',0x5A2E1A,'#7A5030'));
 /* A speelgoedwerkplaats */
 table(A,2.9,0,.2,3.4,1.5,1.0);bx(A,1.4,.12,.2,M(0x4A2412),2.5,2.4,-RD/2+.2);for(let i=0;i<6;i++){bx(A,.07,.5,.04,M(0x8A8F98,{metalness:.7,roughness:.4}),1.1+i*.28,2.1,-RD/2+.28);bx(A,.12,.16,.04,M(0x8A5A2A),1.1+i*.28,1.75,-RD/2+.28)}
 const tb=bx(A,1.5,.3,.7,M(0xD0332E),2.6,1.2,.2);bx(A,.5,.3,.6,M(0x2B7DE9),3.4,1.1,.2);cy(A,.1,.1,.06,mats.dark,2.2,1.05,.55).rotation.z=Math.PI/2;
 const bear=new THREE.Group();sp(bear,.35,M(0xB87A4A),0,.35,0);sp(bear,.24,M(0xB87A4A),0,.8,0);sp(bear,.1,M(0xB87A4A),-.18,1.0,0);sp(bear,.1,M(0xB87A4A),.18,1.0,0);sp(bear,.04,mats.dark,-.08,.84,.2);sp(bear,.04,mats.dark,.08,.84,.2);sp(bear,.06,mats.dark,0,.76,.23);add(A,bear,4.6,.1,.6);bear.scale.setScalar(.9);gsap.to(bear.rotation,{z:.08,duration:2,yoyo:true,repeat:-1,ease:'sine.inOut'});
 const horse=new THREE.Group();bx(horse,1.4,.2,.4,M(0xB5842E),0,.14,0);const hb=new THREE.Group();add(horse,hb,0,.25,0);sp(hb,.4,M(0xE8D2A8),0,.6,0,1.1,.9,.6);sp(hb,.2,M(0xE8D2A8),.45,1.15,0);cy(hb,.1,.14,.5,M(0xE8D2A8),.3,.9,0).rotation.z=-.5;bx(hb,.04,.9,.04,mats.gold,0,.55,.3);add(A,horse,1.2,0,1.1);gsap.to(hb.rotation,{z:.12,duration:1.1,yoyo:true,repeat:-1,ease:'sine.inOut'});
 elf(A,3.6,0,-.6,{body:0x2FA064,hat:0xD0332E,mode:'hammer',s:1.15});elf(A,1.4,0,-1.0,{body:0x7B5CE0,hat:0xFFC531,mode:'idle',s:1.0,ry:.3});lamp(A,2.9,RH-.5);gift(A,4.7,1.0,-1.2,.5,0x2FC468);
 /* train */
 const trk=new THREE.Group();add(A,trk,0,.0,-1.5);const train=new THREE.Group();bx(train,.7,.35,.35,M(0xD0332E),0,.35,0);bx(train,.3,.3,.3,M(0xFFC531),.28,.55,0);cy(train,.1,.1,.4,M(0x2A2A3A),-.15,.62,0);for(const k of [-1,1])for(const j of [-1,1]){cy(train,.09,.09,.06,mats.dark,k*.22,.2,j*.2).rotation.x=Math.PI/2}add(trk,train,0,0,0);gsap.fromTo(train.position,{x:.4},{x:RW-1.2,duration:7,repeat:-1,yoyo:true,ease:'sine.inOut'});bx(trk,RW-.6,.04,.5,M(0x3A2A1E),RW/2,.02,0);
 /* B inpakken */
 table(B,2.8,0,.5,3.2,1.5,1.0);gift(B,2.2,1.05,.5,.9,0xFFC531,0xD0332E);gift(B,3.4,1.05,.4,.6,0x2B7DE9);for(let i=0;i<4;i++){const r=cy(B,.28,.28,.9,M([0xD0332E,0x2FC468,0xFFC531,0x7B5CE0][i],{roughness:.6}),.7+i*.38,1.9,-RD/2+.7);r.rotation.z=Math.PI/2;r.position.y=2.4-.0}
 for(let i=0;i<5;i++){const r=cy(B,.22,.22,.8,M([0xD0332E,0x2FC468,0xFFC531,0x7B5CE0,0x2B7DE9][i]),.5,.7+i*.45,-RD/2+.6);r.rotation.x=Math.PI/2;r.rotation.z=Math.PI/2;r.position.x=.8+(i%2)*.3}
 elf(B,2.6,0,-.7,{body:0x7B5CE0,hat:0xFFC531,mode:'idle',s:1.15});elf(B,4.4,0,.4,{body:0xD0332E,hat:0x2FA064,mode:'wave',s:1.0,ry:-.4});lamp(B,2.9,RH-.5);windowN(B,4.4,2.2,1.1,1.4,RD,0x2FA064,1);
 for(let i=0;i<5;i++)gift(B,.6+i*.6,0,1.3,.4+(i%3)*.12,[0xD0332E,0x2FC468,0xFFC531,0x2B7DE9,0x7B5CE0][i],0xffffff,.3*i);
 /* C keuken */
 bx(C,4.6,.9,1.2,M(0x5A3018,{roughness:.7}),3.1,.45,-RD/2+.9);bx(C,4.7,.1,1.3,M(0xD9C9A8,{roughness:.5}),3.1,.95,-RD/2+.9);for(let i=0;i<4;i++)bx(C,.9,.8,.04,M(0x6E3C1F),1.4+i*1.1,.45,-RD/2+1.52);
 for(let i=0;i<4;i++){const j=cy(C,.18,.18,.5,M(0xffffff,{transparent:true,opacity:.55,roughness:.2}),1.1+i*.5,2.4,-RD/2+.4);cy(C,.15,.15,.3,M([0xD0332E,0xFFC531,0x2FC468,0x7B5CE0][i]),1.1+i*.5,2.33,-RD/2+.4);bx(C,1.4,.08,.35,M(0x6A3A1E),1.5,2.12,-RD/2+.4)}
 const ginger=new THREE.Group();bx(ginger,.9,.6,.9,M(0xC9843A,{roughness:.8}),0,.3,0);const gr=new THREE.Mesh(new THREE.ConeGeometry(.78,.5,4),M(0xF4F8FF,{roughness:.9}));gr.rotation.y=Math.PI/4;add(ginger,gr,0,.85,0);for(let i=0;i<8;i++)sp(ginger,.04,[mats.white][0],-.35+i*.1,.55,.46);bx(ginger,.18,.28,.04,M(0x6A3A1E),0,.16,.46);for(const s of [-1,1])bx(ginger,.16,.16,.04,M(0xFFD34D,{emissive:0xA77a10,emissiveIntensity:.8}),s*.28,.38,.47);add(C,ginger,3.5,.95,-RD/2+.9);
 const ov=bx(C,1.3,1.6,1,M(0x2A2A3A),4.9,.8,-RD/2+.9);bx(C,.9,.7,.04,EM(0xFF8A2A,2.2),4.9,.9,-RD/2+1.42);roomLight(C,4.9,1.0,-RD/2+1.8,0xff8a2a,12,4);
 mug(C,3.2,1.0,-RD/2+1.1);elf(C,1.8,0,.5,{body:0xF7FBFF,hat:0xF7FBFF,mode:'wave',s:1.2});lamp(C,2.9,RH-.5);
 /* verdieping 2 */
 const D=room(g,x0,y2,RW,RH,RD,pal('#B07A44','#8A5A2A',0x5A2E1A,'#6E4426'));const E=room(g,x1,y2,RW,RH,RD,pal('#5F8F82','#3F6A5E',0x4A2A18,'#6E4426'));const F=room(g,x2,y2,RW,RH,RD,pal('#B07A44','#8A5A2A',0x5A2E1A,'#6E4426'));
 /* D woonkamer */
 fireplace(D,2.2,.2,RD,1.0);armchair(D,4.4,.2,.5,0xB83A33,-.35);cat(D,3.5,.2,1.1);const rug=cy(D,1.5,1.5,.04,M(0x8E2B2B,{roughness:1}),2.8,.2,1.2,32);rug.scale.set(1.3,1,.8);shelf(D,.2,.2,1.1,2.3,RD,3,'books',2).visible=false;lamp(D,4.7,RH-.5);
 /* E brieven */
 windowN(E,2.9,2.1,1.5,1.7,RD,0xB33A3A,2);table(E,2.9,0,.3,2.6,1.2,.95);for(let i=0;i<4;i++){const p=bx(E,.5,.02,.38,M(0xFFF6E0),2.2+i*.4,1.02,.3);p.rotation.y=i*.4}mug(E,3.9,1.0,.4);elf(E,2.9,0,-.8,{body:0xD0332E,hat:0x2FA064,mode:'read',s:1.1});
 const sph=new THREE.Mesh(new THREE.SphereGeometry(.28,24,18),M(0x2B6CB0,{roughness:.4,metalness:.1}));add(E,sph,1.1,1.25,.3);cy(E,.03,.03,.3,mats.gold,1.1,1.0,.3);gsap.to(sph.rotation,{y:TAU,duration:12,repeat:-1,ease:'none'});
 for(let i=0;i<14;i++){const l=bx(E,.2,.14,.015,M(0xFFF6E0),0,0,0);l.position.set(rnd(1.8,4),rnd(2,3.3),rnd(-1,1));const sd=rnd(.5,1.4);gsap.to(l.position,{y:.3,duration:rnd(5,9),delay:rnd(0,8),repeat:-1,ease:'none',onRepeat:()=>{l.position.y=3.4}});gsap.to(l.rotation,{z:1,x:.8,duration:2,yoyo:true,repeat:-1,ease:'sine.inOut'})}
 lamp(E,1.8,RH-.5);
 /* F cadeaus */
 shelf(F,.3,.2,3.2,3.0,RD,3,'gifts',0);clock(F,4.9,.2,RD);elf(F,3.9,0,.7,{body:0x2B7DE9,hat:0xFFC531,mode:'wave',s:1.05});gift(F,4.2,0,1.5,.8,0xC6342E);gift(F,4.9,0,1.4,.55,0x7B5CE0);lamp(F,3.4,RH-.5);
 /* zolder */
 const AT=ax(),topY=top;function ax(){return W3/2-4.4}
 const att=g.children.find(c=>c.userData&&c.userData.w===8.8);
 if(att){gear(att,2.2,1.3,-1.4,.7,10,0xC99A3C,1);gear(att,3.5,1.1,-1.4,.5,8,0xB5842E,-1.25);gear(att,5.5,1.4,-1.4,.6,9,0xC99A3C,1);gear(att,6.6,.9,-1.4,.4,7,0xB5842E,-1.3);
  bx(att,6,.15,.7,M(0x2A1A10),4.4,.35,.8);for(let i=0;i<7;i++){const gg=gift(att,1.4+i*.75,.45,.8,.4,[0xD0332E,0x2FC468,0xFFC531,0x2B7DE9,0x7B5CE0][i%5],0xffffff);gsap.fromTo(gg.position,{x:1.1},{x:7.5,duration:7,repeat:-1,delay:i,ease:'none'})}
  elf(att,7.6,.0,.4,{body:0x2FA064,hat:0xD0332E,mode:'wave',s:1.0});elf(att,1.1,0,.6,{body:0x7B5CE0,hat:0x2B7DE9,mode:'idle',s:.95,ry:.4});fairy(att,new THREE.Vector3(.5,2.2,-1),new THREE.Vector3(8.3,2.2,-1),.5,14,[0xFFE29A,0xFF6B6B,0x7EC8FF,0x8EE6A8])}
 /* dak versiering */
 chimney(g,W3*.28,top+1.6,1.0);chimney(g,W3*.74,top+1.2,.85);
 fairy(g,new THREE.Vector3(-.5,top+.25,RD/2+.7),new THREE.Vector3(W3+.5,top+.25,RD/2+.7),.35,30,[0xFFE29A,0xFF6B6B,0x7EC8FF,0x8EE6A8,0xFFC531]);
 fairy(g,new THREE.Vector3(-.2,RH*2+.5,RD/2+.5),new THREE.Vector3(W3/2,top+4.2,RD/2+.7),.2,12,[0xFFE29A,0xFF6B6B,0x7EC8FF]);fairy(g,new THREE.Vector3(W3/2,top+4.2,RD/2+.7),new THREE.Vector3(W3+.2,RH*2+.5,RD/2+.5),.2,12,[0xFFE29A,0xFF6B6B,0x7EC8FF]);
 /* buiten */
 const stal=new THREE.Group();world.add(stal);stal.position.set(-5.2,0,0);bx(stal,5,3,3,M(0xffffff,{map:woodT('#8A5A2A','30,10,0',[2,1],true)}),0,1.5,-.4);const sr2=new THREE.Mesh(new THREE.BoxGeometry(5.6,.3,3.6),M(0xEEF4FF,{roughness:1}));sr2.position.set(0,3.2,-.4);sr2.rotation.z=.12;stal.add(sr2);bx(stal,.2,3,3.4,M(0x5A2E1A),-2.6,1.5,-.4);roomLight(stal,0,2.6,.6,0xffa84a,16,8);
 const deer=new THREE.Group();const dm=M(0x8A5A32,{roughness:1});sp(deer,.7,dm,0,.9,0,1.3,.8,.7);sp(deer,.3,dm,1.0,1.3,0);for(const s of [-1,1]){const an=cy(deer,.04,.04,.7,M(0xD9B07A),1.0+s*.1,1.8,s*.15);an.rotation.z=s*.4}sp(deer,.09,EM(0xD0332E,3),1.28,1.28,0);for(const x2 of [-.6,.6])for(const z2 of [-.3,.3])cy(deer,.07,.07,.6,dm,x2,.3,z2);add(stal,deer,.1,0,.1);gsap.to(deer.position,{y:.05,duration:2,yoyo:true,repeat:-1,ease:'sine.inOut'});
 tree(world,W3+3.4,0,3.4,1.0,5);pine(world,-10.5,-5,1.2,true);pine(world,W3+8,-4,1.1,true);pine(world,W3+11,-12,1.4,false);pine(world,-14,-10,1.5,false);pine(world,W3+6,-14,1.0,false);
 lampPost(world,-2.2,0,RD/2+3);lampPost(world,W3+2.2,0,RD/2+2.5);
 const cf=new THREE.Group();world.add(cf);cf.position.set(W3*.45,0,RD/2+4.4);for(let i=0;i<8;i++){const r=sp(cf,.28,M(0x7A8398),Math.cos(i/8*TAU)*.8,.1,Math.sin(i/8*TAU)*.8,1,.6,1)}for(let i=0;i<3;i++){const lg=cy(cf,.12,.12,1.0,M(0x3A2010),0,.3,0);lg.rotation.z=1.1;lg.rotation.y=i*2.1}for(let i=0;i<3;i++){const fm=new THREE.SpriteMaterial({map:T.flame,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});const f=new THREE.Sprite(fm);f.scale.set(.7,1.2,1);add(cf,f,(i-1)*.18,.7,0);flames.push({s:f,ph:i*1.9,w:.7,h:1.2})}const fl=roomLight(cf,0,1.2,0,0xff8a30,20,10);flames.push({l:fl,base:20});
 elf(cf,-1.5,0,.9,{body:0x2B7DE9,hat:0xD0332E,mode:'wave',s:1.2,ry:.8});elf(cf,1.5,0,.5,{body:0xFFC531,hat:0x2FA064,mode:'idle',s:1.2,ry:-.9});
 snowman(world,W3+1.6,0,5.5,1.0);
 return {cx:W3/2,W3}}
/* ---------- huis 2: Kikkerhuis ---------- */
function buildKikker(){const g=stage(),{W3,top}=shell(g);const x0=0,x1=RW+GAP,x2=2*(RW+GAP),y1=.15,y2=RH+GAP+.15;
 const pal=(w,d,f)=>({wall:w,dado:d,trim:0x4A3A5A,floor:f,i:26});
 const A=room(g,x0,y1,RW,RH,RD,pal('#5C8F6A','#3F6A4C','#7A5030'));const B=room(g,x1,y1,RW,RH,RD,pal('#D9B07A','#B9803E','#7A5030'));const C=room(g,x2,y1,RW,RH,RD,pal('#C9605A','#9A3F3F','#6E4426'));
 /* A knutselkamer */
 table(A,2.7,0,.4,3.6,1.6,1.0);for(let i=0;i<6;i++){const s=sp(A,.12,M([0xFFC531,0xD0332E,0x2B7DE9,0xffffff][i%4],{metalness:.4,roughness:.3}),1.5+i*.4,1.2,.2+(i%2)*.3);}bx(A,.9,.04,.7,M(0xFFF6E0),3.6,1.04,.4);for(let i=0;i<7;i++)bx(A,.08,.5,.08,M(PCOLS(i)),.8+i*.25,2.2,-RD/2+.2).rotation.z=.2;
 const easel=new THREE.Group();bx(easel,1.4,1.8,.08,M(0xFFF6E0),0,1.7,0);for(const s of [-1,1])cy(easel,.04,.04,2.4,M(0x6A3A1E),s*.55,1.2,.1).rotation.z=s*.1;bx(easel,1.1,.5,.02,M(0x2B7DE9),0,2.1,.05);bx(easel,.5,.5,.02,M(0xFFC531),-.2,1.5,.05);const tr=cone(easel,.4,.7,M(0x1E7A4A),.25,1.55,.06);add(A,easel,4.7,0,-.4);
 frog(A,3.1,0,-.2,{col:0x59D68B,mode:'idle',s:.95,ry:.2,scarf:0xD0332E});lamp(A,2.9,RH-.5);
 /* B huiskamer: eettafel */
 table(B,2.9,0,.4,3.2,1.6,.95,0x8A5A2A);for(const s of [-1,1])for(let i=0;i<2;i++){bx(B,.5,.5,.5,M(0x6A3A1E),2.9+s*1.0,.3,.4+(i?-.9:1.0)*0+(i?-1.1:1.1),.05)}
 for(let i=0;i<4;i++){cy(B,.28,.28,.03,M(0xF4EEE4),1.9+i*.7,1.03,.4);}bx(B,.5,.5,.5,M(0xB9803E),2.9,1.25,.4,.05).visible=false;const cake=new THREE.Group();cy(cake,.38,.38,.28,M(0xB5724A),0,.14,0);cy(cake,.3,.3,.2,M(0xF4EEE4),0,.38,0);for(let i=0;i<4;i++){bx(cake,.04,.16,.04,M(0xD0332E),Math.cos(i*1.6)*.13,.56,Math.sin(i*1.6)*.13);const f=new THREE.SpriteMaterial({map:T.flame,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});const fs=new THREE.Sprite(f);fs.scale.set(.1,.2,1);add(cake,fs,Math.cos(i*1.6)*.13,.7,Math.sin(i*1.6)*.13);flames.push({s:fs,ph:i,w:.1,h:.2})}add(B,cake,2.9,1.0,.4);
 frog(B,1.4,0,.4,{col:0x2FC468,mode:'wave',s:1.2,ry:.5,hat:'santa'});frog(B,4.5,0,.6,{col:0x7EE0A0,mode:'idle',s:.85,ry:-.5,scarf:0x2B7DE9});lamp(B,2.9,RH-.5);windowN(B,2.9,2.2,1.3,1.4,RD,0xD0332E,2);
 /* C keuken */
 bx(C,4.6,.9,1.2,M(0x5A3018),3.1,.45,-RD/2+.9);bx(C,4.7,.1,1.3,M(0xD9C9A8),3.1,.95,-RD/2+.9);const pot=cy(C,.35,.3,.45,M(0x8A8F98,{metalness:.7,roughness:.35}),2.4,1.2,-RD/2+.9);steam(C,2.4,1.5,-RD/2+.9,4,.9);roomLight(C,2.4,1.5,-RD/2+1.5,0xff9a4a,8,4);for(let i=0;i<5;i++)cy(C,.1,.1,.4,M([0xD0332E,0xFFC531,0x2FC468][i%3]),1.2+i*.3,2.4,-RD/2+.4).rotation.z=Math.PI/2;
 frog(C,3.8,0,.5,{col:0x2FC468,mode:'wave',s:1.15,hat:'chef',ry:-.3});mug(C,4.6,1.0,-RD/2+1.0);lamp(C,2.9,RH-.5);
 /* verdieping 2 */
 const D=room(g,x0,y2,RW,RH,RD,pal('#7A68B5','#5A4A95','#6E4426'));const E=room(g,x1,y2,RW,RH,RD,pal('#B5504A','#8A3A36','#6E4426'));const F=room(g,x2,y2,RW,RH,RD,pal('#5F8F82','#3F6A5E','#6E4426'));
 /* D slaapkamer */
 const bed=new THREE.Group();bx(bed,3.2,.5,1.8,M(0x8A5A32),0,.35,0);bx(bed,3.0,.34,1.6,M(0xF4EEE4,{roughness:.95}),0,.7,0,.1);bx(bed,2.0,.3,1.6,M(0x2B7DE9,{roughness:.95}),.5,.9,0,.1);bx(bed,.8,.28,.9,M(0xffffff,{roughness:.95}),-1.1,.95,0,.1);bx(bed,.15,1.3,1.9,M(0x6A3A1E),-1.7,.9,0);add(D,bed,2.7,.2,.2);frog(D,2.2,.55,.05,{col:0x59D68B,mode:'sleep',s:.55,ry:0});
 for(let i=0;i<3;i++){const z=sp(D,.0,mats.white,0,0,0);z.visible=false;const t=new THREE.Mesh(new THREE.PlaneGeometry(.3,.3),new THREE.MeshBasicMaterial({map:ctex(64,64,(c,w,h)=>{c.fillStyle='#fff';c.font='700 48px Nunito,sans-serif';c.textAlign='center';c.fillText('z',32,50)}),transparent:true,opacity:0,depthWrite:false}));add(D,t,2.8+i*.2,1.9,.5);gsap.to(t.position,{y:3.0,x:3.2+i*.2,duration:3,repeat:-1,delay:i,ease:'none'});gsap.to(t.material,{opacity:.9,duration:1.5,repeat:-1,yoyo:true,delay:i})}
 windowN(D,4.6,2.3,1.1,1.3,RD,0x7B5CE0,3);lamp(D,2.7,RH-.5);const mob=new THREE.Group();add(D,mob,1.2,3.3,.3);for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.OctahedronGeometry(.1),EM(0xFFD34D,1.8));add(mob,s,Math.cos(i*1.57)*.3,-.5,Math.sin(i*1.57)*.3);cy(mob,.005,.005,.5,mats.dark,Math.cos(i*1.57)*.3,-.25,Math.sin(i*1.57)*.3)}gsap.to(mob.rotation,{y:TAU,duration:14,repeat:-1,ease:'none'});
 /* E woonkamer met boom */
 tree(E,2.9,.2,.2,.85,2);for(let i=0;i<7;i++)gift(E,1.2+i*.55+(i>3?.6:0),.2,1.5-(i%2)*.4,.4+(i%3)*.15,[0xD0332E,0x2FC468,0xFFC531,0x2B7DE9,0x7B5CE0,0xFF8AD8,0xffffff][i],[0xFFE9A8,0xffffff][i%2],i);
 frog(E,1.0,0,-.3,{col:0x2FC468,mode:'wave',s:1.2,hat:'santa',ry:.5});frog(E,4.9,0,.3,{col:0x7EE0A0,mode:'idle',s:.9,ry:-.6,scarf:0xFFC531});lamp(E,4.7,RH-.5);
 /* F leeshoek / schouw */
 fireplace(F,1.9,.2,RD,.95);armchair(F,4.3,.2,.5,0x2B6CB0,-.4);frog(F,4.3,.7,.5,{col:0x59D68B,mode:'idle',s:.7,ry:-.4,scarf:0xD0332E});shelf(F,.1,.2,1.0,2.4,RD,3,'books',4).visible=false;lamp(F,4.7,RH-.5);
 /* zolder telescoop */
 const att=g.children.find(c=>c.userData&&c.userData.w===8.8);if(att){const ts=new THREE.Group();cy(ts,.05,.05,1.6,mats.dark,.0,.8,0);cy(ts,.18,.14,1.6,M(0xE8E2D4,{metalness:.5,roughness:.3}),0,1.7,0).rotation.z=-.9;bx(ts,.5,.04,.5,mats.dark,0,.02,0);add(att,ts,6.2,0,.2);gsap.to(ts.rotation,{y:.35,duration:5,yoyo:true,repeat:-1,ease:'sine.inOut'});frog(att,5.3,0,.5,{col:0x2FC468,mode:'wave',s:.95,hat:'santa',ry:.4});frog(att,2.5,0,.4,{col:0x7EE0A0,mode:'idle',s:.8,scarf:0xD0332E,ry:-.2});bx(att,2.2,.1,1.0,M(0x6A3A1E),2.6,.3,-.5);for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.OctahedronGeometry(.1+.03*(i%2)),EM(0xFFD34D,2));add(att,s,1.2+i*.5,1.2+Math.sin(i)*.4,-1.2);gsap.to(s.rotation,{y:TAU,duration:5+i,repeat:-1,ease:'none'})}fairy(att,new THREE.Vector3(.5,2.2,-1),new THREE.Vector3(8.3,2.2,-1),.5,14,[0xFFE29A,0xFF6B6B,0x7EC8FF,0x8EE6A8])}
 chimney(g,W3*.3,top+1.6,1.0);chimney(g,W3*.72,top+1.2,.85);
 fairy(g,new THREE.Vector3(-.5,top+.25,RD/2+.7),new THREE.Vector3(W3+.5,top+.25,RD/2+.7),.35,30,[0xFFE29A,0xFF6B6B,0x7EC8FF,0x8EE6A8,0xFFC531]);
 fairy(g,new THREE.Vector3(-.2,RH*2+.5,RD/2+.5),new THREE.Vector3(W3/2,top+4.2,RD/2+.7),.2,12,[0xFFE29A,0xFF6B6B,0x7EC8FF]);fairy(g,new THREE.Vector3(W3/2,top+4.2,RD/2+.7),new THREE.Vector3(W3+.2,RH*2+.5,RD/2+.5),.2,12,[0xFFE29A,0xFF6B6B,0x7EC8FF]);
 snowman(world,-3.2,0,4.6,1.2);const sled=new THREE.Group();bx(sled,1.3,.12,.6,M(0xB5842E),0,.3,0);for(const s of [-1,1])bx(sled,1.5,.06,.06,M(0x8A8F98,{metalness:.7}),0,.12,s*.28);add(world,sled,-1.2,0,5.4);gift(world,-1.4,.0,5.4,.4,0xD0332E);
 const mb=new THREE.Group();cy(mb,.05,.05,1.2,mats.dark,0,.6,0);bx(mb,.5,.4,.35,M(0xD0332E),0,1.35,0,.06);bx(mb,.54,.08,.4,mats.white,0,1.58,0,.03);add(world,mb,W3+1.4,0,3.6);
 tree(world,W3+3.6,0,3.6,1.0,6);pine(world,-8,-5,1.2,true);pine(world,W3+8,-5,1.1,true);pine(world,W3+12,-13,1.4,false);pine(world,-12,-11,1.5,false);
 lampPost(world,-2.2,0,RD/2+3);lampPost(world,W3+2.2,0,RD/2+2.6);
 frog(world,W3*.5+1.5,0,RD/2+4,{col:0x2FC468,mode:'wave',s:1.3,hat:'santa',ry:-.2});frog(world,W3*.5+3.2,0,RD/2+3.8,{col:0x59D68B,mode:'idle',s:.9,scarf:0xD0332E,ry:-.5});
 return {cx:W3/2,W3}}
function PCOLS(i){return [0xD0332E,0xFFC531,0x2B7DE9,0x2FC468,0x7B5CE0,0xFF8AD8,0xFFFFFF][i%7]}
/* slee */
const sleigh=new THREE.Group();(function(){const m=M(0xA8252B);bx(sleigh,1.8,.7,1,m,0,.6,0,.2);bx(sleigh,.2,1,1,m,-.9,.9,0,.1);for(const s of [-1,1])bx(sleigh,2.2,.06,.08,mats.gold,0,.2,s*.45);for(let i=0;i<3;i++)gift(sleigh,-.4+i*.5,.9,0,.4,[0x2FC468,0xFFC531,0x2B7DE9][i]);for(let i=0;i<3;i++){const d=new THREE.Group();const dm=M(0x6B4A2A);sp(d,.35,dm,0,.5,0,1.5,.7,.7);sp(d,.18,dm,.65,.85,0);sp(d,.07,EM(i===0?0xD0332E:0x221111,i===0?3:0),.8,.85,0);for(const x2 of [-.4,.4])cy(d,.05,.05,.5,dm,x2,.15,.1);add(sleigh,d,3+i*1.6,0,0)}glowSprite(sleigh,0,.8,0,0xFFD27A,5,.35)})();sleigh.visible=false;scene.add(sleigh);
let sleighT=null;function flySleigh(){if(rm||sleighT)return;sleigh.visible=true;sleigh.position.set(-26,15,-10);sleighT=gsap.to(sleigh.position,{x:50,y:19,duration:15,ease:'none',onComplete:()=>{sleigh.visible=false;sleighT=null}});gsap.to(sleigh.rotation,{z:.12,duration:3,yoyo:true,repeat:-1,ease:'sine.inOut'})}
setInterval(flySleigh,26000);setTimeout(flySleigh,7000);
/* ---------- extra helpers ---------- */
function signT(txt,w,h,bg,fg,fs){return ctex(512,Math.round(512*h/w),(g,W_,H_)=>{g.fillStyle=bg;g.fillRect(0,0,W_,H_);g.fillStyle=fg;g.font='800 '+fs+'px "Baloo 2",Nunito,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,W_/2,H_/2+4)})}
function sign(p,x,y,z,txt,w,h,bg,fg,fs=110){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:signT(txt,w,h,bg,fg,fs),side:THREE.DoubleSide}));return add(p,m,x,y,z)}
function shoe(p,x,y,z,c){const g=new THREE.Group();bx(g,.34,.16,.16,M(c),0,.08,0,.05);bx(g,.16,.2,.15,M(c),-.1,.2,0,.05);add(p,g,x,y,z);return g}
function carrot(p,x,y,z){const c=cone(p,.03,.2,M(0xFF8A1F),x,y,z);c.rotation.z=Math.PI/2+.4;return c}
function oliebol(p,x,y,z,s=1){const m=sp(p,.09*s,M(0xC9843A,{roughness:.9}),x,y,z);const pw=sp(p,.093*s,M(0xFFFFFF,{roughness:1,transparent:true,opacity:.85}),x,y+.015*s,z,1,.8,1);return m}
function hatP(p,x,y,z,c,s=1){const h=cone(p,.1*s,.28*s,M(c),x,y,z);sp(p,.03*s,mats.gold,x,y+.15*s,z);return h}
function mijterH(g,x,y,z,s){const m=M(0xD0332E),gm=mats.gold;const a=cone(g,.17*s,.4*s,m,x,y+.2*s,z,4);a.rotation.y=Math.PI/4;a.scale.z=.45;bx(g,.34*s,.05*s,.2*s,gm,x,y+.02*s,z,.01);bx(g,.03*s,.22*s,.02,gm,x,y+.24*s,z+.06*s,.005);bx(g,.12*s,.03*s,.02,gm,x,y+.28*s,z+.06*s,.005)}
function horse(p,x,y,z,s=1,col=0xF4F0E6){const g=new THREE.Group();const m=M(col,{roughness:.9});sp(g,.6,m,0,1.2,0,1.5,.8,.7);sp(g,.3,m,1.0,1.9,0,1,1.2,.8);cy(g,.12,.2,.8,m,.8,1.6,0).rotation.z=-.7;for(const x2 of [-.7,.7])for(const z2 of [-.3,.3])cy(g,.07,.07,1.0,m,x2,.5,z2);sp(g,.05,mats.dark,1.18,2.0,.2);sp(g,.05,mats.dark,1.18,2.0,-.2);cone(g,.07,.2,m,.95,2.3,.12);cone(g,.07,.2,m,.95,2.3,-.12);sp(g,.4,M(0x2A2A3A),-.2,1.55,0,1.2,.1,.9);const tail=cy(g,.06,.02,.7,M(0x6A5A4A),-1.0,1.1,0);tail.rotation.z=.5;gsap.to(tail.rotation,{z:.2,duration:1.4,yoyo:true,repeat:-1,ease:'sine.inOut'});g.scale.setScalar(s);return add(p,g,x,y,z)}
const FW=[];function fireworks(cx0){const cols=[0xFFD34D,0xFF5A5A,0x6FD3FF,0x7DFF9A,0xFF8AD8,0xffffff];const gm=ctex(32,32,(g,w,h)=>{const gr=g.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'#fff');gr.addColorStop(.4,'rgba(255,255,255,.6)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 for(let b=0;b<7;b++){const P=170,geo=new THREE.BufferGeometry(),pos=new Float32Array(P*3),vel=[];for(let i=0;i<P;i++){const a=Math.random()*TAU,e=Math.acos(2*Math.random()-1),sp2=rnd(3,8);vel.push([Math.sin(e)*Math.cos(a)*sp2,Math.sin(e)*Math.sin(a)*sp2,Math.cos(e)*sp2*.6])}geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const mt=new THREE.PointsMaterial({map:gm,color:cols[b%cols.length],size:1.05,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});const pts=new THREE.Points(geo,mt);pts.frustumCulled=false;scene.add(pts);
  const st={pts,vel,o:new THREE.Vector3(),t:-rnd(0,6),life:2.6,mt};FW.push(st)}
 ticks.push((t,dt)=>{for(const f of FW){f.t+=dt;if(f.t<0)continue;if(f.t>f.life){f.t=-rnd(1,4);f.mt.opacity=0;continue}if(f.t<dt*1.5){f.o.set(cx0+rnd(-16,16),rnd(10,18),rnd(-14,-7));f.mt.color.setHex(cols[Math.floor(Math.random()*cols.length)])}
  const a=f.pts.geometry.attributes.position.array,u=f.t,k=1-Math.exp(-u*2.2);for(let i=0;i<f.vel.length;i++){a[i*3]=f.o.x+f.vel[i][0]*k*2.0;a[i*3+1]=f.o.y+f.vel[i][1]*k*2.0-u*u*.9;a[i*3+2]=f.o.z+f.vel[i][2]*k*2.0}f.pts.geometry.attributes.position.needsUpdate=true;f.mt.opacity=Math.max(0,Math.min(1,(f.life-u)/1.3))*(u<.12?u/.12:1)}})}
/* ---------- huis 3: Sinterklaashuis ---------- */
function buildSint(){const g=stage(),{W3,top}=shell(g);const x0=0,x1=RW+GAP,x2=2*(RW+GAP),y1=.15,y2=RH+GAP+.15;const pal=(w,d,f)=>({wall:w,dado:d,trim:0x5A2E1A,floor:f,i:26});
 const A=room(g,x0,y1,RW,RH,RD,pal('#C9843A','#9A5F2E','#6E4426'));const B=room(g,x1,y1,RW,RH,RD,pal('#7A68B5','#5A4A95','#6E4426'));const C=room(g,x2,y1,RW,RH,RD,pal('#B5504A','#8A3A36','#7A5030'));
 /* A pepernotenbakkerij */
 bx(A,4.6,.9,1.2,M(0x5A3018),2.9,.45,-RD/2+.9);bx(A,4.7,.1,1.3,M(0xD9C9A8),2.9,.95,-RD/2+.9);for(let i=0;i<30;i++)sp(A,.07,M(0x9A5A2A,{roughness:.9}),1.4+rnd(0,1.2),1.04+Math.random()*.04,-RD/2+.7+rnd(-.2,.4),1,.7,1);for(let i=0;i<4;i++)bx(A,.9,.05,.5,M(0x8A8F98,{metalness:.6}),3.6+(i%2)*.02,1.05+i*.0,-RD/2+.7,.01).visible=i===0;
 const oven=bx(A,1.4,1.7,1,M(0x2A2A3A),4.7,.85,-RD/2+.9);bx(A,.9,.7,.04,EM(0xFF8A2A,2.2),4.7,.9,-RD/2+1.42);roomLight(A,4.7,1,-RD/2+1.8,0xff8a2a,12,4);
 frog(A,2.2,0,.5,{col:0x2FC468,mode:'wave',s:1.15,hat:'chef',ry:.3});frog(A,3.6,0,.7,{col:0x7EE0A0,mode:'idle',s:.85,hat:'chef',ry:-.3});lamp(A,2.9,RH-.5);
 const bowl=cy(A,.4,.3,.25,M(0xC6342E),1.2,1.0,-RD/2+1.3);for(let i=0;i<14;i++)sp(A,.06,M(0xB5703A),1.2+rnd(-.2,.2),1.18+rnd(0,.08),-RD/2+1.3+rnd(-.2,.2));
 /* B inpakken */
 table(B,2.9,0,.4,3.2,1.5,1.0);gift(B,2.2,1.05,.4,.8,0xFFC531,0xD0332E);gift(B,3.4,1.05,.3,.6,0x2B7DE9);gift(B,2.8,1.05,.7,.4,0xD0332E);for(let i=0;i<4;i++){const r=cy(B,.28,.28,.9,M([0xD0332E,0x2FC468,0xFFC531,0x7B5CE0][i],{roughness:.6}),.7+i*.38,2.4,-RD/2+.7);r.rotation.z=Math.PI/2}
 frog(B,1.3,0,.6,{col:0x2FC468,mode:'wave',s:1.15,ry:.5,hat:'mijter'});frog(B,4.6,0,.2,{col:0x59D68B,mode:'idle',s:.9,ry:-.6,scarf:0x2B7DE9});lamp(B,2.9,RH-.5);for(let i=0;i<6;i++)gift(B,.7+i*.5,0,1.5-(i%2)*.4,.35+(i%3)*.12,PCOLS(i),0xffffff,i);
 /* C chocoladeletters */
 table(C,2.9,0,.3,3.4,1.5,.95,0x8A5A2A);const letters=['T','K','S'],lc=['#B5502A','#8A4A2A','#C9843A'];for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.55,.55),new THREE.MeshBasicMaterial({map:signT(letters[i],64,64,'#00000000',lc[i],340),transparent:true,side:THREE.DoubleSide}));add(C,m,2.0+i*.8,1.35,.3)}
 for(let i=0;i<7;i++)sp(C,.09,M(0xFF8A1F,{roughness:.6}),3.7+rnd(-.2,.2),1.05+.04,.6+rnd(-.2,.2));for(let i=0;i<4;i++)cy(C,.28,.28,.03,M(0xF4EEE4),1.8+i*.7,1.0,.6);
 frog(C,1.3,0,.5,{col:0x2FC468,mode:'idle',s:1.1,ry:.6,scarf:0xD0332E});frog(C,4.6,0,.5,{col:0x7EE0A0,mode:'wave',s:.9,ry:-.5,hat:'mijter'});lamp(C,2.9,RH-.5);windowN(C,4.8,2.3,.9,1.2,RD,0xD0332E,1);
 /* verdieping 2 */
 const D=room(g,x0,y2,RW,RH,RD,pal('#5F8F82','#3F6A5E','#6E4426'));const E=room(g,x1,y2,RW,RH,RD,pal('#B07A44','#8A5A2A','#6E4426'));const F=room(g,x2,y2,RW,RH,RD,pal('#7A68B5','#5A4A95','#6E4426'));
 /* D slaapkamer */
 const bed=new THREE.Group();bx(bed,3.2,.5,1.8,M(0x8A5A32),0,.35,0);bx(bed,3.0,.34,1.6,M(0xF4EEE4,{roughness:.95}),0,.7,0,.1);bx(bed,2.0,.3,1.6,M(0xD0332E,{roughness:.95}),.5,.9,0,.1);bx(bed,.8,.28,.9,M(0xffffff,{roughness:.95}),-1.1,.95,0,.1);bx(bed,.15,1.3,1.9,M(0x6A3A1E),-1.7,.9,0);add(D,bed,2.7,.2,.2);frog(D,2.2,.55,.05,{col:0x59D68B,mode:'sleep',s:.55});windowN(D,4.6,2.3,1.1,1.3,RD,0x2B7DE9,3);lamp(D,2.7,RH-.5);shoe(D,1.0,.2,1.4,0xD0332E);carrot(D,1.3,.4,1.4);
 for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.PlaneGeometry(.3,.3),new THREE.MeshBasicMaterial({map:ctex(64,64,(c,w,h)=>{c.fillStyle='#fff';c.font='700 48px Nunito,sans-serif';c.textAlign='center';c.fillText('z',32,50)}),transparent:true,opacity:0,depthWrite:false}));add(D,t,2.8+i*.2,1.9,.5);gsap.to(t.position,{y:3.0,x:3.2+i*.2,duration:3,repeat:-1,delay:i,ease:'none'});gsap.to(t.material,{opacity:.9,duration:1.5,repeat:-1,yoyo:true,delay:i})}
 /* E woonkamer: schoenen bij haard */
 fireplace(E,2.2,.2,RD,1.0);for(let i=0;i<4;i++){shoe(E,.9+i*.4,.2,1.5,[0xD0332E,0x2B7DE9,0xFFC531,0x2FC468][i]);carrot(E,1.0+i*.4,.42,1.5);}const hay=cy(E,.3,.35,.2,M(0xD9B060),4.4,.3,1.2);for(let i=0;i<8;i++)bx(E,.03,.3,.03,M(0xD9B060),4.4+rnd(-.2,.2),.45,1.2+rnd(-.2,.2)).rotation.z=rnd(-.5,.5);
 frog(E,4.1,0,.2,{col:0x2FC468,mode:'wave',s:1.15,hat:'mijter',ry:-.4});lamp(E,4.7,RH-.5);
 /* F groot boek */
 const lect=new THREE.Group();bx(lect,.9,1.3,.8,M(0x5A3018),0,.65,0);const bk=bx(lect,1.1,.12,.8,M(0x8A1F2A),0,1.4,0,.03);bx(lect,.95,.06,.7,M(0xFFF6E0),0,1.47,0,.02);bx(lect,.95,.06,.7,M(0xFFF6E0),0,1.47,0,.02);glowSprite(lect,0,1.7,0,0xFFE6A0,2.2,.55);add(F,lect,2.9,.2,.2);gsap.to(lect.position,{y:.28,duration:2.5,yoyo:true,repeat:-1,ease:'sine.inOut'});
 shelf(F,.15,.2,1.2,2.8,RD,3,'books',5);frog(F,4.5,0,.5,{col:0x7EE0A0,mode:'read',s:1.0,ry:-.5,scarf:0xFFC531});lamp(F,3.6,RH-.5);
 /* zolder */
 const att=g.children.find(c=>c.userData&&c.userData.w===8.8);if(att){for(let i=0;i<9;i++)gift(att,1.5+(i%5)*.8+(i>4?.4:0),i>4?.62:0,.5+(i>4?-.3:.3),.55+(i%3)*.1,PCOLS(i),0xFFE9A8,i);const sack=sp(att,.7,M(0xB5842E,{roughness:1}),7.2,.7,.4,1,1.1,1);sack.castShadow=true;cone(att,.3,.4,M(0xB5842E),7.2,1.5,.4);frog(att,6.0,0,.6,{col:0x2FC468,mode:'wave',s:1.05,hat:'mijter',ry:-.2});fairy(att,new THREE.Vector3(.5,2.2,-1),new THREE.Vector3(8.3,2.2,-1),.5,14,[0xFFE29A,0xFF6B6B,0x7EC8FF,0x8EE6A8]);horse(att,1.6,0,-.6,.5)}
 chimney(g,W3*.3,top+1.6,1.0);chimney(g,W3*.72,top+1.2,.85);
 const rf=frog(g,W3*.3+1.3,top+2.2,0,{col:0x2FC468,mode:'wave',s:.8,hat:'mijter'});
 fairy(g,new THREE.Vector3(-.5,top+.25,RD/2+.7),new THREE.Vector3(W3+.5,top+.25,RD/2+.7),.35,30,[0xFFD34D,0xD0332E,0xffffff,0x2B7DE9]);
 /* buiten: paard, pakjes, boot */
 horse(world,-3.2,0,4.4,1.1);gift(world,-1.3,0,5.2,.7,0xFFC531,0xD0332E);gift(world,-.6,0,5.6,.5,0x2B7DE9);gift(world,-1.9,0,5.9,.45,0x2FC468);
 const bt=new THREE.Group();bx(bt,5.6,1.1,1.7,M(0x1F1B2A),0,.55,0,.2);bx(bt,5.6,.18,1.75,M(0xD0332E),0,1.12,0,.05);bx(bt,2.4,1.0,1.4,M(0xF4EEE4),-.6,1.7,0,.12);cy(bt,.28,.28,1.3,M(0xD0332E),.9,2.0,0);cy(bt,.3,.3,.18,mats.dark,.9,2.7,0);steam(bt,.9,2.9,0,5,3.4);for(let i=0;i<5;i++)bulb(bt,-2.4+i*1.2,1.3,.9,[0xFFD34D,0xD0332E,0xffffff,0x2B7DE9,0x2FC468][i],.06,3);frog(bt,-.8,1.2,0,{col:0x2FC468,mode:'wave',s:.7,hat:'mijter'});add(world,bt,W3+5,0,4.4);gsap.to(bt.position,{y:.12,duration:2.2,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(bt.rotation,{z:.03,duration:2.8,yoyo:true,repeat:-1,ease:'sine.inOut'});
 pine(world,-9,-5,1.2,true);pine(world,W3+10,-6,1.1,true);pine(world,W3+14,-13,1.4,false);pine(world,-13,-11,1.5,false);lampPost(world,-2.2,0,RD/2+3);lampPost(world,W3+2.2,0,RD/2+2.6);
 return {cx:W3/2,W3}}
/* ---------- huis 4: Oud en nieuw ---------- */
function buildNieuw(){const g=stage(),{W3,top}=shell(g);const x0=0,x1=RW+GAP,x2=2*(RW+GAP),y1=.15,y2=RH+GAP+.15;const pal=(w,d,f)=>({wall:w,dado:d,trim:0x2A2050,floor:f,i:26});
 const A=room(g,x0,y1,RW,RH,RD,pal('#B9803E','#8A5A2A','#6E4426'));const B=room(g,x1,y1,RW,RH,RD,pal('#4A3A8A','#2F2565','#2A2050'));const C=room(g,x2,y1,RW,RH,RD,pal('#5F8F82','#3F6A5E','#6E4426'));
 /* A oliebollenkeuken */
 bx(A,4.6,.9,1.2,M(0x5A3018),2.9,.45,-RD/2+.9);bx(A,4.7,.1,1.3,M(0xD9C9A8),2.9,.95,-RD/2+.9);const pan=cy(A,.45,.38,.35,M(0x2A2A3A,{metalness:.6,roughness:.4}),1.9,1.2,-RD/2+.9);steam(A,1.9,1.5,-RD/2+.9,4,.9);for(let i=0;i<5;i++)oliebol(A,3.4+(i%3)*.22,1.1+Math.floor(i/3)*.14,-RD/2+.9+(i%2)*.18,1.2);cy(A,.4,.4,.04,M(0xF4EEE4),3.6,1.02,-RD/2+.98);
 frog(A,2.8,0,.5,{col:0x2FC468,mode:'wave',s:1.15,hat:'chef',ry:.2});frog(A,4.6,0,.6,{col:0x7EE0A0,mode:'idle',s:.85,hat:'feest',ry:-.5});lamp(A,2.9,RH-.5);
 /* B feest met discobal */
 const ball=new THREE.Mesh(new THREE.SphereGeometry(.45,24,18),new THREE.MeshStandardMaterial({color:0xcccccc,metalness:1,roughness:.15,flatShading:true,emissive:0x444466}));add(B,ball,2.9,2.9,0);cy(B,.01,.01,.8,mats.dark,2.9,3.4,0);gsap.to(ball.rotation,{y:TAU,duration:6,repeat:-1,ease:'none'});
 for(let i=0;i<5;i++){const sl=glowSprite(B,1+i*.9,1.4,.3,[0xFF5A5A,0x6FD3FF,0xFFD34D,0x7DFF9A,0xFF8AD8][i],1.6,.45);gsap.to(sl.material,{opacity:.1,duration:.6+i*.15,yoyo:true,repeat:-1,ease:'sine.inOut'})}
 for(const [fx,c,hc] of [[1.4,0x2FC468,'feest'],[2.9,0x59D68B,'feest'],[4.4,0x7EE0A0,'feest']]){const fr=frog(B,fx,0,.5,{col:c,mode:'wave',s:1.05,hat:hc,ry:(fx-2.9)*-.1});gsap.to(fr.position,{y:.25,duration:.38,yoyo:true,repeat:-1,ease:'power1.out',delay:Math.random()*.4})}
 for(let i=0;i<6;i++){const b=sp(B,.28,M(PCOLS(i),{roughness:.25,metalness:.2}),.6+i*.85,2.2+(i%2)*.5,-1.2,1,1.2,1);cy(B,.005,.005,.9,mats.dark,.6+i*.85,1.5+(i%2)*.5,-1.2);gsap.to(b.position,{y:b.position.y+.25,duration:2+i*.2,yoyo:true,repeat:-1,ease:'sine.inOut'})}
 /* C eetkamer met glazen */
 table(C,2.9,0,.4,3.4,1.5,.95,0x8A5A2A);for(let i=0;i<5;i++){cy(C,.07,.05,.2,M(0xE8F2FF,{transparent:true,opacity:.6,roughness:.1}),1.7+i*.6,1.1,.4);cy(C,.06,.06,.1,M(0xFFD27A),1.7+i*.6,1.08,.4)}for(let i=0;i<4;i++)hatP(C,1.9+i*.8,1.12,.7,PCOLS(i+1),1.0);for(let i=0;i<5;i++)oliebol(C,3.6+(i%3)*.2,1.05+Math.floor(i/3)*.12,.3+(i%2)*.2,1);
 frog(C,1.2,0,.5,{col:0x2FC468,mode:'wave',s:1.1,ry:.6,hat:'feest'});frog(C,4.7,0,.4,{col:0x7EE0A0,mode:'idle',s:.9,ry:-.5,hat:'feest',scarf:0xFFC531});lamp(C,2.9,RH-.5);
 /* verdieping 2 */
 const D=room(g,x0,y2,RW,RH,RD,pal('#7A68B5','#5A4A95','#6E4426'));const E=room(g,x1,y2,RW,RH,RD,pal('#2F2565','#1F1848','#2A2050'));const F=room(g,x2,y2,RW,RH,RD,pal('#B07A44','#8A5A2A','#6E4426'));
 /* D spelletjes */
 table(D,2.9,0,.3,2.6,1.4,.8,0x6A3A1E);for(let i=0;i<5;i++)bx(D,.34,.03,.5,M(PCOLS(i)),2.0+i*.35,.86,.3,.01).rotation.y=i*.5;for(let i=0;i<3;i++)bx(D,.2,.2,.2,M(0xffffff),3.6+i*.25,.9,.5,.02).rotation.y=i;frog(D,1.3,0,.5,{col:0x2FC468,mode:'wave',s:1.1,ry:.5,hat:'feest'});frog(D,4.5,0,.4,{col:0x59D68B,mode:'idle',s:1.0,ry:-.5,hat:'feest'});lamp(D,2.9,RH-.5);windowN(D,4.8,2.4,.8,1.1,RD,0x7B5CE0,1);
 /* E aftelklok */
 const cd=new THREE.Mesh(new THREE.PlaneGeometry(3.6,1.2),new THREE.MeshBasicMaterial({}));const cc=document.createElement('canvas');cc.width=512;cc.height=170;const cg=cc.getContext('2d'),ct=new THREE.CanvasTexture(cc);ct.colorSpace=THREE.SRGBColorSpace;cd.material.map=ct;add(E,cd,2.9,2.4,-RD/2+.1);bx(E,3.8,1.4,.1,M(0x111018),2.9,2.4,-RD/2+.03,.04);let cdn=-1;ticks.push((t)=>{const s=59-Math.floor(t)%60;if(s===cdn)return;cdn=s;cg.fillStyle='#07060F';cg.fillRect(0,0,512,170);cg.fillStyle='#FFD34D';cg.font='800 128px "Baloo 2",Nunito,monospace';cg.textAlign='center';cg.textBaseline='middle';cg.fillText('00:'+String(s).padStart(2,'0'),256,92);ct.needsUpdate=true});glowSprite(E,2.9,2.4,-RD/2+.4,0xFFD34D,5,.3);
 for(const [fx,c] of [[1.2,0x2FC468],[2.3,0x7EE0A0],[3.5,0x59D68B],[4.6,0x2FC468]]){const fr=frog(E,fx,0,.7,{col:c,mode:'wave',s:.95,hat:'feest',ry:(fx-2.9)*-.12});gsap.to(fr.position,{y:.18,duration:.5+fx*.05,yoyo:true,repeat:-1,ease:'sine.inOut'})}lamp(E,1.2,RH-.5);lamp(E,4.6,RH-.5);
 /* F kijkkamer */
 windowN(F,2.9,2.4,2.4,1.9,RD,0x2F2565,2);armchair(F,1.0,.2,.8,0xB83A33,.4);armchair(F,4.2,.2,.8,0x2B6CB0,-.4);frog(F,1.0,.7,.8,{col:0x59D68B,mode:'idle',s:.6,ry:.4,hat:'feest'});frog(F,4.2,.7,.8,{col:0x2FC468,mode:'wave',s:.6,ry:-.4,hat:'feest'});mug(F,2.9,0.2,1.2,1.4);lamp(F,2.9,RH-.5);
 /* zolder: banner */
 const att=g.children.find(c=>c.userData&&c.userData.w===8.8);if(att){sign(att,4.4,1.7,-1.4,'Gelukkig 2027',6.2,1.2,'#1F1848','#FFD34D',78);const cn=cy(att,.2,.35,.9,M(0xD0332E),1.5,.45,.5);cn.rotation.z=-.5;for(let i=0;i<30;i++){const c=bx(att,.1,.02,.06,M(PCOLS(i),{emissive:PCOLS(i),emissiveIntensity:.3}),1.8,.9,.5,0);c.position.set(rnd(1.2,7.5),rnd(.4,2.0),rnd(-.8,.8));gsap.to(c.position,{y:.1,duration:rnd(3,6),delay:rnd(0,5),repeat:-1,ease:'none',onRepeat:()=>{c.position.y=2.2}});gsap.to(c.rotation,{x:6,z:4,duration:2,repeat:-1,ease:'none'})}frog(att,6.6,0,.6,{col:0x2FC468,mode:'wave',s:1.0,hat:'feest',ry:-.3});frog(att,2.8,0,.6,{col:0x7EE0A0,mode:'idle',s:.85,hat:'feest',ry:.3})}
 chimney(g,W3*.3,top+1.6,1.0);chimney(g,W3*.72,top+1.2,.85);
 fairy(g,new THREE.Vector3(-.5,top+.25,RD/2+.7),new THREE.Vector3(W3+.5,top+.25,RD/2+.7),.35,30,[0xFFD34D,0xFF5A5A,0x6FD3FF,0x7DFF9A,0xFF8AD8]);
 fireworks(W3/2);
 snowman(world,-3.2,0,4.6,1.2);const sn=world.children[world.children.length-1];hatP(sn,0,2.4,0,0xFF5A5A,2.2);
 for(let i=0;i<3;i++){const fr=frog(world,W3*.5-1+i*1.6,0,RD/2+4.2,{col:[0x2FC468,0x59D68B,0x7EE0A0][i],mode:'wave',s:1.1,hat:'feest',ry:-.1});const sk=cy(fr,.01,.01,.5,mats.dark,.5,1.0,.2);glowSprite(fr,.5,1.3,.2,0xFFE08A,.9,.9).userData.k=1}
 pine(world,-9,-5,1.2,true);pine(world,W3+9,-5,1.1,true);pine(world,W3+13,-13,1.4,false);pine(world,-13,-11,1.5,false);lampPost(world,-2.2,0,RD/2+3);lampPost(world,W3+2.2,0,RD/2+2.6);
 return {cx:W3/2,W3}}

/* ---------- opbouw ---------- */
const info=IDS[which][1]();
const cx=info.cx;const look=new THREE.Vector3(cx,6.6,0);
const post=new EffectComposer(renderer);post.addPass(new RenderPass(scene,camera));const bloom=new UnrealBloomPass(new THREE.Vector2(512,512),.62,.7,.82);post.addPass(bloom);post.addPass(new OutputPass());
function size(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);post.setSize(w,h);camera.aspect=w/h;const need=Math.max(26,(info.W3+16)/camera.aspect*.62);camera.userData.dist=Math.max(31,need*1.04);camera.updateProjectionMatrix()}
addEventListener('resize',size);size();
const intro={k:rm?1:0};if(!rm)gsap.to(intro,{k:1,duration:4.5,ease:'power2.out'});
let T0=performance.now(),last=T0;
const MAN=/manual/.test(location.search);if(MAN){T0=0;last=0}
function loop(now){if(!MAN)requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-T0)/1000;
 const d=camera.userData.dist*(1.25-.25*intro.k),swayX=rm?0:Math.sin(t*.12)*1.6,swayY=rm?0:Math.sin(t*.17)*.5;camera.position.set(cx+swayX,look.y+1.5+swayY+(1-intro.k)*3,d*.97+ (1-intro.k)*6);camera.lookAt(look.x+swayX*.3,look.y-.3,0);
 for(const f of ticks)f(t,dt);
 for(const o of lights){const fl=1+.07*Math.sin(t*3+o.ph)+.04*Math.sin(t*7.3+o.ph*2);o.l.intensity=o.base*fl}
 for(const b of twink){const v=.55+.45*Math.sin(t*b.spd+b.ph);b.m.emissiveIntensity=b.base*(.5+v);b.g.material.opacity=.25+.45*v}
 for(const f of flames){if(f.l){f.l.intensity=f.base*(.85+.15*Math.sin(t*9+Math.sin(t*3)*2)+.06*Math.sin(t*23));continue}const k=.85+.18*Math.sin(t*11+f.ph*2)+.08*Math.sin(t*27+f.ph);f.s.scale.set(f.w*(.9+.15*Math.sin(t*8+f.ph)),f.h*k,1)}
 for(const s of smokes){const u=(t*s.sp+s.ph)%1;s.s.position.y=s.y0+u*s.h;s.s.position.x=s.x0+Math.sin(u*5+s.ph*7)*.12*u;s.s.scale.setScalar(.2+u*.7);s.s.material.opacity=Math.sin(u*Math.PI)*.35}
 post.render()}
if(MAN){gsap.ticker.lagSmoothing(0);gsap.globalTimeline.pause();window.__frame=(ms)=>{gsap.globalTimeline.time(ms/1000,false);loop(ms)}}else requestAnimationFrame(loop);
window.__huis={title:IDS[which][0],ready:true};
document.getElementById('veil')?.classList.add('gone');
