import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {BokehPass} from 'three/addons/postprocessing/BokehPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {build as buildFrog,toon as ktoon} from './kikker.js';
const gsap=window.gsap,rm=matchMedia('(prefers-reduced-motion: reduce)').matches,TAU=Math.PI*2;
const IDS={atelier:['Het Kerstatelier',buildAtelier],kikkerhuis:['Het Kikkerhuis',buildKikker],sinterklaas:['Het Sinterklaashuis',buildSint],nieuwjaar:['Oud en nieuw',buildNieuw],dorp:['Het Kerstdorp',buildDorp],haard:['Bij de open haard',buildHaard],slee:['De slee van de Kerstman',buildSlee],sneeuwpoppen:['De sneeuwpoppenfamilie',buildPoppen],noorderlicht:['Het noorderlicht',buildLicht]};IDS.nacht=IDS.noorderlicht;const hid=(location.hash||'#atelier').slice(1);if(!window.WebGL2RenderingContext&&/^(dorp|haard|slee|sneeuwpoppen|nacht)$/.test(hid)){location.replace('../bord/#'+hid)}const which=IDS[hid]?hid:'atelier';
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
let seed=7;const sr=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
document.title=IDS[which][0]+' | Digibord Toetskikker';
/* ---------- renderer ---------- */
const cv=document.getElementById('gl'),renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
const LS=(()=>{try{return localStorage.getItem('tk_licht')}catch(e){return null}})();
let tier=(/licht/.test(location.search)||LS==='1')?2:0;
const PR=()=>Math.min(tier>1?1:2,devicePixelRatio||1);
renderer.setPixelRatio(PR());renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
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
const GR=ctex(256,256,(g,w,h)=>{const d=g.createImageData(w,h);for(let i=0;i<w*h;i++){const v=90+sr()*165|0;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=255}g.putImageData(d,0,0)},[4,4]);
const M=(c,o={})=>{const p=Object.assign({color:c,roughness:.75,metalness:0},o);
 if(p.fabric){const col=new THREE.Color(c);p.sheen=1;p.sheenRoughness=.65;p.sheenColor=col.clone().lerp(new THREE.Color(1,1,1),.55);delete p.fabric;if(!p.bumpMap){p.bumpMap=p.map||GR;p.bumpScale=p.map?1.6:1.1}return new THREE.MeshPhysicalMaterial(p)}
 if(p.map&&!p.bumpMap){p.bumpMap=p.map;p.bumpScale=1.5}else if(!p.map&&!p.bumpMap&&!p.transparent){p.bumpMap=GR;p.bumpScale=.3}
 return new THREE.MeshStandardMaterial(p)};
const SK=(c=0xF1C8A3)=>new THREE.MeshPhysicalMaterial({color:c,roughness:.52,sheen:.6,sheenRoughness:.5,sheenColor:new THREE.Color(0xff9a80),emissive:new THREE.Color(0x4a1608),emissiveIntensity:.2,bumpMap:GR,bumpScale:.08,clearcoat:.12,clearcoatRoughness:.4});
const hexs=c=>'#'+new THREE.Color(c).getHexString();
function knitT(base,rep){return ctex(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const px=x*16,py=y*16;g.strokeStyle='rgba(0,0,0,.30)';g.lineWidth=2.6;g.beginPath();g.moveTo(px+2,py+2);g.lineTo(px+8,py+14);g.lineTo(px+14,py+2);g.stroke();g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1.6;g.beginPath();g.moveTo(px+3,py+1);g.lineTo(px+8,py+12);g.lineTo(px+13,py+1);g.stroke()}},rep||[2,2])}
function stripeT(a,b,rep){return ctex(64,64,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);g.fillStyle=b;for(let i=0;i<4;i++)g.fillRect(0,i*16+8,w,8)},rep||[1,1])}
function frogT(){return ctex(256,256,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);for(let i=0;i<110;i++){g.fillStyle='rgba(20,90,40,'+(.07+sr()*.16)+')';g.beginPath();g.arc(sr()*w,sr()*h,2+sr()*10,0,TAU);g.fill()}for(let i=0;i<70;i++){g.fillStyle='rgba(255,255,255,'+(.15+sr()*.2)+')';g.beginPath();g.arc(sr()*w,sr()*h,1+sr()*2.6,0,TAU);g.fill()}},[1,1])}
function smokeT(){return ctex(128,128,(g,w,h)=>{for(let i=0;i<46;i++){const x=w/2+(sr()-.5)*w*.55,y=h/2+(sr()-.5)*h*.55,r=12+sr()*26,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.2)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)}g.globalCompositeOperation='destination-in';const m=g.createRadialGradient(w/2,h/2,w*.12,w/2,h/2,w/2);m.addColorStop(0,'#fff');m.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=m;g.fillRect(0,0,w,h)})}
T.smoke=smokeT();
function envMap(){const pm=new THREE.PMREMGenerator(renderer),es=new THREE.Scene(),c=ctex(8,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#16246f');gr.addColorStop(.55,'#4b5a9c');gr.addColorStop(1,'#caa070');g.fillStyle=gr;g.fillRect(0,0,w,h)});es.add(new THREE.Mesh(new THREE.SphereGeometry(10,24,16),new THREE.MeshBasicMaterial({map:c,side:THREE.BackSide})));const t=pm.fromScene(es,.04).texture;pm.dispose();return t}
scene.environment=envMap();scene.environmentIntensity=.32;
const EM=(c,i=2)=>new THREE.MeshStandardMaterial({color:0x222222,emissive:c,emissiveIntensity:i,roughness:.5});
const mats={skin:M(0xF1C8A3,{roughness:.6}),dark:M(0x2A1A10),white:M(0xF7FBFF,{roughness:.9}),red:M(0xC6342E),green:M(0x1E7A4A),gold:M(0xD9A441,{metalness:.6,roughness:.35})};
/* ---------- bouwhulp ---------- */
const add=(p,o,x=0,y=0,z=0)=>{o.position.set(x,y,z);p.add(o);return o};
const bx=(p,w,h,d,m,x,y,z,r=0.02)=>{const o=new THREE.Mesh(r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2,h/2,d/2)):new THREE.BoxGeometry(w,h,d),m);o.castShadow=true;o.receiveShadow=true;return add(p,o,x,y,z)};
const cy=(p,rt,rb,h,m,x,y,z,seg=16)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),m);o.castShadow=true;o.receiveShadow=true;return add(p,o,x,y,z)};
const sp=(p,r,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,20,16),m);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;return add(p,o,x,y,z)};
const cone=(p,r,h,m,x,y,z,seg=16)=>{const o=new THREE.Mesh(new THREE.ConeGeometry(r,h,seg),m);o.castShadow=true;o.receiveShadow=true;return add(p,o,x,y,z)};
const cap=(p,r,l,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.CapsuleGeometry(r,l,6,12),m);o.castShadow=true;o.receiveShadow=true;return add(p,o,x,y,z)};
const lights=[],twink=[],flames=[],smokes=[],ticks=[],shadowLights=[];
function roomLight(p,x,y,z,c=0xffb261,i=26,d=9){if(tier<1&&i>=20&&i<=30&&d>=6)i*=1.7;const l=new THREE.PointLight(c,i,d,2);l.position.set(x,y,z);p.add(l);lights.push({l,base:i,ph:Math.random()*6});return l}
function glowSprite(p,x,y,z,c,s,o=.6){const m=new THREE.SpriteMaterial({map:T.glow,color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false});const sp2=new THREE.Sprite(m);sp2.scale.set(s,s,1);return add(p,sp2,x,y,z)}
function bulb(p,x,y,z,c,r=.05,i=3){const o=new THREE.Mesh(new THREE.SphereGeometry(r,12,10),EM(c,i));add(p,o,x,y,z);const g=glowSprite(p,x,y,z,c,r*9,.5);twink.push({m:o.material,g,base:i,ph:Math.random()*6,spd:rnd(1.5,3.2)});return o}
function fairy(p,a,b,sag,n,cols){const pts=[];for(let i=0;i<=12;i++){const u=i/12;pts.push(new THREE.Vector3(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u-Math.sin(u*Math.PI)*sag,a.z+(b.z-a.z)*u))}const cur=new THREE.CatmullRomCurve3(pts);add(p,new THREE.Mesh(new THREE.TubeGeometry(cur,24,.012,5),mats.dark));for(let i=0;i<n;i++){const q=cur.getPoint((i+.5)/n);bulb(p,q.x,q.y-.05,q.z,cols[i%cols.length],.045,3)}}
function steam(p,x,y,z,n=3,s=.5){for(let i=0;i<n;i++){const m=new THREE.SpriteMaterial({map:T.smoke,rotation:rnd(0,TAU),color:0xdfe6ff,transparent:true,opacity:.0,depthWrite:false});const sp2=new THREE.Sprite(m);sp2.scale.set(.2,.2,1);add(p,sp2,x,y,z);smokes.push({s:sp2,x0:x,y0:y,h:s,ph:i/n,sp:rnd(.12,.2)})}}
/* ---------- kamer ---------- */
function room(g,x,y,w,h,D,o){const r=new THREE.Group();r.position.set(x,y,0);g.add(r);
 const wt=woodT(o.wall,'40,20,5',[Math.max(1,w/1.6),1],true);const back=new THREE.Mesh(new THREE.PlaneGeometry(w,h),M(0xffffff,{map:wt,roughness:.9}));back.position.set(w/2,h/2,-D/2);back.receiveShadow=true;r.add(back);
 const wain=new THREE.Mesh(new THREE.PlaneGeometry(w,h*.3),M(0xffffff,{map:woodT(o.dado,'30,10,0',[Math.max(1,w/1.2),1],true),roughness:.85}));wain.position.set(w/2,h*.15+.12,-D/2+.01);r.add(wain);bx(r,w,.05,.04,M(o.trim),w/2,h*.3+.12,-D/2+.03,.01);bx(r,w,.14,.05,M(o.trim),w/2,.19,-D/2+.03,.01);
 const fl=bx(r,w,.22,D,M(0xffffff,{map:woodT(o.floor,'30,12,0',[w/1.6,D/1.4],false),roughness:.7}),w/2,.0,0,.0);fl.position.y=0;
 bx(r,w,.2,D,M(o.trim),w/2,h,0,.01);bx(r,.18,h,D,M(o.trim),0,h/2,0,.01);bx(r,.18,h,D,M(o.trim),w,h/2,0,.01);
 for(let i=1;i<3;i++)bx(r,w,.14,.14,M(o.trim),w/2,h-.2,-D/2+i*D/3,.02);
 const l=roomLight(r,w/2,h-.5,D*.15,o.light||0xffb261,o.i||28,w*1.5);if(tier<1){l.castShadow=true;l.shadow.mapSize.set(512,512);l.shadow.bias=-.0025;l.shadow.normalBias=.03;l.shadow.camera.near=.3;shadowLights.push(l)}
 dress(r,w,h,D,o);r.userData={w,h,D};return r}
function lamp(p,x,y,s=1){add(p,new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,.4*s),mats.dark),x,y+.2*s,0);const sh=new THREE.Mesh(new THREE.ConeGeometry(.22*s,.2*s,20,1,true),M(0xE9B04A,{side:THREE.DoubleSide,emissive:0x8a5a10,emissiveIntensity:.6}));add(p,sh,x,y-.05*s,0);bulb(p,x,y-.08*s,0,0xFFE2A0,.07*s,4)}
function windowN(p,x,y,w,h,D,curt,sd=0){const g=new THREE.Group();add(p,g,x,y,-D/2+.04);const pane=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:T.night[sd%3]}));pane.position.z=.0;g.add(pane);const f=M(0xF3ECE0,{roughness:.6});bx(g,w+.16,.1,.1,f,0,h/2,.03,.02);bx(g,w+.16,.1,.1,f,0,-h/2,.03,.02);bx(g,.1,h,.1,f,-w/2,0,.03,.02);bx(g,.1,h,.1,f,w/2,0,.03,.02);bx(g,.05,h,.06,f,0,0,.03,.01);bx(g,w,.05,.06,f,0,0,.03,.01);bx(g,w+.35,.1,.28,f,0,-h/2-.1,.14,.03);bx(g,w+.2,.07,.22,M(0xFFFFFF,{emissive:0x8899bb,emissiveIntensity:.25}),0,-h/2-.04,.14,.03);
 if(curt){const cm=M(curt,{roughness:.95});for(const s of [-1,1]){const c=bx(g,w*.28,h*1.12,.12,cm,s*(w*.5-w*.1),.0,.14,.04);for(let k=0;k<3;k++)bx(g,.015,h*1.1,.13,M(0x000000,{transparent:true,opacity:.18}),s*(w*.5-w*.2)+k*s*.12*(s>0?-1:1)*-1,0,.2,0)}bx(g,w+.5,.05,.05,mats.gold,0,h*.6,.2,.01)}
 const sn=sp(g,.04,mats.white,0,0,0);sn.visible=false;const flakes=[];for(let i=0;i<12;i++){const fm=new THREE.Mesh(new THREE.CircleGeometry(.025,6),new THREE.MeshBasicMaterial({color:0xffffff}));fm.position.set(rnd(-w/2,w/2),rnd(-h/2,h/2),.01);g.add(fm);flakes.push({m:fm,v:rnd(.1,.3),x0:fm.position.x,ph:Math.random()*6,h})}ticks.push((t,dt)=>{for(const f of flakes){f.m.position.y-=f.v*dt;if(f.m.position.y<-f.h/2)f.m.position.y=f.h/2;f.m.position.x=f.x0+Math.sin(t*.8+f.ph)*.05}});return g}
function gift(p,x,y,z,s,c,rb=0xFFE9A8,ry=0){const g=new THREE.Group();bx(g,s,s*.8,s,M(c,{roughness:.55}),0,s*.4,0,.015);bx(g,s*.18,s*.82,s*1.02,M(rb,{roughness:.4,metalness:.2}),0,s*.4,0,.005);bx(g,s*1.02,s*.82,s*.18,M(rb,{roughness:.4,metalness:.2}),0,s*.4,0,.005);const b1=sp(g,s*.14,M(rb),-s*.12,s*.88,0,1.2,.6,.6),b2=sp(g,s*.14,M(rb),s*.12,s*.88,0,1.2,.6,.6);b1.rotation.z=.5;b2.rotation.z=-.5;g.rotation.y=ry;return add(p,g,x,y,z)}
function shelf(p,x,y,w,h,D,rows,kind,sd=0){const g=new THREE.Group();add(p,g,x,y,-D/2+.35);const wd=M(0x6A3A1E,{roughness:.8});bx(g,w,h,.08,M(0x2A140A),w/2,h/2,-.18,.01);bx(g,.08,h,.7,wd,0,h/2,0,.01);bx(g,.08,h,.7,wd,w,h/2,0,.01);for(let r=0;r<=rows;r++)bx(g,w,.07,.7,wd,w/2,r*h/rows,0,.01);const rh=h/rows;for(let r=0;r<rows;r++){if(kind==='books'){let xx=.12;let i=0;while(xx<w-.2){const bw=.07+sr()*.07,bh=rh*(.6+sr()*.3);bx(g,bw,bh,.4,M(pick([0xB8322E,0x2B6CB0,0x2F8F5B,0xE0A82E,0x7B4FB8,0xC96A2B,0x2A7F86]),{roughness:.7}),xx+bw/2,r*rh+.04+bh/2,.0,.008);xx+=bw+.01;i++}}else{const n=Math.floor(w/.45);for(let i=0;i<n;i++){const s=.28+sr()*.1;gift(g,.3+i*(w-.4)/n+.1,r*rh+.035,0,s,pick([0xC6342E,0x2F8F5B,0xE0A82E,0x2B6CB0,0x7B4FB8]),pick([0xFFE9A8,0xffffff]),sr()*.5-.25)}}}return g}

function fireMesh(p,x,y,z,w,h){const geo=new THREE.PlaneGeometry(1,1);geo.translate(0,.5,0);const m=new THREE.Mesh(geo,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},ph:{value:Math.random()*9}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 v;uniform float t,ph;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
void main(){float x=(v.x-.5)*2.,y=v.y;float nz=fb(vec2(x*2.2,y*3.-t*1.8+ph))+.5*fb(vec2(x*4.,y*5.-t*3.+ph*2.));float w=(1.-y)*.85+.12;float b=smoothstep(w+.12,w-.3,abs(x+(nz-.6)*.55*y))*smoothstep(1.,.12,y);float k=clamp(b*(1.15-y*.7)*(.5+nz*1.0),0.,1.);vec3 c=mix(vec3(.5,.04,0.),vec3(1.,.34,.02),smoothstep(0.,.45,k));c=mix(c,vec3(1.,.78,.28),smoothstep(.4,.8,k));c=mix(c,vec3(1.,.96,.8),smoothstep(.75,1.,k));gl_FragColor=vec4(c*1.5,k);}`}));m.position.set(x,y,z);m.scale.set(w,h,1);m.renderOrder=3;p.add(m);return m}
function sparks(p,x,y,z,w,s){const N=36,g=new THREE.BufferGeometry(),a=new Float32Array(N*3),ph=[];for(let i=0;i<N;i++)ph.push([Math.random(),rnd(.15,.4),rnd(-1,1)]);g.setAttribute('position',new THREE.BufferAttribute(a,3));const pts=new THREE.Points(g,new THREE.PointsMaterial({map:T.glow,color:0xffa24a,size:.09*s,transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending}));p.add(pts);ticks.push((t)=>{for(let i=0;i<N;i++){const u=(t*ph[i][1]+ph[i][0])%1;a[i*3]=x+ph[i][2]*w*.4+Math.sin(u*9+i)*.12*u;a[i*3+1]=y+u*1.9*s;a[i*3+2]=z}g.attributes.position.needsUpdate=true})}
function fireplace(p,x,y,D,s=1){const g=new THREE.Group();add(p,g,x,y,-D/2+.55);const br=M(0xffffff,{map:brickT([1.5,1.2]),roughness:.9});bx(g,.5*s,2.1*s,.9,br,-.9*s,1.05*s,0,.02);bx(g,.5*s,2.1*s,.9,br,.9*s,1.05*s,0,.02);bx(g,2.3*s,.6*s,.9,br,0,1.85*s,0,.02);bx(g,2.3*s,.3*s,.9,br,0,.15*s,0,.02);bx(g,1.3*s,1.4*s,.12,M(0x120806),0,1.0*s,-.4,.01);bx(g,2.8*s,.16*s,1.15,M(0x8A5A32,{roughness:.6}),0,2.25*s,.06,.03);
 cy(g,.13*s,.13*s,1.0*s,M(0x4A2A14),-.2*s,.34*s,.0).rotation.z=Math.PI/2;cy(g,.12*s,.12*s,.9*s,M(0x3A2010),.2*s,.34*s,.1).rotation.z=Math.PI/2;
 for(let i=0;i<4;i++){const f=fireMesh(g,(i-1.5)*.26*s,.32*s,.1+i*.02,.8*s,1.25*s);flames.push({s:f,ph:i*1.3,w:.8*s,h:1.25*s})}
 sparks(g,0,.4*s,.15,.9*s,s);
 const l=roomLight(g,0,.9*s,.7,0xff8a30,30,7);flames.push({l,base:30});
 const cols=[0xE53935,0x2FC468,0xFFC531];for(let i=0;i<3;i++){const st=new THREE.Group();add(g,st,(-.9+i*.9)*s,2.15*s,.45);bx(st,.22,.1,.12,mats.white,0,0,0,.03);const bd=bx(st,.18,.5,.1,M(cols[i]),0,-.3,0,.04);bx(st,.22,.18,.1,M(cols[i]),.05,-.5,0,.05);gsap.to(st.rotation,{z:.06,duration:2+i*.4,yoyo:true,repeat:-1,ease:'sine.inOut'})}
 const pts=[];for(let i=0;i<=10;i++){const u=i/10;pts.push(new THREE.Vector3(-1.5*s+3*s*u,2.45*s-Math.sin(u*Math.PI)*.18*s,.55))}const cur=new THREE.CatmullRomCurve3(pts);add(g,new THREE.Mesh(new THREE.TubeGeometry(cur,30,.07,6),M(0x1F8A4C,{roughness:.9})));for(let i=0;i<9;i++){const q=cur.getPoint((i+.5)/9);bulb(g,q.x,q.y-.1,q.z+.05,[0xFFE29A,0xFF6B6B,0x7EC8FF][i%3],.05,3)}return g}
function armchair(p,x,y,z,c,rot=0){const g=new THREE.Group();const m=M(c,{roughness:.95}),m2=M(new THREE.Color(c).multiplyScalar(.8).getHex(),{roughness:.95});bx(g,1.3,.5,1.1,m,0,.4,0,.12);bx(g,1.3,1.1,.3,m,0,1.0,-.45,.14);bx(g,.28,.8,1.1,m2,-.62,.7,0,.1);bx(g,.28,.8,1.1,m2,.62,.7,0,.1);bx(g,.9,.2,.8,M(new THREE.Color(c).multiplyScalar(1.15).getHex(),{roughness:.95}),0,.7,.1,.08);for(const s of [-1,1])for(const t of [-1,1])bx(g,.08,.2,.08,mats.dark,s*.55,.1,t*.42);g.rotation.y=rot;return add(p,g,x,y,z)}
function cat(p,x,y,z){const g=new THREE.Group();const m=M(0xE8903A,{roughness:.95});const b=sp(g,.34,m,0,.2,0,1.3,.7,.9);sp(g,.18,m,.38,.28,0,1,1,1);cone(g,.07,.14,m,.33,.46,.07).rotation.z=.1;cone(g,.07,.14,m,.33,.46,-.07);const tail=new THREE.Group();add(g,tail,-.4,.15,0);cy(tail,.04,.03,.55,m,-.2,.1,0).rotation.z=Math.PI/2.6;gsap.to(tail.rotation,{y:.5,duration:1.4,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(b.scale,{y:.76,duration:1.8,yoyo:true,repeat:-1,ease:'sine.inOut'});return add(p,g,x,y,z)}
function clock(p,x,y,D){const g=new THREE.Group();add(p,g,x,y,-D/2+.45);bx(g,.75,2.6,.5,M(0x5A3018,{roughness:.6}),0,1.3,0,.06);bx(g,.9,.18,.6,M(0x6A3A1E),0,2.7,0,.04);const face=new THREE.Mesh(new THREE.CircleGeometry(.28,32),new THREE.MeshStandardMaterial({map:ctex(128,128,(c,w,h)=>{c.fillStyle='#F7EBD2';c.fillRect(0,0,w,h);c.strokeStyle='#3A2010';c.lineWidth=3;for(let i=0;i<12;i++){const a=i*TAU/12;c.beginPath();c.moveTo(w/2+Math.sin(a)*w*.38,h/2-Math.cos(a)*h*.38);c.lineTo(w/2+Math.sin(a)*w*.46,h/2-Math.cos(a)*h*.46);c.stroke()}}),roughness:.5}));add(g,face,0,2.05,.26);const hh=new THREE.Group();add(g,hh,0,2.05,.28);const hm=bx(hh,.025,.18,.01,mats.dark,0,.09,0,0),hr=bx(hh,.03,.12,.01,mats.dark,0,.06,0,0);ticks.push((t)=>{hm.parent.rotation.z=0;hm.rotation.z=0});const mh=new THREE.Group();add(g,mh,0,2.05,.29);const mn=bx(mh,.02,.22,.01,mats.dark,0,.11,0,0);ticks.push((t)=>{const d=new Date();mh.rotation.z=-d.getMinutes()/60*TAU;hh.rotation.z=-((d.getHours()%12)+d.getMinutes()/60)/12*TAU});const pend=new THREE.Group();add(g,pend,0,1.5,.26);bx(pend,.02,.7,.02,mats.gold,0,-.35,0,0);cy(pend,.1,.1,.04,mats.gold,0,-.72,0).rotation.x=Math.PI/2;gsap.fromTo(pend.rotation,{z:-.3},{z:.3,duration:1,yoyo:true,repeat:-1,ease:'sine.inOut'});return g}
function table(p,x,y,z,w,d,h=.9,c=0x6A3A1E){const g=new THREE.Group();bx(g,w,.1,d,M(c,{map:woodT('#9A5F2E','40,20,5',[2,1],false),roughness:.6}),0,h,0,.03);for(const s of [-1,1])for(const t of [-1,1])bx(g,.12,h,.12,M(0x4A2412),s*(w/2-.15),h/2,t*(d/2-.15),.03);return add(p,g,x,y,z)}
function mug(p,x,y,z,s=1){const g=new THREE.Group();cy(g,.1*s,.08*s,.16*s,M(0xF4EEE4,{roughness:.4}),0,.08*s,0);cy(g,.085*s,.085*s,.01,M(0x6A3A1E),0,.155*s,0);const t=new THREE.Mesh(new THREE.TorusGeometry(.05*s,.014*s,8,14,Math.PI),M(0xF4EEE4));t.position.set(.1*s,.08*s,0);t.rotation.z=-Math.PI/2;g.add(t);add(p,g,x,y,z);steam(p,x,y+.2*s,z,3,.6);return g}
function eyeball(p,x,y,z,r,iris,slit){const g=new THREE.Group();add(p,g,x,y,z);sp(g,r,new THREE.MeshPhysicalMaterial({color:0xFAFAF5,roughness:.15,clearcoat:1,clearcoatRoughness:.05}),0,0,0);const ir=new THREE.Mesh(new THREE.SphereGeometry(r*.66,16,12),new THREE.MeshPhysicalMaterial({color:iris,roughness:.25,clearcoat:1}));ir.scale.set(1,1,.35);ir.position.z=r*.78;g.add(ir);const pu=new THREE.Mesh(new THREE.SphereGeometry(r*.33,12,10),new THREE.MeshBasicMaterial({color:0x07060a}));pu.scale.set(slit?.55:1,slit?1.7:1,.3);pu.position.z=r*.95;g.add(pu);const gl=new THREE.Mesh(new THREE.SphereGeometry(r*.15,8,6),new THREE.MeshBasicMaterial({color:0xffffff}));gl.position.set(-r*.27,r*.3,r*1.0);g.add(gl);const g2=gl.clone();g2.scale.setScalar(.5);g2.position.set(r*.25,-r*.22,r*1.0);g.add(g2);return g}
const FUR=()=>M(0xFFFFFF,{roughness:1,fabric:true,bumpScale:2.2});
function furRing(p,x,y,z,R,n,r,rot=Math.PI/2){const m=FUR();for(let i=0;i<n;i++){const a=i/n*TAU;const o=sp(p,r,m,x+Math.cos(a)*R,y,z+Math.sin(a)*R,1,.8,1)}}
function elf(p,x,y,z,o){const g=new THREE.Group();const bh=hexs(o.body),hh=hexs(o.hat);const b=M(0xffffff,{map:knitT(bh,[2,2]),roughness:.95,fabric:true}),h=M(0xffffff,{map:knitT(hh,[2,2]),roughness:.95,fabric:true});const s=o.s||1;const skin=SK(o.skin||0xF1C8A3),boot=M(0x2A1608,{roughness:.35,metalness:.05});
 const stock=M(0xffffff,{map:stripeT('#F7F7F2',hh,[1,2]),roughness:.9,fabric:true});
 const legs=[cap(g,.07,.2,stock,-.09,.26,0),cap(g,.07,.2,stock,.09,.26,0)];
 for(const s2 of [-1,1]){bx(g,.17,.12,.26,boot,s2*.09,.07,.05,.05);sp(g,.06,boot,s2*.09,.1,.16,1,.8,1);bx(g,.17,.025,.27,M(0x120804),s2*.09,.012,.05,.01)}
 const torso=cap(g,.2,.3,b,0,.62,0);bx(g,.44,.07,.32,M(0x2A1608,{roughness:.4}),0,.55,0,.02);bx(g,.09,.09,.34,mats.gold,0,.55,0,.01);
 furRing(g,0,.9,0,.12,12,.048);
 const head=new THREE.Group();add(head.parent||g,head,0,1.02,0);g.add(head);sp(head,.2,skin,0,0,0);
 const ear=SK(o.skin||0xF1C8A3);for(const s2 of [-1,1]){const e=cone(head,.05,.2,ear,s2*.22,.02,0);e.rotation.z=s2*-(Math.PI/2+.4);const ei=cone(head,.03,.15,M(0xE98A7A,{roughness:.6}),s2*.215,.02,.012);ei.rotation.z=s2*-(Math.PI/2+.4)}
 const eyes=[eyeball(head,-.075,.035,.163,.036,o.iris||0x3A7A4A),eyeball(head,.075,.035,.163,.036,o.iris||0x3A7A4A)];
 const hair=M(o.hair||0x7A4A22,{roughness:.8,fabric:true});for(const s2 of [-1,1]){bx(head,.075,.014,.014,hair,s2*.075,.095,.17,.006).rotation.z=s2*-.12}
 sp(head,.038,SK(0xF0A98E),0,-.01,.2,1,.9,.9);sp(head,.04,M(0xFF8A8A,{transparent:true,opacity:.4}),-.125,-.035,.15,1,.6,.4);sp(head,.04,M(0xFF8A8A,{transparent:true,opacity:.4}),.125,-.035,.15,1,.6,.4);
 const sm=new THREE.Mesh(new THREE.TorusGeometry(.058,.009,6,14,Math.PI),M(0x93382A,{roughness:.4}));sm.position.set(0,-.045,.185);sm.rotation.z=Math.PI;head.add(sm);sp(head,.012,M(0xFFF8F0,{roughness:.2}),-.05,-.075,.19);sp(head,.012,M(0xFFF8F0,{roughness:.2}),.05,-.075,.19);
 sp(head,.19,hair,0,.06,-.07,1,1,1);for(let i=0;i<6;i++)sp(head,.045,hair,-.12+i*.048,.125,.165,1,.7,.7);for(const s2 of [-1,1])sp(head,.07,hair,s2*.18,-.0,-.02,.7,1.2,.9);
 const hat=new THREE.Group();add(head,hat,0,.14,0);const hc=cone(hat,.21,.5,h,0,.22,0,20);hc.rotation.z=.15;furRing(hat,0,.0,0,.2,14,.05);const pom=sp(hat,.065,FUR(),.07,.48,0);gsap.to(hat.rotation,{z:-.12,duration:1.6+Math.random(),yoyo:true,repeat:-1,ease:'sine.inOut'});
 const arms=[];for(const s2 of [-1,1]){const a=new THREE.Group();add(g,a,s2*.23,.8,0);cap(a,.052,.22,b,0,-.14,0);sp(a,.062,FUR(),0,-.28,0,1,.7,1);const hand=sp(a,.056,skin,0,-.33,0);sp(a,.022,skin,s2*.045,-.32,.03);arms.push(a)}
 if(o.mode==='hammer'){const hm=new THREE.Group();add(arms[1],hm,0,-.3,.05);cy(hm,.015,.015,.28,M(0x5A3A20),0,.1,0);bx(hm,.14,.07,.07,M(0x8A8F98,{metalness:.8,roughness:.3}),0,.24,0,.01);arms[1].rotation.x=-.4;gsap.to(arms[1].rotation,{x:-1.5,duration:.35,yoyo:true,repeat:-1,ease:'power1.in',repeatDelay:.25})}
 else if(o.mode==='wave'){arms[1].rotation.z=-2.6;gsap.to(arms[1].rotation,{z:-3.0,duration:.5,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(arms[0].rotation,{z:.1,duration:2,yoyo:true,repeat:-1,ease:'sine.inOut'})}
 else if(o.mode==='read'){arms[0].rotation.x=-1.2;arms[1].rotation.x=-1.2;bx(g,.34,.04,.26,M(0xE53935),0,.72,.28,.01).rotation.x=-.4;bx(g,.3,.03,.22,M(0xF7EFD8,{roughness:.9}),0,.745,.28,.005).rotation.x=-.4}
 else{gsap.to(arms[0].rotation,{z:.08,duration:2+Math.random(),yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(arms[1].rotation,{z:-.08,duration:2.4,yoyo:true,repeat:-1,ease:'sine.inOut'})}
 gsap.to(torso.position,{y:.64,duration:1.2+Math.random()*.5,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(head.rotation,{z:.07,duration:2+Math.random(),yoyo:true,repeat:-1,ease:'sine.inOut'});
 const look=()=>{if(rm)return;gsap.to(head.rotation,{y:rnd(-.35,.35),duration:rnd(.6,1.2),ease:'sine.inOut'});for(const e of eyes)gsap.to(e.rotation,{y:rnd(-.2,.2),x:rnd(-.1,.1),duration:.3});gsap.delayedCall(rnd(2,5),look)};gsap.delayedCall(rnd(1,3),look);
 const blink=()=>{if(rm)return;gsap.to(eyes.map(e=>e.scale),{y:.08,duration:.07,yoyo:true,repeat:1});gsap.delayedCall(rnd(2,6),blink)};gsap.delayedCall(rnd(1,4),blink);
 g.scale.setScalar(s);g.rotation.y=o.ry||0;return add(p,g,x,y,z)}
const FT=frogT();
const FG=(c,r=.38)=>new THREE.MeshPhysicalMaterial({color:c,map:FT,roughness:r,clearcoat:.8,clearcoatRoughness:.22,sheen:.3,sheenColor:new THREE.Color(0xCFF8D6),bumpMap:FT,bumpScale:.9,emissive:new THREE.Color(0x0a3a18),emissiveIntensity:.18});
function frog(p,x,y,z,o){const g=new THREE.Group();const c=FG(o.col||0x2FC468),d=FG(0x1E9C55,.45);const s=o.s||1;
 const body=sp(g,.34,c,0,.42,0,1,1.05,.95);const belly=sp(g,.24,FG(0xDDF5D8,.5),0,.36,.17,1,1.05,.6);const throat=sp(g,.095,FG(0xE8F8D0,.5),0,.45,.22,1.2,.8,.7);gsap.to(throat.scale,{x:1.45,y:1.0,z:.95,duration:.7,yoyo:true,repeat:-1,ease:'sine.inOut'});
 const eyes=[];for(const s2 of [-1,1]){sp(g,.13,c,s2*.17,.84,.06);const lid=sp(g,.135,d,s2*.17,.88,.07,1,.55,1);const eb=eyeball(g,s2*.17,.86,.13,.1,0xE8B923,true);eyes.push(eb)}
 const mouth=new THREE.Mesh(new THREE.TorusGeometry(.12,.012,6,14,Math.PI),M(0x16301f,{roughness:.4}));mouth.position.set(0,.6,.3);mouth.rotation.z=Math.PI;g.add(mouth);
 for(const s2 of [-1,1])sp(g,.012,mats.dark,s2*.045,.7,.3);
 sp(g,.045,M(0xFF8AA8,{transparent:true,opacity:.5}),-.24,.58,.26,1,.6,.4);sp(g,.045,M(0xFF8AA8,{transparent:true,opacity:.5}),.24,.58,.26,1,.6,.4);
 for(const s2 of [-1,1]){sp(g,.14,d,s2*.2,.05,.2,1.3,.4,1.4);for(let i=-1;i<=1;i++)sp(g,.028,d,s2*.2+i*.07,.05,.38)}
 const arms=[];for(const s2 of [-1,1]){const a=new THREE.Group();add(g,a,s2*.3,.5,.05);cap(a,.05,.2,c,s2*.04,-.14,.02);for(let i=-1;i<=1;i++)sp(a,.022,d,s2*.04+i*.03,-.33,.03);arms.push(a)}
 if(o.mode==='wave'){arms[1].rotation.z=-2.5;gsap.to(arms[1].rotation,{z:-2.9,duration:.5,yoyo:true,repeat:-1,ease:'sine.inOut'})}else if(o.mode==='sleep'){}else{gsap.to(arms[0].rotation,{z:.08,duration:2,yoyo:true,repeat:-1,ease:'sine.inOut'})}
 if(o.scarf){const sm2=M(0xffffff,{map:knitT(hexs(o.scarf),[4,1]),roughness:.95,fabric:true});const sc=new THREE.Mesh(new THREE.TorusGeometry(.26,.06,10,24),sm2);sc.position.set(0,.62,.02);sc.rotation.x=Math.PI/2;g.add(sc);bx(g,.1,.3,.06,sm2,.14,.46,.28,.02)}
 const sanM=()=>M(0xffffff,{map:knitT('#c8302a',[2,2]),roughness:.95,fabric:true});
 if(o.hat==='santa'){const hc=cone(g,.19,.45,sanM(),0,1.12,.04,20);hc.rotation.z=.18;furRing(g,0,.97,.05,.19,14,.05);const pom=sp(g,.065,FUR(),.14,1.28,.04);gsap.to(pom.position,{x:.1,duration:1.4,yoyo:true,repeat:-1,ease:'sine.inOut'})}
 else if(o.hat==='chef'){cy(g,.17,.15,.2,M(0xffffff,{fabric:true}),0,1.04,.05);sp(g,.17,M(0xffffff,{fabric:true}),0,1.2,.05,1,.7,1)}else if(o.hat==='mijter'){mijterH(g,0,.98,.05,1.2);sp(g,.2,mats.white,0,.47,.2,1,.9,.5)}else if(o.hat==='feest'){const c2=pick([0xFF5A5A,0x2B7DE9,0xFFC531,0xFF8AD8]);const h2=cone(g,.14,.4,M(c2,{roughness:.5}),0,1.15,.05);sp(g,.04,mats.white,0,1.37,.05);h2.rotation.z=.12}
 gsap.to(body.scale,{y:o.mode==='sleep'?1.0:1.09,duration:o.mode==='sleep'?2.4:1.4+Math.random()*.4,yoyo:true,repeat:-1,ease:'sine.inOut'});
 if(o.mode!=='sleep'){const blink=()=>{gsap.to(eyes.map(e=>e.scale),{y:.08,duration:.07,yoyo:true,repeat:1});gsap.delayedCall(rnd(2,6),blink)};gsap.delayedCall(rnd(1,4),blink);const look=()=>{for(const e of eyes)gsap.to(e.rotation,{y:rnd(-.25,.25),x:rnd(-.1,.15),duration:.35});gsap.delayedCall(rnd(2,5),look)};gsap.delayedCall(rnd(1,3),look)}else{eyes.forEach(e=>e.scale.y=.08)}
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
const SNM=()=>new THREE.MeshPhysicalMaterial({color:0xF2F7FF,roughness:.88,sheen:.7,sheenRoughness:.4,sheenColor:new THREE.Color(0x9fc4ff),bumpMap:GR,bumpScale:.5,emissive:new THREE.Color(0x1a2a50),emissiveIntensity:.08});
function snowman(p,x,y,z,s,o={}){const g=new THREE.Group();const m=SNM();const coal=M(0x0A0A0E,{roughness:.25,metalness:.1});
 sp(g,.58,m,0,.5,0,1,.92,1);sp(g,.42,m,0,1.27,0,1,.95,1);const hd=new THREE.Group();add(g,hd,0,1.88,0);sp(hd,.3,m,0,0,0);
 for(const s2 of [-1,1]){sp(hd,.034,coal,s2*.1,.08,.26);sp(hd,.01,mats.white,s2*.1-.01,.095,.29)}
 for(let i=0;i<7;i++){const a=(i/6-.5)*1.5;sp(hd,.016,coal,Math.sin(a)*.2,-.07-Math.cos(a*2)*.05+.03,Math.cos(a)*.2+.06)}
 const n=cone(hd,.05,.34,M(0xFF8A1F,{roughness:.55}),0,-.02,.38);n.rotation.x=Math.PI/2;for(let i=0;i<3;i++){const rg=new THREE.Mesh(new THREE.TorusGeometry(.035-i*.007,.004,5,10),M(0xD9660F));rg.position.set(0,-.02,.27+i*.07);hd.add(rg)}
 const sc=new THREE.Mesh(new THREE.TorusGeometry(.3,.085,10,24),M(0xffffff,{map:knitT(hexs(o.scarf||0xC6342E),[5,1]),fabric:true,roughness:.95}));sc.position.set(0,1.55,0);sc.rotation.x=Math.PI/2;g.add(sc);const tail=bx(g,.12,.4,.07,sc.material,.18,1.32,.3,.03);gsap.to(tail.rotation,{z:.18,duration:1.6,yoyo:true,repeat:-1,ease:'sine.inOut'});
 const hat=new THREE.Group();add(hd,hat,0,.26,0);cy(hat,.2,.2,.3,M(0x15151C,{roughness:.5}),0,.15,0,24);cy(hat,.36,.36,.04,M(0x15151C,{roughness:.5}),0,0,0,28);cy(hat,.205,.205,.07,M(o.band||0xC6342E,{roughness:.6}),0,.06,0,24);hat.rotation.z=.08;
 for(let i=0;i<3;i++)sp(g,.04,coal,0,1.45-i*.2,.4-i*.015);
 for(const s2 of [-1,1]){const a=new THREE.Group();add(g,a,s2*.36,1.4,0);const st=cy(a,.016,.012,.85,M(0x5A3A20,{roughness:1}),s2*.4,.1,0);st.rotation.z=s2*-.95;for(let k=0;k<2;k++){const tw=cy(a,.01,.006,.25,M(0x5A3A20,{roughness:1}),s2*(.55+k*.2),.28+k*.12,0);tw.rotation.z=s2*-(.2-k*.35)}gsap.to(a.rotation,{z:s2*.1,duration:2+Math.random(),yoyo:true,repeat:-1,ease:'sine.inOut'})}
 gsap.to(hd.rotation,{z:.07,duration:2.2+Math.random(),yoyo:true,repeat:-1,ease:'sine.inOut'});g.scale.setScalar(s);return add(p,g,x,y,z)}
function pine(p,x,z,s,lit){const g=new THREE.Group();cy(g,.15*s,.2*s,.8*s,M(0x4A2E1F),0,.4*s,0);for(let i=0;i<6;i++){const r=(1.3-i*.17)*s,h=1.3*s,yy=(.7+i*.8)*s;const c=cone(g,r,h,M(0x0C3B30,{roughness:1}),0,yy+h*.3,0,10);const sn=cone(g,r*.78,h*.55,M(0xE8F0FF,{roughness:1}),0,yy+h*.42,0,10);sn.scale.set(1,1,1)}if(lit)for(let i=0;i<14;i++){const v=sr(),a=sr()*TAU,rad=(1.1-v*.95)*s*.8,yy=(.8+v*4.4)*s;bulb(g,Math.cos(a)*rad,yy,Math.sin(a)*rad,pick([0xFFD34D,0xFF6B6B,0x7EC8FF,0x8EE6A8]),.07*s,2.5)}return add(p,g,x,0,z)}
function lampPost(p,x,y,z){const g=new THREE.Group();cy(g,.05,.07,3,M(0x1F1B2A),0,1.5,0);bx(g,.4,.08,.4,M(0x1F1B2A),0,3.05,0);bx(g,.28,.34,.28,EM(0xFFD27A,2.2),0,3.25,0,.04);cone(g,.28,.2,M(0x1F1B2A),0,3.55,0,4).rotation.y=Math.PI/4;glowSprite(g,0,3.25,0,0xFFB85A,3.2,.5);roomLight(g,0,3.2,.3,0xffb861,14,8);return add(p,g,x,y,z)}
/* ---------- wereld ---------- */
const world=new THREE.Group();scene.add(world);
const amb=new THREE.HemisphereLight(0x7f8fe0,0x3a2a48,.85);scene.add(amb);
const moon=new THREE.DirectionalLight(0x9fb4ff,.9);moon.position.set(-14,22,16);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);Object.assign(moon.shadow.camera,{left:-24,right:24,top:20,bottom:-10,near:1,far:70});moon.shadow.bias=-.0006;scene.add(moon);
function sky(){const c=ctex(16,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#070d2e');gr.addColorStop(.55,'#1d2a6b');gr.addColorStop(.85,'#53489a');gr.addColorStop(1,'#9a86c4');g.fillStyle=gr;g.fillRect(0,0,w,h)});const m=new THREE.Mesh(new THREE.SphereGeometry(90,16,16),new THREE.MeshBasicMaterial({map:c,side:THREE.BackSide,fog:false}));scene.add(m);
 const sg=new THREE.BufferGeometry(),n=500,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const a=Math.random()*TAU,e=Math.random()*1.2+.05,r=85;pos[i*3]=Math.cos(a)*Math.cos(e)*r;pos[i*3+1]=Math.sin(e)*r*.9;pos[i*3+2]=-Math.abs(Math.sin(a))*Math.cos(e)*r-5}sg.setAttribute('position',new THREE.BufferAttribute(pos,3));const st=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:.5,sizeAttenuation:true,transparent:true,opacity:.9,fog:false}));scene.add(st);gsap.to(st.material,{opacity:.4,duration:2.2,yoyo:true,repeat:-1,ease:'sine.inOut'});
 const mo=new THREE.Mesh(new THREE.SphereGeometry(3,32,24),new THREE.MeshBasicMaterial({color:0xFFF1C4,fog:false}));mo.position.set(-30,32,-60);scene.add(mo);const gs=glowSprite(scene,-30,32,-60,0xBFD0FF,34,.55);gs.material.fog=false}
sky();
const ground=new THREE.Mesh(new THREE.PlaneGeometry(160,80),M(0xffffff,{map:snowT([30,15]),roughness:.95}));ground.rotation.x=-Math.PI/2;ground.position.set(8.6,-.12,-6);ground.receiveShadow=true;scene.add(ground);
for(let i=0;i<26;i++){const m=sp(scene,rnd(1.5,4.5),M(0xEEF4FF,{roughness:1}),rnd(-30,46),-.5,rnd(-22,-6),1,rnd(.14,.3),rnd(.8,1.4));m.castShadow=false;m.receiveShadow=true}
function hills(){for(let i=0;i<6;i++){const m=sp(scene,rnd(12,22),M(i%2?0xDCE6FA:0xC9D7F2,{roughness:1,fog:true}),-40+i*20,-8,-38-i%2*6,1,.55,.8);m.castShadow=false}}
hills();
function snowfall(n,size,zr,op,vr,xr=[-18,36]){const g=new THREE.BufferGeometry(),p=new Float32Array(n*3),v=new Float32Array(n);for(let i=0;i<n;i++){p[i*3]=rnd(xr[0],xr[1]);p[i*3+1]=rnd(-1,22);p[i*3+2]=rnd(zr[0],zr[1]);v[i]=rnd(vr[0],vr[1])}g.setAttribute('position',new THREE.BufferAttribute(p,3));const pts=new THREE.Points(g,new THREE.PointsMaterial({map:T.flake,size,transparent:true,depthWrite:false,opacity:op,sizeAttenuation:true}));scene.add(pts);const wd=rnd(.4,.8);ticks.push((t,dt)=>{const a=pts.geometry.attributes.position.array;for(let i=0;i<n;i++){a[i*3+1]-=v[i]*dt;a[i*3]+=Math.sin(t*wd+i)*.005+.2*dt*wd;if(a[i*3+1]<-.1){a[i*3+1]=22;a[i*3]=rnd(xr[0],xr[1])}}pts.geometry.attributes.position.needsUpdate=true});return pts}
T.flake=ctex(32,32,(g2,w,h)=>{const gr=g2.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'#fff');gr.addColorStop(.5,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,0)');g2.fillStyle=gr;g2.fillRect(0,0,w,h)});
function atmos(bx0,bx1,top,inRoom){
 if(rm)return;if(inRoom){const N=380,g=new THREE.BufferGeometry(),a=new Float32Array(N*3),ph=[];for(let i=0;i<N;i++){a[i*3]=rnd(-12,12);a[i*3+1]=rnd(.5,10);a[i*3+2]=rnd(-3,5);ph.push([rnd(0,6),rnd(.05,.2)])}g.setAttribute('position',new THREE.BufferAttribute(a,3));scene.add(new THREE.Points(g,new THREE.PointsMaterial({map:T.glow,color:0xFFD9A0,size:.09,transparent:true,opacity:.6,depthWrite:false,blending:THREE.AdditiveBlending})));ticks.push((t)=>{for(let i=0;i<N;i++){a[i*3]+=Math.sin(t*.3+ph[i][0])*.002;a[i*3+1]+=ph[i][1]*.004*Math.sin(t*.5+ph[i][0])}g.attributes.position.needsUpdate=true});return}
 snowfall(1500,.14,[-12,10],.85,[.5,1.1]);snowfall(700,.24,[6,16],.8,[.8,1.4]);snowfall(70,.9,[16,26],.4,[1,1.8]);
 /* mist laag */
 if(tier<2)for(let i=0;i<10;i++){const m=new THREE.SpriteMaterial({map:T.smoke,color:0x9fb0e6,transparent:true,opacity:.1,depthWrite:false});const s2=new THREE.Sprite(m);const w=rnd(16,26);s2.scale.set(w,w*.32,1);s2.position.set(rnd(bx0-14,bx1+14),rnd(.6,2.2),rnd(-9,8));scene.add(s2);const v=rnd(.15,.35)*(i%2?1:-1);ticks.push((t,dt)=>{s2.position.x+=v*dt;if(s2.position.x>bx1+22)s2.position.x=bx0-22;if(s2.position.x<bx0-22)s2.position.x=bx1+22;m.opacity=.075+.04*Math.sin(t*.2+i)})}
 /* stofdeeltjes in het licht */
 if(top){const N=260,g=new THREE.BufferGeometry(),a=new Float32Array(N*3),ph=[];for(let i=0;i<N;i++){a[i*3]=rnd(bx0,bx1);a[i*3+1]=rnd(.3,top+2);a[i*3+2]=rnd(-1.5,3);ph.push([rnd(0,6),rnd(.05,.2)])}g.setAttribute('position',new THREE.BufferAttribute(a,3));const pts=new THREE.Points(g,new THREE.PointsMaterial({map:T.glow,color:0xFFD9A0,size:.07,transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(pts);ticks.push((t)=>{for(let i=0;i<N;i++){a[i*3]+=Math.sin(t*.3+ph[i][0])*.0015;a[i*3+1]+=ph[i][1]*.003*Math.sin(t*.5+ph[i][0])}g.attributes.position.needsUpdate=true})}
 /* glinsterende sneeuw */
 {const N=700,g=new THREE.BufferGeometry(),a=new Float32Array(N*3),ph=new Float32Array(N);for(let i=0;i<N;i++){a[i*3]=rnd(bx0-16,bx1+16);a[i*3+1]=.03;a[i*3+2]=rnd(-12,12);ph[i]=rnd(0,100)}g.setAttribute('position',new THREE.BufferAttribute(a,3));g.setAttribute('ph',new THREE.BufferAttribute(ph,1));const sm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},px:{value:PR()}},vertexShader:'attribute float ph;uniform float t,px;varying float k;void main(){k=pow(max(0.,sin(t*(1.+fract(ph)*2.)+ph*7.)),12.);vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=(2.+k*9.)*px;}',fragmentShader:'varying float k;void main(){vec2 c=gl_PointCoord-.5;float d=length(c);float a=smoothstep(.5,0.,d)*k;gl_FragColor=vec4(vec3(.8,.9,1.)*a*1.6,a);}'});const pts=new THREE.Points(g,sm);scene.add(pts);ticks.push((t)=>{sm.uniforms.t.value=t})}
 /* sneeuwbanken voor het huis */
 for(let i=0;i<16;i++){const m=sp(scene,rnd(.6,1.5),M(0xEEF4FF,{roughness:1,map:T.snow}),rnd(bx0,bx1),-.1,rnd(top?2.6:4,top?4.2:7),1,.28,.8);m.castShadow=false}
}
/* ---------- Toetskikker-mascotte (zelfde figuur als in de app) ---------- */
function mfrog(p,x,y,z,o){const f=buildFrog({color:'#'+new THREE.Color(o.col||0x2FC468).getHexString(),acc:o.hat==='santa'?'kerstmuts':o.hat==='pet'?'pet':undefined});const r=f.root;r.scale.setScalar((o.s||1)*.8);r.rotation.y=o.ry||0;const seen=new Set();r.traverse(m=>{if(!m.isMesh)return;m.castShadow=true;m.receiveShadow=true;const mt=m.material;if(seen.has(mt))return;seen.add(mt);if(mt.isMeshToonMaterial){mt.emissive=mt.color.clone().multiplyScalar(.5);mt.emissiveIntensity=1}else if(mt.isMeshBasicMaterial&&mt.color.r>.95&&mt.color.g>.95&&mt.color.b>.95&&!mt.transparent){mt.color.multiplyScalar(.8)}});add(p,r,x,y,z);
 if(o.scarf){const sc=new THREE.Mesh(new THREE.TorusGeometry(.74,.12,12,36),ktoon(o.scarf));sc.rotation.x=Math.PI/2;sc.position.set(0,.4,.0);sc.scale.set(1.12,.95,1);f.body.add(sc);const tl=new THREE.Mesh(new THREE.CapsuleGeometry(.1,.34,6,10),ktoon(o.scarf));tl.position.set(.38,.18,.72);tl.rotation.z=.18;f.body.add(tl)}
 if(o.hat==='chef'){const h=new THREE.Group();h.position.set(0,.78,-.04);f.head.add(h);const wm=ktoon('#FFFFFF');const a=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.3,28),wm);a.position.y=.12;h.add(a);const b=new THREE.Mesh(new THREE.SphereGeometry(.4,24,16),wm);b.position.y=.42;b.scale.set(1,.8,1);h.add(b)}
 f.head.rotation.y=o.ry?-o.ry*.5:0;
 ticks.push(t=>f.update(t+(o.ph||rnd(0,9))*0));
 if(o.mode==='sleep'){f.lids.forEach(l=>l.rotation.x=2.4);f.head.rotation.z=.22;return f}
 const act=()=>{if(!r.parent)return;const q=Math.random();if(o.mode==='wave'&&q<.45)f.wave();else if(q<.3)f.blink(q<.08);else if(q<.55)f.happy();else if(q<.75)f.hop(.35);else f.kwaak();gsap.delayedCall(2.6+Math.random()*3.6,act)};gsap.delayedCall(rnd(.4,3),act);return f}
/* ---------- extra detail: behang, vlaggetjes, sneeuwvlokken, tapijt, hek ---------- */
function starPath(g,cx,cy,R){g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?R*.45:R;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}g.closePath();g.fill()}
function paperT(rep){const k=Math.floor(sr()*3);return ctex(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='rgba(255,232,180,.26)';g.strokeStyle='rgba(255,232,180,.26)';g.lineWidth=2.4;
 for(let y=0;y<4;y++)for(let x=0;x<4;x++){const cx=x*64+(y%2?32:0)+16,cy=y*64+32;
  if(k===0){g.beginPath();g.moveTo(cx,cy-11);g.lineTo(cx+8,cy);g.lineTo(cx,cy+11);g.lineTo(cx-8,cy);g.closePath();g.fill()}
  else if(k===1)starPath(g,cx,cy,10);
  else{g.beginPath();g.arc(cx,cy,4,0,TAU);g.fill();for(let a=0;a<6;a++){g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a*TAU/6)*13,cy+Math.sin(a*TAU/6)*13);g.stroke()}}}},rep)}
function rugT(a,b){return ctex(256,128,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);g.strokeStyle=b;g.lineWidth=9;g.strokeRect(10,10,w-20,h-20);g.lineWidth=3;g.strokeRect(27,27,w-54,h-54);g.fillStyle=b;for(let i=0;i<5;i++){const x=w*(i+.5)/5;g.beginPath();g.moveTo(x,h/2-20);g.lineTo(x+15,h/2);g.lineTo(x,h/2+20);g.lineTo(x-15,h/2);g.closePath();g.fill()}g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<5;i++){g.beginPath();g.arc(w*(i+.5)/5,h/2,3,0,TAU);g.fill()}})}
function flakeT(){return ctex(128,128,(g,w,h)=>{g.translate(w/2,h/2);g.strokeStyle='#fff';g.lineCap='round';for(let a=0;a<6;a++){g.save();g.rotate(a*TAU/6);g.lineWidth=5;g.beginPath();g.moveTo(0,0);g.lineTo(0,-54);g.stroke();g.lineWidth=3.5;for(const d of [20,36]){g.beginPath();g.moveTo(0,-d);g.lineTo(-13,-d-12);g.moveTo(0,-d);g.lineTo(13,-d-12);g.stroke()}g.restore()}})}
T.flake=flakeT();
function bunting(p,x1,x2,y,z,sag,n,cols){const pts=[];for(let i=0;i<=16;i++){const u=i/16;pts.push(new THREE.Vector3(x1+(x2-x1)*u,y-Math.sin(u*Math.PI)*sag,z))}const cur=new THREE.CatmullRomCurve3(pts);add(p,new THREE.Mesh(new THREE.TubeGeometry(cur,24,.012,4),mats.dark));
 const sh=new THREE.Shape();sh.moveTo(-.12,0);sh.lineTo(.12,0);sh.lineTo(0,-.28);sh.closePath();const im=new THREE.InstancedMesh(new THREE.ShapeGeometry(sh),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9,side:THREE.DoubleSide}),n);const dm=new THREE.Object3D(),cc=new THREE.Color();
 for(let i=0;i<n;i++){const u=(i+.5)/n,q=cur.getPoint(u),tg=cur.getTangent(u);dm.position.copy(q);dm.rotation.set(0,0,Math.atan2(tg.y,tg.x));dm.updateMatrix();im.setMatrixAt(i,dm.matrix);im.setColorAt(i,cc.setHex(cols[i%cols.length]))}p.add(im)}
function hangFlakes(p,w,h,n,z0){for(let i=0;i<n;i++){const x=.6+(w-1.2)*(i+.5)/n+(sr()-.5)*.3,len=.25+sr()*.45,s=.3+sr()*.16;const g=new THREE.Group();add(p,g,x,h-.28,z0+(sr()-.5)*1.0);cy(g,.004,.004,len,mats.dark,0,-len/2,0,4);const f=new THREE.Mesh(new THREE.PlaneGeometry(s,s),new THREE.MeshBasicMaterial({map:T.flake,transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide,fog:false}));add(g,f,0,-len-s/2,0);g.rotation.y=-.6;gsap.to(g.rotation,{y:.6,duration:rnd(2.5,4.5),yoyo:true,repeat:-1,ease:'sine.inOut',delay:rnd(0,3)})}}
function dress(r,w,h,D,o){
 const pap=new THREE.Mesh(new THREE.PlaneGeometry(w,h*.62),M(0xffffff,{map:paperT([Math.max(1,w/1.7),1.5]),transparent:true,depthWrite:false,roughness:1,bumpScale:0}));pap.position.set(w/2,h*.31+h*.3+.1,-D/2+.014);r.add(pap);
 bx(r,w,.12,.12,M(o.trim),w/2,h-.36,-D/2+.08,.02);bx(r,w,.05,.2,M(o.trim),w/2,h-.44,-D/2+.1,.01);
 bunting(r,.45,w-.45,h-.6,-D/2+.16,.3,Math.round(w*2.2),pick([[0xD0332E,0xFFC531,0x2FC468,0x2B7DE9],[0xFFC531,0xF7FBFF,0xD0332E],[0x7B5CE0,0xFFC531,0x2FC468,0xFF6B9A]]));
 hangFlakes(r,w,h,w>7?6:3,.3);
 if(o.rug!==false){const pr=pick([['#8E2B2B','#F2D58A'],['#2B5D8E','#F2D58A'],['#2F7A52','#F7E9C8'],['#7B3F8E','#F2D58A']]);const rg=new THREE.Mesh(new THREE.PlaneGeometry(w*.5,D*.36),M(0xffffff,{map:rugT(pr[0],pr[1]),roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fabric:true}));rg.rotation.x=-Math.PI/2;rg.position.set(w*.5,.117,D*.2);rg.receiveShadow=true;r.add(rg)}}
function fence(p,x1,x2,z,n){const wd=M(0x6A3A1E,{roughness:.9});const posts=new THREE.InstancedMesh(new RoundedBoxGeometry(.18,1.0,.18,2,.03),wd,n+1),caps=new THREE.InstancedMesh(new THREE.SphereGeometry(.2,12,8),M(0xF4F8FF,{roughness:1}),n+1),dm=new THREE.Object3D();for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n;dm.rotation.set(0,0,0);dm.scale.set(1,1,1);dm.position.set(x,.5,z);dm.updateMatrix();posts.setMatrixAt(i,dm.matrix);dm.position.set(x,1.07,z);dm.scale.set(1,.5,1);dm.updateMatrix();caps.setMatrixAt(i,dm.matrix)}posts.castShadow=true;p.add(posts,caps);bx(p,x2-x1,.1,.08,wd,(x1+x2)/2,.76,z,.02);bx(p,x2-x1,.1,.08,wd,(x1+x2)/2,.4,z,.02);fairy(p,new THREE.Vector3(x1,1.0,z+.12),new THREE.Vector3(x2,1.0,z+.12),.3,Math.round((x2-x1)*.8),[0xFFE29A,0xFF6B6B,0x7EC8FF,0x8EE6A8])}
function stool(p,x,z){const g=new THREE.Group();cy(g,.32,.28,.5,M(0x7A4A24,{roughness:.8}),0,.25,0);const s=sp(g,.38,M(0xF4F8FF,{roughness:1}),0,.55,0,1,.4,1);s.castShadow=false;return add(p,g,x,0,z)}
function sled(p,x,z,ry){const g=new THREE.Group();const wd=M(0x9A3A2E,{roughness:.7});bx(g,1.6,.1,.7,wd,0,.42,0,.03);for(const s of [-1,1]){bx(g,1.9,.06,.06,M(0x2A2A32,{metalness:.6,roughness:.4}),0,.12,s*.32,.01);bx(g,.06,.3,.06,mats.dark,.6,.27,s*.32,.01);bx(g,.06,.3,.06,mats.dark,-.6,.27,s*.32,.01)}gift(g,-.3,.47,0,.4,0x2FC468,0xFFE9A8);gift(g,.3,.47,.05,.32,0xFFC531,0xD0332E,.4);g.rotation.y=ry;return add(p,g,x,0,z)}
function logs(p,x,z){const g=new THREE.Group();const lm=M(0x5A3418,{roughness:.9}),ce=M(0xC9A070);for(let r=0;r<3;r++)for(let i=0;i<3-r;i++){const pz=(i-(2-r)/2)*.3;cy(g,.14,.14,1.1,lm,0,.15+r*.26,pz).rotation.z=Math.PI/2;cy(g,.1,.1,.02,ce,.56,.15+r*.26,pz).rotation.z=Math.PI/2}const sn=sp(g,.55,M(0xF4F8FF,{roughness:1}),0,.8,0,1.1,.2,.5);sn.castShadow=false;return add(p,g,x,0,z)}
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
 const D=room(g,x0,y2,RW,RH,RD,{...pal('#B07A44','#8A5A2A',0x5A2E1A,'#6E4426'),rug:false});const E=room(g,x1,y2,RW,RH,RD,pal('#5F8F82','#3F6A5E',0x4A2A18,'#6E4426'));const F=room(g,x2,y2,RW,RH,RD,pal('#B07A44','#8A5A2A',0x5A2E1A,'#6E4426'));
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
 {const dm=M(0xffffff,{map:woodT('#B5733A','50,20,0',[1,1],true),roughness:.8}),fr=M(0x3A1E0E,{roughness:.9});for(const sx of [-1,1]){bx(stal,1.2,2.3,.1,dm,sx*.65,1.2,1.13,.02);const b1=bx(stal,1.5,.1,.06,fr,sx*.65,1.2,1.2,.01);b1.rotation.z=.9;const b2=bx(stal,1.5,.1,.06,fr,sx*.65,1.2,1.2,.01);b2.rotation.z=-.9}bx(stal,2.6,.14,.14,fr,0,2.4,1.2,.02);bx(stal,.14,2.4,.14,fr,-1.32,1.2,1.2,.02);bx(stal,.14,2.4,.14,fr,1.32,1.2,1.2,.02);
  const wr=new THREE.Mesh(new THREE.TorusGeometry(.38,.1,10,24),M(0x1E7A4A,{roughness:.9}));wr.position.set(0,2.15,1.28);stal.add(wr);const bow=sp(stal,.11,M(0xD0332E),0,1.78,1.3,1.4,.8,.5);for(let i=0;i<7;i++)sp(stal,.04,EM(0xFFD27A,2.4),Math.cos(i*.9)*.38,2.15+Math.sin(i*.9)*.38,1.34);
  const hm=M(0xE0BE5A,{roughness:1,map:stripeT('#E0BE5A','#B8913A',[2,1])});for(let i=0;i<3;i++)bx(stal,1.1,.62,.62,hm,2.05+i*.0,.31+i*.62,1.6-i*.02+(i%2)*.1,.05).rotation.y=(i-1)*.12;bx(stal,1.1,.62,.62,hm,3.25,.31,1.7,.05).rotation.y=.2;
  glowSprite(stal,0,1.6,1.4,0xFFB45A,5,.35)}
 const deer=new THREE.Group();const dm=M(0x8A5A32,{roughness:1});sp(deer,.7,dm,0,.9,0,1.3,.8,.7);sp(deer,.3,dm,1.0,1.3,0);for(const s of [-1,1]){const an=cy(deer,.04,.04,.7,M(0xD9B07A),1.0+s*.1,1.8,s*.15);an.rotation.z=s*.4}sp(deer,.09,EM(0xD0332E,3),1.28,1.28,0);for(const x2 of [-.6,.6])for(const z2 of [-.3,.3])cy(deer,.07,.07,.6,dm,x2,.3,z2);add(stal,deer,.1,0,.1);gsap.to(deer.position,{y:.05,duration:2,yoyo:true,repeat:-1,ease:'sine.inOut'});
 tree(world,W3+3.4,0,3.4,1.0,5);pine(world,-10.5,-5,1.2,true);pine(world,W3+8,-4,1.1,true);pine(world,W3+11,-12,1.4,false);pine(world,-14,-10,1.5,false);pine(world,W3+6,-14,1.0,false);
 lampPost(world,-2.2,0,RD/2+3);lampPost(world,W3+2.2,0,RD/2+2.5);
 const cf=new THREE.Group();world.add(cf);cf.position.set(W3*.45,0,RD/2+4.4);for(let i=0;i<8;i++){const r=sp(cf,.28,M(0x7A8398),Math.cos(i/8*TAU)*.8,.1,Math.sin(i/8*TAU)*.8,1,.6,1)}for(let i=0;i<3;i++){const lg=cy(cf,.12,.12,1.0,M(0x3A2010),0,.3,0);lg.rotation.z=1.1;lg.rotation.y=i*2.1}for(let i=0;i<3;i++){const fm=new THREE.SpriteMaterial({map:T.flame,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});const f=new THREE.Sprite(fm);f.scale.set(.7,1.2,1);add(cf,f,(i-1)*.18,.7,0);flames.push({s:f,ph:i*1.9,w:.7,h:1.2})}const fl=roomLight(cf,0,1.2,0,0xff8a30,20,10);flames.push({l:fl,base:20});
 elf(cf,-1.5,0,.9,{body:0x2B7DE9,hat:0xD0332E,mode:'wave',s:1.2,ry:.8});elf(cf,1.5,0,.5,{body:0xFFC531,hat:0x2FA064,mode:'idle',s:1.2,ry:-.9});
 snowman(world,W3+1.6,0,5.5,1.0);
 fence(world,-12,W3*.3,RD/2+9,22);fence(world,W3*.62,W3+11,RD/2+9,22);stool(world,W3*.45-2.7,RD/2+4.8);stool(world,W3*.45+2.7,RD/2+4.3);sled(world,W3*.12,RD/2+4.2,.5);logs(world,W3*.82,RD/2+4.0);
 return {cx:W3/2,W3}}
/* ---------- huis 2: Kikkerhuis ---------- */
function buildKikker(){const g=stage(),{W3,top}=shell(g);const x0=0,x1=RW+GAP,x2=2*(RW+GAP),y1=.15,y2=RH+GAP+.15;
 const pal=(w,d,f)=>({wall:w,dado:d,trim:0x4A3A5A,floor:f,i:26});
 const A=room(g,x0,y1,RW,RH,RD,pal('#5C8F6A','#3F6A4C','#7A5030'));const B=room(g,x1,y1,RW,RH,RD,pal('#D9B07A','#B9803E','#7A5030'));const C=room(g,x2,y1,RW,RH,RD,pal('#C9605A','#9A3F3F','#6E4426'));
 /* A knutselkamer */
 table(A,2.7,0,.4,3.6,1.6,1.0);for(let i=0;i<6;i++){const s=sp(A,.12,M([0xFFC531,0xD0332E,0x2B7DE9,0xffffff][i%4],{metalness:.4,roughness:.3}),1.5+i*.4,1.2,.2+(i%2)*.3);}bx(A,.9,.04,.7,M(0xFFF6E0),3.6,1.04,.4);for(let i=0;i<7;i++)bx(A,.08,.5,.08,M(PCOLS(i)),.8+i*.25,2.2,-RD/2+.2).rotation.z=.2;
 const easel=new THREE.Group();bx(easel,1.4,1.8,.08,M(0xFFF6E0),0,1.7,0);for(const s of [-1,1])cy(easel,.04,.04,2.4,M(0x6A3A1E),s*.55,1.2,.1).rotation.z=s*.1;bx(easel,1.1,.5,.02,M(0x2B7DE9),0,2.1,.05);bx(easel,.5,.5,.02,M(0xFFC531),-.2,1.5,.05);const tr=cone(easel,.4,.7,M(0x1E7A4A),.25,1.55,.06);add(A,easel,4.7,0,-.4);
 mfrog(A,3.1,0,-.2,{col:0x59D68B,mode:'idle',s:.95,ry:.2,scarf:0xD0332E});lamp(A,2.9,RH-.5);
 /* B huiskamer: eettafel */
 table(B,2.9,0,.4,3.2,1.6,.95,0x8A5A2A);for(const s of [-1,1])for(let i=0;i<2;i++){bx(B,.5,.5,.5,M(0x6A3A1E),2.9+s*1.0,.3,.4+(i?-.9:1.0)*0+(i?-1.1:1.1),.05)}
 for(let i=0;i<4;i++){cy(B,.28,.28,.03,M(0xF4EEE4),1.9+i*.7,1.03,.4);}bx(B,.5,.5,.5,M(0xB9803E),2.9,1.25,.4,.05).visible=false;const cake=new THREE.Group();cy(cake,.38,.38,.28,M(0xB5724A),0,.14,0);cy(cake,.3,.3,.2,M(0xF4EEE4),0,.38,0);for(let i=0;i<4;i++){bx(cake,.04,.16,.04,M(0xD0332E),Math.cos(i*1.6)*.13,.56,Math.sin(i*1.6)*.13);const f=new THREE.SpriteMaterial({map:T.flame,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});const fs=new THREE.Sprite(f);fs.scale.set(.1,.2,1);add(cake,fs,Math.cos(i*1.6)*.13,.7,Math.sin(i*1.6)*.13);flames.push({s:fs,ph:i,w:.1,h:.2})}add(B,cake,2.9,1.0,.4);
 mfrog(B,1.4,0,.4,{col:0x2FC468,mode:'wave',s:1.2,ry:.5,hat:'santa'});mfrog(B,4.5,0,.6,{col:0x7EE0A0,mode:'idle',s:.85,ry:-.5,scarf:0x2B7DE9});lamp(B,2.9,RH-.5);windowN(B,2.9,2.2,1.3,1.4,RD,0xD0332E,2);
 /* C keuken */
 bx(C,4.6,.9,1.2,M(0x5A3018),3.1,.45,-RD/2+.9);bx(C,4.7,.1,1.3,M(0xD9C9A8),3.1,.95,-RD/2+.9);const pot=cy(C,.35,.3,.45,M(0x8A8F98,{metalness:.7,roughness:.35}),2.4,1.2,-RD/2+.9);steam(C,2.4,1.5,-RD/2+.9,4,.9);roomLight(C,2.4,1.5,-RD/2+1.5,0xff9a4a,8,4);for(let i=0;i<5;i++)cy(C,.1,.1,.4,M([0xD0332E,0xFFC531,0x2FC468][i%3]),1.2+i*.3,2.4,-RD/2+.4).rotation.z=Math.PI/2;
 mfrog(C,3.8,0,.5,{col:0x2FC468,mode:'wave',s:1.15,hat:'chef',ry:-.3});mug(C,4.6,1.0,-RD/2+1.0);lamp(C,2.9,RH-.5);
 /* verdieping 2 */
 const D=room(g,x0,y2,RW,RH,RD,pal('#7A68B5','#5A4A95','#6E4426'));const E=room(g,x1,y2,RW,RH,RD,pal('#B5504A','#8A3A36','#6E4426'));const F=room(g,x2,y2,RW,RH,RD,pal('#5F8F82','#3F6A5E','#6E4426'));
 /* D slaapkamer */
 const bed=new THREE.Group();bx(bed,3.2,.5,1.8,M(0x8A5A32),0,.35,0);bx(bed,3.0,.34,1.6,M(0xF4EEE4,{roughness:.95}),0,.7,0,.1);bx(bed,2.0,.3,1.6,M(0x2B7DE9,{roughness:.95}),.5,.9,0,.1);bx(bed,.8,.28,.9,M(0xffffff,{roughness:.95}),-1.1,.95,0,.1);bx(bed,.15,1.3,1.9,M(0x6A3A1E),-1.7,.9,0);add(D,bed,2.7,.2,.2);mfrog(D,2.2,.55,.05,{col:0x59D68B,mode:'sleep',s:.55,ry:0});
 for(let i=0;i<3;i++){const z=sp(D,.0,mats.white,0,0,0);z.visible=false;const t=new THREE.Mesh(new THREE.PlaneGeometry(.3,.3),new THREE.MeshBasicMaterial({map:ctex(64,64,(c,w,h)=>{c.fillStyle='#fff';c.font='700 48px Nunito,sans-serif';c.textAlign='center';c.fillText('z',32,50)}),transparent:true,opacity:0,depthWrite:false}));add(D,t,2.8+i*.2,1.9,.5);gsap.to(t.position,{y:3.0,x:3.2+i*.2,duration:3,repeat:-1,delay:i,ease:'none'});gsap.to(t.material,{opacity:.9,duration:1.5,repeat:-1,yoyo:true,delay:i})}
 windowN(D,4.6,2.3,1.1,1.3,RD,0x7B5CE0,3);lamp(D,2.7,RH-.5);const mob=new THREE.Group();add(D,mob,1.2,3.3,.3);for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.OctahedronGeometry(.1),EM(0xFFD34D,1.8));add(mob,s,Math.cos(i*1.57)*.3,-.5,Math.sin(i*1.57)*.3);cy(mob,.005,.005,.5,mats.dark,Math.cos(i*1.57)*.3,-.25,Math.sin(i*1.57)*.3)}gsap.to(mob.rotation,{y:TAU,duration:14,repeat:-1,ease:'none'});
 /* E woonkamer met boom */
 tree(E,2.9,.2,.2,.85,2);for(let i=0;i<7;i++)gift(E,1.2+i*.55+(i>3?.6:0),.2,1.5-(i%2)*.4,.4+(i%3)*.15,[0xD0332E,0x2FC468,0xFFC531,0x2B7DE9,0x7B5CE0,0xFF8AD8,0xffffff][i],[0xFFE9A8,0xffffff][i%2],i);
 mfrog(E,1.0,0,-.3,{col:0x2FC468,mode:'wave',s:1.2,hat:'santa',ry:.5});mfrog(E,4.9,0,.3,{col:0x7EE0A0,mode:'idle',s:.9,ry:-.6,scarf:0xFFC531});lamp(E,4.7,RH-.5);
 /* F leeshoek / schouw */
 fireplace(F,1.9,.2,RD,.95);armchair(F,4.3,.2,.5,0x2B6CB0,-.4);mfrog(F,4.3,.7,.5,{col:0x59D68B,mode:'idle',s:.7,ry:-.4,scarf:0xD0332E});shelf(F,.1,.2,1.0,2.4,RD,3,'books',4).visible=false;lamp(F,4.7,RH-.5);
 /* zolder telescoop */
 const att=g.children.find(c=>c.userData&&c.userData.w===8.8);if(att){const ts=new THREE.Group();cy(ts,.05,.05,1.6,mats.dark,.0,.8,0);cy(ts,.18,.14,1.6,M(0xE8E2D4,{metalness:.5,roughness:.3}),0,1.7,0).rotation.z=-.9;bx(ts,.5,.04,.5,mats.dark,0,.02,0);add(att,ts,6.2,0,.2);gsap.to(ts.rotation,{y:.35,duration:5,yoyo:true,repeat:-1,ease:'sine.inOut'});mfrog(att,5.3,0,.5,{col:0x2FC468,mode:'wave',s:.95,hat:'santa',ry:.4});mfrog(att,2.5,0,.4,{col:0x7EE0A0,mode:'idle',s:.8,scarf:0xD0332E,ry:-.2});bx(att,2.2,.1,1.0,M(0x6A3A1E),2.6,.3,-.5);for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.OctahedronGeometry(.1+.03*(i%2)),EM(0xFFD34D,2));add(att,s,1.2+i*.5,1.2+Math.sin(i)*.4,-1.2);gsap.to(s.rotation,{y:TAU,duration:5+i,repeat:-1,ease:'none'})}fairy(att,new THREE.Vector3(.5,2.2,-1),new THREE.Vector3(8.3,2.2,-1),.5,14,[0xFFE29A,0xFF6B6B,0x7EC8FF,0x8EE6A8])}
 chimney(g,W3*.3,top+1.6,1.0);chimney(g,W3*.72,top+1.2,.85);
 fairy(g,new THREE.Vector3(-.5,top+.25,RD/2+.7),new THREE.Vector3(W3+.5,top+.25,RD/2+.7),.35,30,[0xFFE29A,0xFF6B6B,0x7EC8FF,0x8EE6A8,0xFFC531]);
 fairy(g,new THREE.Vector3(-.2,RH*2+.5,RD/2+.5),new THREE.Vector3(W3/2,top+4.2,RD/2+.7),.2,12,[0xFFE29A,0xFF6B6B,0x7EC8FF]);fairy(g,new THREE.Vector3(W3/2,top+4.2,RD/2+.7),new THREE.Vector3(W3+.2,RH*2+.5,RD/2+.5),.2,12,[0xFFE29A,0xFF6B6B,0x7EC8FF]);
 snowman(world,-3.2,0,4.6,1.2);const sled=new THREE.Group();bx(sled,1.3,.12,.6,M(0xB5842E),0,.3,0);for(const s of [-1,1])bx(sled,1.5,.06,.06,M(0x8A8F98,{metalness:.7}),0,.12,s*.28);add(world,sled,-1.2,0,5.4);gift(world,-1.4,.0,5.4,.4,0xD0332E);
 const mb=new THREE.Group();cy(mb,.05,.05,1.2,mats.dark,0,.6,0);bx(mb,.5,.4,.35,M(0xD0332E),0,1.35,0,.06);bx(mb,.54,.08,.4,mats.white,0,1.58,0,.03);add(world,mb,W3+1.4,0,3.6);
 tree(world,W3+3.6,0,3.6,1.0,6);pine(world,-8,-5,1.2,true);pine(world,W3+8,-5,1.1,true);pine(world,W3+12,-13,1.4,false);pine(world,-12,-11,1.5,false);
 lampPost(world,-2.2,0,RD/2+3);lampPost(world,W3+2.2,0,RD/2+2.6);
 mfrog(world,W3*.5+1.5,0,RD/2+4,{col:0x2FC468,mode:'wave',s:1.3,hat:'santa',ry:-.2});mfrog(world,W3*.5+3.2,0,RD/2+3.8,{col:0x59D68B,mode:'idle',s:.9,scarf:0xD0332E,ry:-.5});
 return {cx:W3/2,W3}}
function PCOLS(i){return [0xD0332E,0xFFC531,0x2B7DE9,0x2FC468,0x7B5CE0,0xFF8AD8,0xFFFFFF][i%7]}
/* slee */
const sleigh=new THREE.Group();const gallop=[];
function reindeer(p,x,y,z,nose){const d=new THREE.Group();const fur=M(0x7A4E2C,{roughness:.9,fabric:true}),light=M(0xE8D5B5,{roughness:.9,fabric:true}),dark=M(0x2A1A10,{roughness:.5});
 sp(d,.42,fur,0,.78,0,1.7,.78,.78);sp(d,.3,light,.45,.66,0,1,.8,.9);const neck=cy(d,.13,.2,.7,fur,.78,1.1,0);neck.rotation.z=-.7;
 const hd=new THREE.Group();add(d,hd,1.12,1.42,0);sp(hd,.2,fur,0,0,0,1.2,1,.9);sp(hd,.12,light,.2,-.06,0,1.3,.9,.9);sp(hd,.06,nose?EM(0xFF2A2A,4):dark,.34,-.04,0);if(nose)glowSprite(hd,.34,-.04,0,0xFF3030,1.3,.8);for(const s2 of [-1,1]){sp(hd,.04,dark,.12,.07,s2*.14);const e=cone(hd,.05,.2,fur,-.06,.2,s2*.12);e.rotation.x=s2*.5;
  for(const [dx,dy,rz,L] of [[0,.2,.3,.55],[.12,.5,-.5,.35],[-.05,.38,.8,.3]]){const a=cy(hd,.018,.012,L,M(0xC9B08A,{roughness:.8}),dx-.05,dy+.1,s2*.16);a.rotation.z=rz;a.rotation.x=s2*.5}}
 const legs=[];for(const [lx,lz] of [[-.7,-.2],[-.7,.2],[.6,-.2],[.6,.2]]){const l=new THREE.Group();add(d,l,lx,.7,lz);cy(l,.07,.05,.7,fur,0,-.35,0);sp(l,.06,dark,0,-.72,0,1,.7,1);legs.push(l)}
 sp(d,.1,fur,-1.2,.95,0,1,1.4,1);gallop.push(legs);return add(p,d,x,y,z)}
(function(){const m=M(0xA8252B,{roughness:.4,metalness:.1});bx(sleigh,2.1,.7,1.1,m,0,.65,0,.25);bx(sleigh,.24,1.1,1.1,m,-1.05,1.0,0,.12);bx(sleigh,2.0,.1,1.15,mats.gold,0,.98,0,.04);for(const s of [-1,1]){const r=new THREE.Mesh(new THREE.TorusGeometry(.5,.045,8,24,Math.PI*1.1),mats.gold);r.position.set(.85,.45,s*.5);r.rotation.z=-.4;sleigh.add(r);bx(sleigh,2.4,.06,.08,mats.gold,-.1,.18,s*.5)}
 const sack=sp(sleigh,.5,M(0x6B4A2A,{roughness:1,fabric:true}),-.5,1.3,0,1,1.1,1);for(let i=0;i<3;i++)gift(sleigh,.1+i*.35,.98,i%2?.2:-.2,.38,[0x2FC468,0xFFC531,0x2B7DE9][i]);
 const san=new THREE.Group();add(sleigh,san,.25,.98,0);cap(san,.24,.28,M(0xD0332E,{fabric:true}),0,.4,0);sp(san,.17,SK(0xF1C8A3),0,.88,0);sp(san,.15,FUR(),0,.78,.1,1.1,1,.8);sp(san,.04,SK(0xE59A86),0,.86,.16);cone(san,.17,.38,M(0xD0332E,{fabric:true}),0,1.12,0,14).rotation.z=.2;sp(san,.06,FUR(),.12,1.3,0);bx(san,.5,.06,.4,M(0x1a1008),0,.38,0,.02);for(const s of [-1,1]){const a=cap(san,.06,.22,M(0xD0332E,{fabric:true}),s*.26,.55,.12);a.rotation.x=-.9;sp(san,.07,FUR(),s*.26,.42,.34)}
 for(let i=0;i<3;i++){reindeer(sleigh,3.0+i*2.0,0,i%2?.65:-.65,false);reindeer(sleigh,3.0+i*2.0,0,i%2?-.65:.65,i===2&&false)}reindeer(sleigh,9.2,0,0,true);
 const rope=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(1,.6,.5),new THREE.Vector3(4,.9,.4),new THREE.Vector3(9,1.0,0)]),12,.02,5),mats.gold);sleigh.add(rope);glowSprite(sleigh,0,.8,0,0xFFD27A,5,.35)})();
ticks.push((t)=>{gallop.forEach((legs,k)=>legs.forEach((l,i)=>{l.rotation.z=Math.sin(t*5+i*1.6+k*.7)*.5}))});
sleigh.visible=false;scene.add(sleigh);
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


/* ---------- nieuwe filmborden ---------- */
const ground0=()=>0;
function auroraMesh(w,h,x,y,z,op=1,seed=0){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,uniforms:{t:{value:0},sd:{value:seed},op:{value:op}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 v;uniform float t,sd,op;
void main(){float x=v.x*7.+sd,y=v.y;float w=sin(x*1.3+t*.22)*.5+sin(x*2.7-t*.37)*.3+sin(x*.6+t*.1)*.4;float yy=y-.18+.2*w;float c=smoothstep(0.,.3,yy)*smoothstep(1.,.35,yy);float rays=.55+.45*sin(x*16.+t*.5+w*4.)*sin(x*7.-t*.3);float f=c*rays*smoothstep(0.,.12,v.x)*smoothstep(1.,.88,v.x);vec3 col=mix(vec3(.1,1.,.55),vec3(.55,.3,1.),smoothstep(.45,1.,yy));col=mix(col,vec3(.9,.3,.7),smoothstep(.85,1.1,yy)*.5);gl_FragColor=vec4(col*f*1.5,f*.6*op);}`}));m.position.set(x,y,z);m.renderOrder=-1;scene.add(m);ticks.push((t)=>{m.material.uniforms.t.value=t});return m}
function townHouse(p,x,z,w,h,col,o={}){const g=new THREE.Group();add(p,g,x,0,z);const wall=M(0xffffff,{map:brickT([w/1.3,h/1.3]),roughness:.9,color:col}),snowM=M(0xffffff,{map:T.snow,roughness:.95}),cream=M(0xF3ECE0,{roughness:.6});
 bx(g,w,h,3.2,wall,0,h/2,0,.05);for(let i=0;i<3;i++){const sw=w*(1-i*.27),sh=.6;bx(g,sw,sh,3.2,wall,0,h+sh/2+i*sh,0,.04);bx(g,sw+.14,.15,3.34,snowM,0,h+sh+i*sh+.04,0,.07)}
 bx(g,w+.2,.22,3.4,cream,0,.11,0,.03);bx(g,w+.1,.14,3.3,cream,0,h-.1,0,.03);
 const n=Math.max(2,Math.floor(h/2.4));for(let f=0;f<n;f++)for(const c of [-1,1]){const wx=c*w*.24,wy=2.0+f*2.3;if(f===0&&c===0)continue;bx(g,1.0,1.5,.14,cream,wx,wy,1.58,.03);bx(g,.8,1.3,.05,EM(pick([0xFFC070,0xFFB060,0xFFD9A0,0xFFAE5A]),1.7),wx,wy,1.64,.01);bx(g,.05,1.3,.07,cream,wx,wy,1.67,.005);bx(g,.8,.05,.07,cream,wx,wy,1.67,.005);bx(g,.3,1.0,.05,M(0x6A1F2A,{fabric:true,roughness:1}),wx-.28,wy,1.68,.01);bx(g,1.1,.1,.3,snowM,wx,wy-.8,1.65,.04);if(sr()<.55)sp(g,.12,M(0x1a1008),wx+(sr()-.5)*.3,wy-.25,1.62,1,1.5,.5)}
 bx(g,.95,1.7,.14,M(0x5A2E1A,{roughness:.55}),0,.9,1.6,.03);const wr=new THREE.Mesh(new THREE.TorusGeometry(.2,.045,8,18),M(0x1E7A4A,{fabric:true}));wr.position.set(0,1.1,1.7);g.add(wr);sp(g,.06,M(0xC6342E),0,.9,1.72);bx(g,1.3,.12,.5,snowM,0,.08,1.85,.04);
 for(let i=0;i<9;i++)bulb(g,-w/2+.2+i*(w-.4)/8,h+.05,1.7,pick([0xFFD34D,0xFF6B6B,0x7EC8FF,0x8EE6A8]),.05,2.8);
 roomLight(g,0,1.8,3.2,0xffb060,11,9);if(o.chim){const c=bx(g,.7,1.2,.7,wall,w*.28,h+2.4,-.4,.03);bx(g,.85,.14,.85,snowM,w*.28,h+3.05,-.4,.05);steam(g,w*.28,h+3.2,-.4,5,3)}return g}
function buildDorp(){const g=stage();const cols=[0xE6C6AE,0xC9A08A,0xBAD0E2,0xEAD9A6,0xDBA9A2,0xA9C2A4,0xCBB2D4],hs=[6.6,7.6,6.1,8.2,6.9,7.4,6.4];
 for(let i=0;i<7;i++)townHouse(g,-13.5+i*4.5,-7,4.2,hs[i],cols[i],{chim:i%2===0});
 /* ijsbaan */
 const rink=new THREE.Mesh(new THREE.CircleGeometry(1,64),new THREE.MeshPhysicalMaterial({color:0xBFE3FF,roughness:.07,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:2.2,map:ctex(256,256,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,170,220,.28)';for(let i=0;i<46;i++){c.lineWidth=.6+sr()*1.2;c.beginPath();c.ellipse(sr()*w,sr()*h,20+sr()*100,6+sr()*40,sr()*3,0,sr()*TAU);c.stroke()}})}));rink.rotation.x=-Math.PI/2;rink.scale.set(9,4.2,1);rink.position.set(0,.03,2.8);rink.receiveShadow=true;g.add(rink);
 for(let i=0;i<40;i++){const a=i/40*TAU,px=Math.cos(a)*9.35,pz=2.8+Math.sin(a)*4.4;cy(g,.05,.05,.5,M(0x6A3A1E),px,.25,pz);if(i%2===0)bulb(g,px,.58,pz,pick([0xFFD34D,0xFF6B6B,0x7EC8FF]),.05,2.4)}
 const SK2=[[0xD0332E,0x2FA064,'e'],[0x2B7DE9,0xFFC531,'e'],[0x7B5CE0,0xF7FBFF,'e'],[0x2FC468,0,'f'],[0x59D68B,0,'f'],[0xFFC531,0xD0332E,'e'],[0xD0332E,0xF7FBFF,'e']];
 SK2.forEach((k,i)=>{const f=k[2]==='e'?elf(g,0,.05,2.8,{body:k[0],hat:k[1],mode:'idle',s:.62+(i%3)*.08}):frog(g,0,.05,2.8,{col:k[0],mode:'idle',s:.55,scarf:i===3?0xD0332E:0x2B7DE9,hat:i===4?'santa':null});const rx=5+(i%3)*1.6,rz=2.2+(i%3)*.7,sp0=(.28+.05*i)*(i%2?1:-1),ph=i*.9;ticks.push((t)=>{const a=t*sp0+ph,x=Math.cos(a)*rx,z=2.8+Math.sin(a)*rz,vx=-Math.sin(a)*rx*Math.sign(sp0),vz=Math.cos(a)*rz*Math.sign(sp0);f.position.set(x,.05,z);f.rotation.y=Math.atan2(vx,vz);f.rotation.z=Math.sin(t*2+i)*.04})});
 tree(g,13.2,0,1.5,2.4,4);for(let i=0;i<5;i++)gift(g,11.2+i*.6,0,3.8+(i%2)*.4,.5+(i%3)*.12,[0xD0332E,0x2FC468,0xFFC531,0x2B7DE9,0x7B5CE0][i],0xFFE9A8,i);
 lampPost(g,-9.5,0,-3);lampPost(g,9.5,0,-3);lampPost(g,-9.8,0,6);
 /* kraampje */
 {const k=new THREE.Group();add(g,k,-12.6,0,3.6);bx(k,2.8,.15,1.6,M(0x6A3A1E),0,1.0,0,.03);for(const s2 of [-1,1])bx(k,.12,2.2,.12,M(0x4A2412),s2*1.35,1.1,.7,.02);bx(k,2.8,.7,.15,M(0xffffff,{map:stripeT('#C6342E','#F7F7F2',[3,1]),fabric:true}),0,2.35,.75,.03);const rf=cone(k,2.2,.8,M(0xC6342E,{fabric:true}),0,2.75,0,4);rf.rotation.y=Math.PI/4;rf.scale.set(1,1,.5);for(let i=0;i<6;i++)cy(k,.12,.1,.2,M(pick([0xD7263D,0xE8B63A,0xF4EEE4]),{roughness:.4}),-.9+i*.36,1.18,.1);mug(k,.4,1.08,-.3,1.3);bulb(k,0,2.1,.75,0xFFD27A,.07,4);roomLight(k,0,1.8,1,0xffb060,14,9);frog(k,0,0,-.2,{col:0x2FC468,mode:'wave',s:.9,hat:'santa'})}
 snowman(g,-11,0,6.8,1.1,{scarf:0x2B7DE9});snowman(g,11.4,0,7,.9,{scarf:0x2FA064});
 for(const [x,z,s] of [[-16,-9,1.5],[16,-9,1.4],[-17,3,1.2],[17,4,1.3],[-7,-12,1.8],[7,-12,1.7]])pine(g,x,z,s,s>1.4);
 gsap.delayedCall(6,flySleigh);ticks.push((t)=>{if(!sleighT&&Math.floor(t)%40===20&&!buildDorp.k){buildDorp.k=1;flySleigh();gsap.delayedCall(3,()=>buildDorp.k=0)}});
 return {cx:0,W3:34,dist:36,ly:4.9,bx0:-16,bx1:16,top:0,shots:[[-5,3,.42],[9,3.4,.4],[-12,3,.4],[2,7,.5],[0,2.2,.3]]}}
function buildHaard(){const g=stage(),W=28,H=12,D=9.5;const r=room(g,-W/2,0,W,H,D,{wall:'#D2A878',dado:'#6E4A2E',trim:0x3A2210,floor:'#9A6B3E',light:0xffb870,i:30});const c=W/2;
 fireplace(r,c,.1,D,2.7);const key=roomLight(r,c,2.6,2.4,0xff7a28,46,18);if(tier<1){key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.002;key.shadow.normalBias=.03;shadowLights.push(key)}
 const rug=cy(r,3.8,3.8,.05,M(0x7E2530,{fabric:true,roughness:1}),c,.12,2.2,40);rug.scale.set(1.5,1,.8);
 tree(r,c-9,.12,.6,2.0,3);for(let i=0;i<8;i++)gift(r,c-11.2+i*.7+(i>3?.5:0),.12,2.0-(i%2)*.7,.5+(i%3)*.2,[0xD0332E,0x2FC468,0xFFC531,0x2B7DE9,0x7B5CE0,0xFF8AD8,0xffffff,0xC6342E][i],[0xFFE9A8,0xffffff][i%2],i*.5);
 const ch=armchair(r,c+6.2,.12,1.4,0xB83A33,-.5);ch.scale.setScalar(1.9);frog(r,c+6.0,1.1,1.3,{col:0x2FC468,mode:'idle',s:1.55,ry:-.5,scarf:0xFFC531,hat:'santa'});
 const ct=cat(r,c+2.6,.12,2.6);ct.scale.setScalar(1.9);ct.rotation.y=-.5;
 table(r,c+9.3,.12,2.0,1.6,1.2,1.3);mug(r,c+9.3,1.45,2.0,1.6);
 windowN(r,c+10.3,5.4,2.6,3.2,D,0xB33A3A,1);windowN(r,c-10.6,5.6,2.2,3.0,D,0x2FA064,2);
 lamp(r,c-4,H-.5,1.5);lamp(r,c+4,H-.5,1.5);
 fairy(r,new THREE.Vector3(-W/2+1,H-.8,-D/2+.8),new THREE.Vector3(W/2-1,H-.8,-D/2+.8),1.4,26,[0xFFD34D,0xFF6B6B,0x7EC8FF,0x8EE6A8]);
 for(let i=0;i<3;i++){const fr=new THREE.Group();add(r,fr,c-5.5+i*.9,6.6+(i%2)*.4,-D/2+.1);bx(fr,.7,.9,.06,M(0x6A3A1E),0,0,0,.02);bx(fr,.56,.74,.02,M(pick([0x7DA6D8,0xD9A441,0x7FB88E]),{roughness:.5}),0,0,.04,.01)}
 for(const x of [c-3,c+3])for(let i=0;i<3;i++)cy(r,.07,.07,.35,M(0xF4EEE4,{roughness:.6}),x+i*.2,5.05+.0,-D/2+1.0);
 return {cx:0,W3:26,dist:21,ly:5.0,bx0:-10,bx1:10,top:0,shots:[[0,3.4,.5],[-7,3.2,.5],[6,3.0,.45],[0,6.5,.5]],room:true}}
function buildSlee(){const g=stage();aurora1=auroraMesh(150,52,0,26,-52,1,2);auroraMesh(150,40,10,30,-58,.7,7);
 /* dorpje beneden */
 for(let i=0;i<22;i++){const x=-28+i*2.7+rnd(-.3,.3),w=rnd(1.6,2.4),h=rnd(1.4,2.4),z=-10-rnd(0,7);const hs=new THREE.Group();add(g,hs,x,-.1,z);bx(hs,w,h,w,M(pick([0x3A2A4A,0x2A3A5A,0x4A3040]),{roughness:1}),0,h/2,0,.03);const rf=cone(hs,w*.85,w*.7,M(0xE8F0FF,{roughness:1}),0,h+w*.3,0,4);rf.rotation.y=Math.PI/4;bx(hs,.3,.4,.06,EM(0xFFC070,2),-.2,h*.55,w/2+.02,.01);bx(hs,.3,.4,.06,EM(0xFFB060,2),.35,h*.55,w/2+.02,.01);if(i%3===0)steam(hs,w*.25,h+w*.5,0,3,2.2)}
 for(let i=0;i<12;i++)pine(g,-30+i*5.2+rnd(-1,1),-6-rnd(0,4),rnd(1,1.6),false);
 sleigh.visible=true;sleigh.scale.setScalar(1.35);for(const d of sleigh.children)if(d.isLight)d.intensity*=1;const sl=new THREE.PointLight(0xFFC070,60,26,2);sleigh.add(sl);sl.position.set(1,1.5,2);
 const tl=gsap.timeline({repeat:-1});tl.fromTo(sleigh.position,{x:-34,y:12},{x:34,y:15,duration:22,ease:'none'});ticks.push((t)=>{sleigh.position.z=-6+Math.sin(t*.3)*1.5;sleigh.rotation.z=.08+Math.sin(t*.8)*.04;sleigh.position.y+=Math.sin(t*1.1)*.01});
 const N=160,pg=new THREE.BufferGeometry(),pa=new Float32Array(N*3);pg.setAttribute('position',new THREE.BufferAttribute(pa,3));const tr=new THREE.Points(pg,new THREE.PointsMaterial({map:T.glow,color:0xFFD27A,size:.32,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(tr);let hi=0;ticks.push((t,dt)=>{for(let k=0;k<2;k++){hi=(hi+1)%N;pa[hi*3]=sleigh.position.x-2.5+rnd(-.3,.3);pa[hi*3+1]=sleigh.position.y+1.1+rnd(-.4,.4);pa[hi*3+2]=sleigh.position.z+rnd(-.4,.4)}for(let i=0;i<N;i++)pa[i*3+1]-=dt*.35;pg.attributes.position.needsUpdate=true;cam.x=sleigh.position.x*.8;cam.y=8.2+sleigh.position.y*.35});
 return {cx:0,W3:44,dist:34,ly:9.5,bx0:-30,bx1:30,top:0,shots:[],still:true}}
let aurora1=null;
function buildPoppen(){const g=stage();const L=[[-7.2,0,1.2,2.5,0xC6342E],[-2.4,0,1.6,2.0,0x2B7DE9],[2.0,0,1.8,1.55,0x2FA064],[5.2,0,2.2,.9,0xFFC531],[7.6,0,2.4,.55,0xFF8AD8]];
 L.forEach((l,i)=>{const s=snowman(g,l[0],l[1],l[2],l[3],{scarf:l[4],band:l[4]})});
 const lt=new THREE.Group();add(g,lt,-.2,0,3.4);cy(lt,.16,.2,.34,M(0x2A2A32,{metalness:.7,roughness:.4}),0,.17,0);cy(lt,.12,.12,.28,EM(0xFFC070,2.6),0,.4,0);cone(lt,.18,.12,M(0x2A2A32,{metalness:.7}),0,.62,0);glowSprite(lt,0,.42,0,0xFFB060,2.6,.4);const ll=roomLight(lt,0,.6,.3,0xffb060,11,12);if(tier<1){ll.castShadow=true;ll.shadow.mapSize.set(512,512);ll.shadow.bias=-.002;shadowLights.push(ll)}
 for(let i=0;i<14;i++){const f=sp(g,.34,M(0x9FB4DC,{roughness:1}),-4+i*.8+(i%2)*.3,.01,5.6+(i%3)*.5-i*.15,1,.03,1.7);f.rotation.y=i%2?.3:-.3;f.castShadow=false}
 for(let i=0;i<8;i++){const x=-13+i*3.6;const fp=cy(g,.04,.04,1.0,M(0x6A3A1E),x,.5,-5);if(i<7)bx(g,3.6,.08,.05,M(0x6A3A1E),x+1.8,.8,-5,.01);bx(g,3.6,.08,.05,M(0x6A3A1E),x+1.8,.4,-5,.01);bx(g,.3,.1,.3,M(0xEEF4FF,{map:T.snow}),x,1.05,-5,.04)}
 {const sl=new THREE.Group();add(g,sl,10,0,2);bx(sl,2.2,.08,.7,M(0x9A5F2E),0,.2,0,.02);for(const s2 of [-1,1]){bx(sl,2.4,.06,.08,mats.gold,0,.1,s2*.3,.02);}sl.rotation.y=-.5}
 for(let i=0;i<9;i++)pine(g,-18+i*4.6+rnd(-.8,.8),-9-rnd(0,3),rnd(1.3,2),i%2===0);
 return {cx:0,W3:26,dist:27,ly:2.4,bx0:-12,bx1:12,top:0,shots:[[-5,2.4,.5],[2,1.9,.45],[6.4,1.0,.3],[-7.2,3.1,.3]]}}
function buildLicht(){const g=stage();aurora1=auroraMesh(170,60,0,30,-60,1,0);auroraMesh(170,44,-14,34,-70,.8,5);auroraMesh(120,36,26,26,-52,.6,11);
 const lake=new THREE.Mesh(new THREE.CircleGeometry(1,64),new THREE.ShaderMaterial({transparent:true,uniforms:{t:{value:0}},vertexShader:'varying vec2 v;varying vec3 wp;void main(){v=uv;wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',fragmentShader:`varying vec2 v;varying vec3 wp;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){float d=length(v-.5)*2.;float fade=smoothstep(1.,.85,d);float z=(wp.z+14.)/26.;float w=sin(wp.x*.35+t*.2)*.5+sin(wp.x*.9-t*.3)*.3;vec3 base=mix(vec3(.02,.07,.16),vec3(.05,.2,.18),clamp(1.-z,0.,1.)*.8);vec3 au=mix(vec3(.1,1.,.5),vec3(.55,.3,1.),clamp(.5+w*.5,0.,1.));float k=(.3+.5*(.5+.5*sin(wp.x*1.7+t*.4+w*3.)))*clamp(1.-z,0.,1.);float sp=step(.997,h(floor(wp.xz*8.)))*(.5+.5*sin(t*3.+wp.x));gl_FragColor=vec4(base+au*k*.55+vec3(sp)*.4,fade*.96);}`}));lake.rotation.x=-Math.PI/2;lake.scale.set(15,6,1);lake.position.set(2,.01,-1);scene.add(lake);ticks.push((t)=>{lake.material.uniforms.t.value=t});
 /* huisje */
 const cab=new THREE.Group();add(g,cab,-11,0,-5);bx(cab,5,3,3.6,M(0xffffff,{map:woodT('#6A3E22','25,10,0',[3,2],false),roughness:.9}),0,1.5,0,.05);const rf1=cone(cab,3.7,2.1,M(0xF2F7FF,{map:T.snow,roughness:1}),0,4.0,0,4);rf1.rotation.y=Math.PI/4;rf1.scale.set(1,1,.75);bx(cab,1.2,1.3,.06,EM(0xFFB060,2.2),-1,1.6,1.82,.01);bx(cab,1.4,1.5,.1,M(0x2A1608),-1,1.6,1.8,.01).visible=false;bx(cab,.9,1.9,.1,M(0x4A2412),1.2,.95,1.82,.03);bx(cab,.8,1.0,.05,M(0xF3ECE0),-1,1.6,1.79,.01).visible=false;const cm=bx(cab,.7,1.2,.7,M(0xffffff,{map:brickT([1,1])}),1.6,4.2,-.5,.03);steam(cab,1.6,5.0,-.5,6,3.6);roomLight(cab,-1,1.6,2.6,0xffa850,26,10);glowSprite(cab,-1,1.6,2.0,0xFFB060,4,.5);
 /* kampvuur */
 const cf=new THREE.Group();add(g,cf,3,0,2.6);for(let i=0;i<8;i++)sp(cf,.28,M(0x7A8398,{roughness:.9}),Math.cos(i/8*TAU)*.85,.12,Math.sin(i/8*TAU)*.85,1,.65,1);for(let i=0;i<3;i++){const lg=cy(cf,.12,.12,1.0,M(0x3A2010),0,.28,0);lg.rotation.z=Math.PI/2;lg.rotation.y=i*1.05}
 for(let i=0;i<3;i++){const f=fireMesh(cf,(i-1)*.22,.25,.0+i*.03,.7,1.2);flames.push({s:f,ph:i*1.7,w:.7,h:1.2})}sparks(cf,0,.5,0,.8,1);const fl=roomLight(cf,0,.9,.4,0xff7a28,46,16);flames.push({l:fl,base:46});
 frog(g,1.6,0,3.4,{col:0x2FC468,mode:'idle',s:1.35,ry:.7,scarf:0xD0332E,hat:'santa'});frog(g,4.3,0,3.5,{col:0x59D68B,mode:'idle',s:.9,ry:-.7,scarf:0x2B7DE9});
 for(let i=0;i<16;i++)pine(g,-24+i*3.3+rnd(-.7,.7),-10-rnd(0,4),rnd(1.5,2.6),false);for(const [x,z,s] of [[-6,-3,1.6],[15,-2,1.9],[-16,2,1.7],[17,4,2.1]])pine(g,x,z,s,false);
 return {cx:2,W3:40,dist:32,ly:6.6,bx0:-14,bx1:18,top:0,shots:[[2,3,.4],[-9,3.4,.4],[2,12,.6]]}}
/* ---------- opbouw ---------- */
const info=IDS[which][1]();atmos(info.bx0!==undefined?info.bx0:0,info.bx1!==undefined?info.bx1:info.W3,info.top!==undefined?info.top:7.8,info.room);
const cx=info.cx;const look=new THREE.Vector3(cx,info.ly||6.6,0);
const post=new EffectComposer(renderer);post.addPass(new RenderPass(scene,camera));
let gtao=null,bokeh=null;
if(tier<1){gtao=new GTAOPass(scene,camera,512,512);gtao.blendIntensity=.85;gtao.updateGtaoMaterial({radius:.5,distanceExponent:1.5,thickness:1.2,scale:1.1,samples:12,distanceFallOff:1});gtao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:12});post.addPass(gtao);
 bokeh=new BokehPass(scene,camera,{focus:35,aperture:.00022,maxblur:.008});post.addPass(bokeh)}
const fxObjs=[];scene.traverse(o=>{if(o.isSprite||o.isPoints||(o.material&&o.material.isShaderMaterial))fxObjs.push(o)});
for(const ps of [gtao,bokeh]){if(!ps)continue;const r0=ps.render.bind(ps);ps.render=function(...a){for(const o of fxObjs){o._v=o.visible;o.visible=false}r0(...a);for(const o of fxObjs)o.visible=o._v}}
const bloom=new UnrealBloomPass(new THREE.Vector2(512,512),.5,.7,.85);post.addPass(bloom);
const GradeShader={uniforms:{tDiffuse:{value:null},t:{value:0},res:{value:new THREE.Vector2(1,1)}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform sampler2D tDiffuse;uniform float t;uniform vec2 res;varying vec2 vUv;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 uv=vUv,c=uv-.5;float r=dot(c,c);vec2 off=c*r*.007;vec3 col=vec3(texture2D(tDiffuse,uv+off).r,texture2D(tDiffuse,uv).g,texture2D(tDiffuse,uv-off).b);float l=dot(col,vec3(.299,.587,.114));
col=mix(col,col*vec3(.9,.97,1.12)+vec3(0.,.003,.01),1.-smoothstep(0.,.35,l));col*=mix(vec3(1.),vec3(1.07,1.,.9),smoothstep(.3,1.,l));
col*=1.-smoothstep(.2,.85,r*1.9)*.5;float g=h(uv*res+fract(t)*91.)-.5;col+=g*.03*(1.-clamp(l,0.,1.)*.6);gl_FragColor=vec4(col,1.);}`};
const grade=new ShaderPass(GradeShader);post.addPass(grade);post.addPass(new OutputPass());
function setTier(n){tier=n;if(n>0){if(gtao)gtao.enabled=false;if(bokeh)bokeh.enabled=false;for(const l of shadowLights)l.castShadow=false;renderer.shadowMap.needsUpdate=true}if(n>1){renderer.setPixelRatio(PR());size()}}
function size(){const w=innerWidth,h=innerHeight,p0=PR(),cap=tier>0?1.3e6:2.4e6,pr=p0*Math.min(1,Math.sqrt(cap/(w*h*p0*p0)));renderer.setPixelRatio(pr);renderer.setSize(w,h,false);post.setPixelRatio&&post.setPixelRatio(pr);post.setSize(w,h);grade.uniforms.res.value.set(w*pr,h*pr);camera.aspect=w/h;const need=Math.max(26,(info.W3+16)/camera.aspect*.62);camera.userData.dist=info.dist?Math.max(info.dist,(info.W3+6)/camera.aspect*.6):Math.max(31,need*1.04);camera.updateProjectionMatrix()}
addEventListener('resize',size);size();
const cam={x:cx,y:look.y,k:1};const intro={k:rm?1:0};
{const RW2=RW,xs=[RW2/2,RW2+GAP+RW2/2,2*(RW2+GAP)+RW2/2],yb=2.0,yt=5.9,ya=9.0,kk=.36;
 const shots=info.shots||[[xs[1],yt],[xs[0],yb],[xs[2],yt],[xs[1],ya],[xs[2],yb],[xs[0],yt]];
 const SH=(location.search.match(/shot=([\d.,-]+)/)||[])[1];if(SH){const a=SH.split(',').map(Number);cam.x=a[0];cam.y=a[1];cam.k=a[2];intro.k=1}
 const CM=(location.search.match(/cam=([\d.,-]+)/)||[])[1];if(CM){const c=CM.split(',').map(Number);cam.x=c[0];cam.y=c[1];cam.k=c[2];intro.k=1;gsap.to(cam,{x:c[3],y:c[4],k:c[5],duration:c[6],ease:'sine.inOut'})}
 if(!rm&&!info.still&&!SH&&!CM){const tl=gsap.timeline({repeat:-1,delay:9});for(const sh of shots){tl.to(cam,{x:sh[0],y:sh[1],k:sh[2]||kk,duration:5.5,ease:'power2.inOut'}).to(cam,{x:sh[0]+.5,duration:7,ease:'sine.inOut'})}tl.to(cam,{x:cx,y:look.y,k:1,duration:6,ease:'power2.inOut'}).to(cam,{duration:6})}}
if(!rm)gsap.to(intro,{k:1,duration:4.5,ease:'power2.out'});
let T0=performance.now(),last=T0;
let fN=0;const pf={n:0,t:0,r:0,done:false};const MAN=/manual/.test(location.search);if(MAN){T0=0;last=0}
function loop(now){if(!MAN)requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-T0)/1000;
 const d=camera.userData.dist*(1.25-.25*intro.k),swayX=rm?0:Math.sin(t*.12)*1.6,swayY=rm?0:Math.sin(t*.17)*.5;camera.position.set(cam.x+swayX*cam.k,cam.y+1.5*cam.k+swayY*cam.k+(1-intro.k)*3,d*cam.k*.97+(1-intro.k)*6);camera.lookAt(cam.x+swayX*.3*cam.k,cam.y-.3*cam.k,0);
 for(const f of ticks)f(t,dt);
 for(const o of lights){const fl=1+.07*Math.sin(t*3+o.ph)+.04*Math.sin(t*7.3+o.ph*2);o.l.intensity=o.base*fl}
 for(const b of twink){const v=.55+.45*Math.sin(t*b.spd+b.ph);b.m.emissiveIntensity=b.base*(.5+v);b.g.material.opacity=.25+.45*v}
 for(const f of flames){if(f.l){f.l.intensity=f.base*(.85+.15*Math.sin(t*9+Math.sin(t*3)*2)+.06*Math.sin(t*23));continue}const k=.85+.18*Math.sin(t*11+f.ph*2)+.08*Math.sin(t*27+f.ph);f.s.scale.set(f.w*(.9+.15*Math.sin(t*8+f.ph)),f.h*k,1);if(f.s.material.uniforms)f.s.material.uniforms.t.value=t}
 for(const s of smokes){const u=(t*s.sp+s.ph)%1;s.s.position.y=s.y0+u*s.h;s.s.position.x=s.x0+Math.sin(u*5+s.ph*7)*.12*u;s.s.scale.setScalar(.2+u*.7);s.s.material.opacity=Math.sin(u*Math.PI)*.35}
 grade.uniforms.t.value=t;bloom.strength=.28+.24*Math.min(1,cam.k);if(bokeh)bokeh.uniforms.focus.value=d*cam.k*.97;
 if(!MAN){fN++;if(fN%3===0)renderer.shadowMap.needsUpdate=true;if(intro.k>=1&&!pf.done){pf.n++;pf.t+=dt;if(pf.n>=150){if(pf.t/pf.n>.034&&tier<2){setTier(tier+1);pf.n=0;pf.t=0;pf.r++}else pf.done=true}}}else renderer.shadowMap.needsUpdate=true;
 post.render()}
if(MAN){gsap.ticker.lagSmoothing(0);gsap.globalTimeline.pause();window.__frame=(ms)=>{gsap.globalTimeline.time(ms/1000,false);loop(ms)}}else requestAnimationFrame(loop);
window.__huis={title:IDS[which][0],ready:true};
document.getElementById('veil')?.classList.add('gone');window.__ready=1;try{if(parent!==window)parent.postMessage({tk:'ready'},'*')}catch(e){}
