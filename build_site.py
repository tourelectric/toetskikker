import re
import json,os,sys,html
sys.path.insert(0,'/home/claude/build')
from content_data import UITLEG
ROOT='/home/claude/sprong-web'
E=html.escape
COMPANY='Toetskikker is een handelsnaam van BouwMijnShop.nl · Stephanusstraat 21, 6363 BM Wijnandsrade · KvK 95665293 · btw NL005168650B28 · <a href="mailto:hallo@toetskikker.nl">hallo@toetskikker.nl</a>'
FONTS='<link rel="preload" href="@@fonts/baloo-2-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="@@fonts/nunito-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="@@fonts/fonts.css">'
BASE_CSS='''
:root{color-scheme:light;--bg:#F8F6F0;--card:#fff;--ink:#0E2A33;--soft:#5B7178;--pond:#0B4A57;--pond2:#138A99;--deep:#0B4F5A;--lily:#17964A;--lilyd:#0F7438;--sun:#FFC531;--coral:#FF5A36;--line:#E7E1D3;--tint:#F3EEE2}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:80px}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 Nunito,system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:"Baloo 2",Nunito,sans-serif;line-height:1.05;margin:0;text-wrap:balance}
a{color:inherit}
.wrap{max-width:1160px;margin:0 auto;padding:0 max(5vw,18px)}
.nav{position:sticky;top:0;z-index:20;background:rgba(11,74,87,.92);backdrop-filter:blur(10px);color:#fff}
.nav .wrap{display:flex;align-items:center;gap:18px;min-height:64px}
.logo{display:flex;align-items:center;gap:8px;font:800 24px "Baloo 2",Nunito,system-ui,sans-serif;text-decoration:none}
.nav .login{flex:none;font:800 16px/1 "Baloo 2",Nunito,system-ui,sans-serif;color:#fff;text-decoration:none;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.35);border-radius:999px;padding:9px 18px;margin-right:10px;transition:background .15s,border-color .15s,transform .15s}.nav .login:hover{background:#fff;color:#0B4A57;border-color:#fff;transform:translateY(-1px)}.nav .loginic{display:none}@media(max-width:900px){.nav .login{display:none}.nav .loginic{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;color:#fff;background:rgba(255,255,255,.1);margin-left:8px}}.xbar{background:#FFC531;color:#3A2A00;position:relative;z-index:61}.xbar a{display:flex;align-items:center;justify-content:center;gap:10px;min-height:44px;padding:6px 52px;color:inherit;text-decoration:none;font:800 16px/1.2 "Baloo 2",Nunito,system-ui,sans-serif;text-align:center}.xbar u{text-underline-offset:3px;text-decoration-thickness:2px}.xbar a:hover u{text-decoration-thickness:3px}.xgift{flex:none;animation:xw 2.4s ease-in-out infinite}@keyframes xw{0%,80%,100%{transform:rotate(0)}85%{transform:rotate(-12deg)}90%{transform:rotate(10deg)}95%{transform:rotate(-6deg)}}.xs{display:none}.xclose{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:32px;height:32px;border-radius:50%;border:0;background:#fff;color:#3A2A00;font:800 20px/1 Nunito,sans-serif;cursor:pointer}@media(max-width:520px){.xl{display:none}.xs{display:inline}.xbar a{font-size:14px;padding:6px 46px 6px 12px;justify-content:flex-start;text-align:left}}@media(prefers-reduced-motion:reduce){.xgift{animation:none}}.nav .dd{position:relative}.nav .ddb{display:inline-flex;align-items:center;gap:4px;background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:8px 12px;border-radius:999px}.nav .ddb svg{transition:transform .2s}.nav .ddb:hover,.nav .dd:focus-within .ddb{background:rgba(255,255,255,.12)}.nav .ddm{position:absolute;left:50%;top:calc(100% + 10px);transform:translate(-50%,6px);min-width:250px;background:#fff;border-radius:20px;padding:8px;box-shadow:0 24px 50px rgba(8,40,48,.3);opacity:0;visibility:hidden;transition:opacity .18s,transform .18s,visibility .18s;z-index:40}.nav .ddm::before{content:"";position:absolute;left:0;right:0;top:-12px;height:12px}.nav .dd:hover .ddm,.nav .dd:focus-within .ddm,.nav .dd.open .ddm{opacity:1;visibility:visible;transform:translate(-50%,0)}.nav .dd:hover .ddb svg,.nav .dd.open .ddb svg{transform:rotate(180deg)}.nav .ddm a{display:block;padding:10px 14px;border-radius:14px;color:#0E2A33!important;text-decoration:none;background:none!important}.nav .ddm a:hover{background:#E9F8EE!important}.nav .ddm b{display:block;font:800 17px/1.2 "Baloo 2",Nunito,system-ui,sans-serif}.nav .ddm small{display:block;color:#5B7178;font:600 13px/1.3 Nunito,sans-serif}.logo svg{width:38px;height:38px}.logo .lgeye{width:.92em;height:.92em;display:inline-block;vertical-align:-.1em;margin:0 .02em;overflow:visible}.logo{flex:none}.logo .lw{letter-spacing:-.5px;line-height:1;white-space:nowrap;display:inline-flex;align-items:center}.logo .lw b{color:var(--lily,#17964A);font-weight:800}.nav .logo .lw b,.fbrand .logo .lw b,.mmenu .logo .lw b{color:#7EE2A3}
.nav nav{display:flex;gap:4px;margin-left:auto;font-weight:800}
.nav nav a{text-decoration:none;opacity:.9}.nav nav a{position:relative;padding:6px 10px;border-radius:999px;transition:background .2s,opacity .2s}.nav nav a:hover{opacity:1;background:rgba(255,255,255,.14)}.nav nav a[aria-current]{background:rgba(255,255,255,.18);opacity:1}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:0 22px;border-radius:16px;background:var(--sun);color:#3A2A00;font:800 20px "Baloo 2",Nunito,system-ui,sans-serif;text-decoration:none;box-shadow:0 5px 0 #D9A000;transition:transform .12s,box-shadow .12s;white-space:nowrap}
.cta:hover{transform:translateY(-2px);box-shadow:0 7px 0 #D9A000}.cta:active{transform:translateY(3px);box-shadow:0 2px 0 #D9A000}
.cta.green{background:var(--lily);color:#fff;box-shadow:0 5px 0 var(--lilyd)}
.cta.ghost{background:transparent;color:#fff;box-shadow:inset 0 0 0 2px rgba(255,255,255,.6)}
.cta.sm{min-height:42px;font-size:17px;padding:0 16px}
.band{padding:clamp(48px,7vw,96px) 0}
.kicker{font-weight:800;color:var(--pond);font-size:15px;margin-bottom:8px}
h2{font-size:clamp(32px,4.4vw,48px)}
.lead{font-size:clamp(18px,2vw,20px);color:var(--soft);max-width:60ch}
footer{background:var(--deep);color:#d7eef0;padding:40px 0 60px;font-size:15px;position:relative}
footer a{color:#fff}

.burger{display:none;width:46px;height:46px;border:0;border-radius:14px;background:rgba(255,255,255,.14);cursor:pointer;flex-direction:column;align-items:center;justify-content:center;gap:5px}
.burger i{display:block;width:22px;height:3px;border-radius:3px;background:#fff}
.mmenu[hidden]{display:none!important}
.mmenu{position:fixed;inset:0;z-index:70;background:var(--deep);color:#fff;display:flex;flex-direction:column;height:100dvh;padding:max(12px,env(safe-area-inset-top)) max(5vw,18px) max(14px,env(safe-area-inset-bottom));overflow-y:auto;background-image:radial-gradient(circle at 85% 105%,rgba(46,158,91,.35) 0 160px,transparent 161px),radial-gradient(circle at 0% 0%,rgba(255,255,255,.06) 0 220px,transparent 221px)}
.mtop{display:flex;align-items:center;justify-content:space-between;margin-bottom:4px}.mtop .logo{color:#fff}
.mclose{width:46px;height:46px;border:0;border-radius:14px;background:rgba(255,255,255,.12);color:#fff;font-size:30px;line-height:1;cursor:pointer}
.mlabel{font:800 12px Nunito;letter-spacing:.08em;text-transform:uppercase;color:#9fd6dc;margin:12px 0 6px}
.vgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.vsq{display:flex;flex-direction:row;align-items:center;gap:10px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:9px 10px;text-decoration:none;color:#fff;font:800 16px/1.05 "Baloo 2",Nunito,system-ui,sans-serif;min-height:56px}.vsq:active{transform:scale(.97)}
.vsq .vic{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;color:#fff;font:800 14px "Baloo 2",Nunito,system-ui,sans-serif}
.glist{display:flex;gap:10px}.glist a{flex:1;text-align:center;background:var(--lily);color:#fff;border-radius:16px;padding:9px;text-decoration:none;font:800 19px "Baloo 2",Nunito,system-ui,sans-serif;box-shadow:0 4px 0 var(--lilyd)}
.mlinks{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:4px}.mlinks a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff;text-decoration:none;font:800 14px/1.1 "Baloo 2",Nunito,system-ui,sans-serif;padding:10px 2px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:16px;text-align:center;min-height:62px}.mlinks a svg{width:22px;height:22px}
.mcta{display:flex;flex-direction:column;gap:6px;margin-top:auto;padding-top:14px;position:relative}.mcta .cta{width:100%}.mlogin{color:#fff;text-align:center;font-weight:800;padding:6px}.minst{background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.35);border-radius:999px;font:800 17px "Baloo 2",Nunito,system-ui,sans-serif;cursor:pointer;padding:10px}.minst[hidden],[data-install][hidden]{display:none!important}
.mpeek{position:absolute;right:14px;top:-50px;line-height:0;pointer-events:auto}.mpeek .fk{width:66px;height:66px}@media (max-width:370px){.vsq{font-size:14.5px;gap:8px}.vsq .vic{width:30px;height:30px}}.mcount{margin-top:16px;display:flex;align-items:center;justify-content:space-between;gap:10px;background:linear-gradient(135deg,#FF8A5B,#FF5A36);border-radius:20px;padding:14px 16px;box-shadow:0 5px 0 #C9401F}.mcount[hidden]{display:none}.mcount div{display:flex;align-items:baseline;gap:8px}.mcount b{font:800 40px/1 "Baloo 2",Nunito,sans-serif;font-variant-numeric:tabular-nums}.mcount span{font-weight:800;font-size:15px;line-height:1.15;max-width:12ch}.mcount a{color:#fff;font-weight:800;font-size:13px;white-space:nowrap}@media (max-height:700px){.mcount{display:none!important}}.mprice{text-align:center;font-weight:700;font-size:14px;color:#cfe9ec;margin-bottom:4px}@media (max-height:620px){.mlabel{margin:8px 0 4px}.vsq{min-height:48px;padding:7px 9px}.mlinks a{min-height:52px}.mpeek{display:none}}
.ftop{position:relative;height:0}
.blocks{position:absolute;right:max(5vw,18px);bottom:-1px;display:flex;align-items:flex-end;gap:0}
.blk{display:grid;place-items:center;font:800 26px/1 "Baloo 2",Nunito,system-ui,sans-serif;color:#fff;border-radius:14px;box-shadow:inset 0 -6px 0 rgba(0,0,0,.15)}
.blk.a{width:74px;height:74px;background:var(--coral);transform:rotate(-6deg);margin-right:-10px}
.blk.b{width:62px;height:62px;background:#7B5CE0;transform:rotate(5deg);margin-left:-10px}
.blk.c{width:46px;height:46px;background:var(--sun);color:#3A2A00;font-size:20px;position:absolute;left:-4px;bottom:74px;transform:rotate(-12deg)}
.blocks .fk-peek{margin:0 -4px}
@media(max-width:820px){.nav nav{display:none}.nav .cta.sm{margin-left:auto;white-space:nowrap;flex:none}@media(max-width:380px){.nav .logo{font-size:20px}.nav .cta.sm{padding:8px 11px;font-size:14px}.nav .wrap{padding:0 14px}}@media(max-width:520px){.nav .wrap{gap:10px}.nav .burger{flex:none}.nav .cta.sm{font-size:15px;padding:9px 14px;line-height:1.1}.nav .loginic{width:38px;height:38px;margin-left:6px}}.burger{display:flex}.blocks{right:12px;transform:scale(.8);transform-origin:100% 100%}}
footer details.fsec{background:none;border:0;border-bottom:1px solid rgba(255,255,255,.15);border-radius:0;box-shadow:none;margin:0;padding:14px 0}footer .fsec summary{font:800 20px "Baloo 2",Nunito,system-ui,sans-serif;color:#fff;cursor:pointer;list-style:none;display:flex;justify-content:space-between}footer .fsec summary::after{content:"";width:9px;height:9px;border-right:3px solid currentColor;border-bottom:3px solid currentColor;transform:rotate(45deg);display:inline-block;margin-left:10px;transition:transform .2s}footer .fsec[open] summary::after{transform:rotate(-135deg)}footer .fsec summary::-webkit-details-marker{display:none}footer .fsec ul{margin:10px 0 0;padding-left:18px}footer .fsec li{margin:6px 0}
footer details.fsec ul{list-style:none;padding:0;margin:8px 0 0}footer details.fsec a{text-decoration:none;color:rgba(255,255,255,.82)}footer details.fsec a{display:inline-block;transition:color .15s,transform .15s}footer details.fsec a:hover,footer details.fsec a:focus-visible{color:#FFE08A;transform:translateX(4px);text-decoration:none}@media(prefers-reduced-motion:reduce){footer details.fsec a{transition:none}footer details.fsec a:hover{transform:none}}
@media(min-width:900px){footer details.fsec{border-bottom:0;padding:0}}
.bew{display:flex;gap:26px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:28px;padding:26px 30px}.bewn{flex:none;font:800 clamp(56px,9vw,92px)/1 'Baloo 2';color:var(--lily);font-variant-numeric:tabular-nums}.bew h2{margin:0 0 6px}@media(max-width:640px){.bew{flex-direction:column;align-items:flex-start;gap:8px;padding:22px}}.pmee{text-align:center;margin:18px 0 0;font-weight:700;color:var(--soft)}.pmee a{font-weight:800}.fbrand{text-align:center;margin-top:28px}.fbrand .logo{justify-content:center}.fco{font-size:13px;opacity:.85}
@media(min-width:900px){footer .wrap{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}footer .fsec{border:0}footer .fsec summary{pointer-events:none}footer .fsec summary::after{display:none}.fbrand{grid-column:1/-1}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
'''
ACC={'muts':'<path d="M17 27C24 10 46 2 66 6c10 2 18 8 22 16l-9 3c-4-6-10-9-16-9-14 0-30 5-38 13z" fill="#E53935"/><path d="M66 6c10 2 18 8 22 16" stroke="#B71C1C" stroke-width="2" fill="none" opacity=".5"/><path d="M14 30c10-9 34-15 56-10" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="88" cy="24" r="6.5" fill="#fff"/>',
 'pet':'<path d="M30 22c4-14 36-14 40 0z" fill="#FF5A36"/><path d="M66 21c8 0 14 1 16 4H64z" fill="#C9401F"/><circle cx="50" cy="10" r="3" fill="#C9401F"/>',
 'bril':'<g><circle cx="31" cy="34" r="11" fill="#0E2A33" opacity=".88"/><circle cx="69" cy="34" r="11" fill="#0E2A33" opacity=".88"/><path d="M42 33h16" stroke="#0E2A33" stroke-width="3"/></g>',
 'leesbril':'<g fill="none" stroke="#0E2A33" stroke-width="3"><circle cx="31" cy="34" r="11"/><circle cx="69" cy="34" r="11"/><path d="M42 33h16"/></g>',
 'kroon':'<path d="M32 22l4-16 8 9 6-11 6 11 8-9 4 16z" fill="#FFC531" stroke="#D99A00" stroke-width="2" stroke-linejoin="round"/>',
 'hoed':'<path d="M22 20l28-12 28 12-28 10z" fill="#0E2A33"/><path d="M36 24v8c8 4 20 4 28 0v-8" fill="#0E2A33"/><path d="M74 20v14" stroke="#FFC531" stroke-width="3"/><circle cx="74" cy="36" r="3" fill="#FFC531"/>',
 'tas':'<path d="M82 46c8 2 10 10 8 22l-8 2z" fill="#2B7DE9"/><path d="M78 44c-4 8-4 18 0 26" stroke="#1A5FBF" stroke-width="4" fill="none"/>',
 'strik':'<path d="M50 84l-14-7v14zM50 84l14-7v14z" fill="#E8559A"/><circle cx="50" cy="84" r="4" fill="#C23C7C"/>',
}
def _shade(h,k):
    n=int(h[1:],16);r,g,b=n>>16,(n>>8)&255,n&255
    f=lambda v:max(0,min(255,round(v*(1+k) if k<0 else v+(255-v)*k)))
    return '#%02x%02x%02x'%(f(r),f(g),f(b))
def frog(c='#2FC468',sz=90,cls='',acc=''):
    d,l=_shade(c,-.28),_shade(c,.22)
    cape='<path d="M18 46C2 66 4 86 10 98h80c6-12 8-32-8-52z" fill="#FF5A36"/><path d="M18 46C8 62 8 80 12 96" stroke="#C9401F" stroke-width="3" fill="none"/>' if acc=='cape' else ''
    extra=''.join(ACC.get(a,'') for a in acc.split('+')) if acc else ''
    return (f'<svg class="fk {cls}" width="{sz}" height="{sz}" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="94" rx="28" ry="4.5" fill="rgba(0,0,0,.14)"/><g class="fk-all">{cape}'
      f'<path d="M22 88c-6-2-8-8-3-11 4-2 9 1 10 5zM78 88c6-2 8-8 3-11-4-2-9 1-10 5z" fill="{d}"/><path d="M50 34c-22 0-38 12-38 30 0 16 15 26 38 26s38-10 38-26c0-18-16-30-38-30z" fill="{c}"/><path d="M24 74c7 8 18 11 26 11s19-3 26-11c-6 3-15 5-26 5s-20-2-26-5z" fill="{d}" opacity=".5"/><ellipse cx="27" cy="50" rx="7" ry="3.2" fill="#fff" opacity=".45" transform="rotate(-30 27 50)"/><circle cx="31" cy="34" r="16" fill="{c}"/><circle cx="69" cy="34" r="16" fill="{c}"/><circle cx="31" cy="34" r="12" fill="#fff"/><circle cx="69" cy="34" r="12" fill="#fff"/><g class="fk-pup"><ellipse cx="32.5" cy="35.5" rx="6" ry="6.6" fill="#0E2A33"/><ellipse cx="70.5" cy="35.5" rx="6" ry="6.6" fill="#0E2A33"/><circle cx="34.8" cy="32.6" r="2.2" fill="#fff"/><circle cx="72.8" cy="32.6" r="2.2" fill="#fff"/><circle cx="30.6" cy="38.4" r="1" fill="#fff"/><circle cx="68.6" cy="38.4" r="1" fill="#fff"/></g><g class="fk-lid"><ellipse cx="31" cy="34" rx="12.6" ry="12.6" fill="{c}" transform="scale(1 0)"/><ellipse cx="69" cy="34" rx="12.6" ry="12.6" fill="{c}" transform="scale(1 0)"/></g><circle cx="46" cy="54" r="1.3" fill="{d}"/><circle cx="54" cy="54" r="1.3" fill="{d}"/><ellipse cx="23" cy="62" rx="5.5" ry="3.2" fill="#FF6F91" opacity=".6"/><ellipse cx="77" cy="62" rx="5.5" ry="3.2" fill="#FF6F91" opacity=".6"/>'
      f'<path class="fk-mouth" d="M35 62q15 13 30 0" stroke="#0E2A33" stroke-width="3.6" fill="none" stroke-linecap="round"/>'
      f'{extra}</g></svg>')
FROG=frog(sz=38)
VAK=[('rekenen','Rekenen','#7B5CE0','123'),('taal','Taal','#FF5A36','ab'),('lezen','Begrijpend lezen','#E0A800','Aa'),('woordenschat','Woordenschat','#17964A','?!')]
def vtile(rel,k,n,c,t): return f'<a class="vsq" href="{rel}{ {"rekenen":"rekenen-oefenen","taal":"taal-oefenen","lezen":"begrijpend-lezen-oefenen","woordenschat":"woordenschat-oefenen"}[k] }/"><span class="vic" style="background:{c}">{t}</span><span>{n}</span></a>'
def nav(rel):
    vt=''.join(vtile(rel,*v) for v in VAK)
    return f'''<div class="xbar" id="xbar" hidden><a href="{rel}cadeau/" data-track="Kerstbalk"><span class="xgift" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><rect x="3" y="9" width="18" height="12" rx="2" fill="#FF5A36"/><rect x="2" y="6" width="20" height="5" rx="1.5" fill="#FF7A5C"/><path d="M12 6v15" stroke="#FFC531" stroke-width="3"/><path d="M12 6C9 1 5 3 7 6M12 6c3-5 7-3 5 0" stroke="#FFC531" stroke-width="2" fill="none"/></svg></span><span><span class="xl">Op zoek naar een cadeau</span><span class="xs">Cadeau</span> voor de feestdagen? <u>Geef een Jaarpas</u></span></a><button type="button" class="xclose" aria-label="Balk sluiten">&times;</button></div><header class="nav"><div class="wrap"><a class="logo" href="{rel}"><span class="lw" aria-label="toetskikker">t<svg class="fk lgeye" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11.5" fill="#2FC468"/><circle cx="12" cy="12.6" r="7.6" fill="#fff"/><g class="fk-pup"><circle cx="12.6" cy="13.2" r="3.7" fill="#0E2A33"/><circle cx="13.9" cy="11.7" r="1.25" fill="#fff"/></g><g class="fk-lid"><ellipse cx="12" cy="12.6" rx="8.2" ry="8.2" fill="#2FC468" transform="scale(1 0)"/></g></svg>ets<b>kikker</b></span></a><nav><div class="dd"><button class="ddb" type="button" aria-expanded="false">Groepen<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="ddm"><a href="{rel}groep-7/"><b>Groep 7</b><small>Rustig opbouwen</small></a><a href="{rel}groep-8/"><b>Groep 8</b><small>Klaar voor de toets</small></a></div></div><div class="dd"><button class="ddb" type="button" aria-expanded="false">Oefenen<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="ddm"><a href="{rel}rekenen-oefenen/"><b>Rekenen</b><small>Breuken, procenten, meten</small></a><a href="{rel}taal-oefenen/"><b>Taal</b><small>Spelling en werkwoorden</small></a><a href="{rel}begrijpend-lezen-oefenen/"><b>Begrijpend lezen</b><small>Hoofdgedachte, verwijswoorden</small></a><a href="{rel}woordenschat-oefenen/"><b>Woordenschat</b><small>Woorden en spreekwoorden</small></a><a href="{rel}verkeersexamen-groep-7-oefenen/"><b>Verkeersexamen</b><small>Borden en voorrang</small></a><a href="{rel}oefenen/"><b>Alle uitleg</b><small>Per onderwerp in 3 stappen</small></a></div></div><a href="{rel}doorstroomtoets/">Doorstroomtoets</a><a href="{rel}leraren/">Leraren</a><a href="{rel}#prijzen">Prijzen</a></nav><a class="login" href="{rel}app/#account" data-track="Inloggen (menu)">Inloggen</a><a class="cta sm" href="{rel}app/">Start gratis</a><a class="loginic" href="{rel}app/#account" aria-label="Inloggen" data-track="Inloggen (mobiel)"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4"/></svg></a><button class="burger" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="mMenu"><i></i><i></i><i></i></button></div></header>
<div class="mmenu" id="mMenu" hidden><div class="mtop"><a class="logo" href="{rel}"><span class="lw" aria-label="toetskikker">t<svg class="fk lgeye" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11.5" fill="#2FC468"/><circle cx="12" cy="12.6" r="7.6" fill="#fff"/><g class="fk-pup"><circle cx="12.6" cy="13.2" r="3.7" fill="#0E2A33"/><circle cx="13.9" cy="11.7" r="1.25" fill="#fff"/></g><g class="fk-lid"><ellipse cx="12" cy="12.6" rx="8.2" ry="8.2" fill="#2FC468" transform="scale(1 0)"/></g></svg>ets<b>kikker</b></span></a><button class="mclose" aria-label="Menu sluiten">&times;</button></div>
<div class="mlabel">Groep</div><div class="glist"><a href="{rel}groep-7/">Groep 7</a><a href="{rel}groep-8/">Groep 8</a></div>
<div class="mlabel">Oefenen per vak</div><div class="vgrid">{vt}</div>
<div class="mlabel">Meer</div><nav class="mlinks"><a href="{rel}doorstroomtoets/"><svg viewBox="0 0 24 24" fill="none" stroke="#FFC531" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="16" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/></svg>Toets 2027</a><a href="{rel}leraren/"><svg viewBox="0 0 24 24" fill="none" stroke="#FFC531" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-5 9 5-9 5z"/><path d="M7 11v5c3 2 7 2 10 0v-5"/></svg>Leraren</a><a href="{rel}#prijzen"><svg viewBox="0 0 24 24" fill="none" stroke="#FFC531" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12l-8 8-8-8V4h8z"/><circle cx="8.5" cy="8.5" r="1.5"/></svg>Prijzen</a><a href="{rel}verkeersexamen-groep-7-oefenen/"><svg viewBox="0 0 24 24" fill="none" stroke="#FFC531" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 16H3z"/><path d="M12 10v4"/><circle cx="12" cy="16.5" r=".6"/></svg>Verkeer</a></nav>
<div class="mcount" data-date="2027-01-25" hidden><div><b class="mcd">0</b><span>dagen tot de doorstroomtoets</span></div><a href="{rel}doorstroomtoets/">Wanneer precies?</a></div><div class="mcta"><div class="mprice">7 dagen gratis, daarna €4,95 per maand</div><a class="cta" href="{rel}app/">Start 7 dagen gratis</a><button class="mlogin minst" type="button" data-install hidden>Zet de app op je telefoon</button><a class="mlogin" href="{rel}app/#account">Inloggen</a><div class="mpeek"><span data-kwaak="Hoi!">{frog(sz=66)}</span></div></div></div>'''
def foot(rel):
    sk=''.join(f'<li><a href="{rel}oefenen/{u["slug"]}/">{E(u["titel"])}</a></li>' for k,u in [x for x in UITLEG.items() if x[0] in ('procenten','breuken','kommagetallen','werkwoorden','spelling','hoofdgedachte')])
    return f'''<div class="ftop"><div class="blocks" aria-hidden="true"><span class="blk a">123</span><span class="fk-peek" data-kwaak="Kwaak!">{frog(sz=96)}</span><span class="blk b">ab</span><span class="blk c">%</span></div></div><footer><div class="wrap">
<details class="fsec"><summary>Toetskikker</summary><ul><li><a href="{rel}app/">Naar de app</a></li><li><a href="{rel}#over">Over Toetskikker</a></li><li data-install hidden><a href="{rel}app/">Zet de app op je telefoon</a></li><li><a href="{rel}#prijzen">Prijzen</a></li><li><a href="{rel}leraren/">Voor leraren</a></li><li><a href="{rel}#faq">Veelgestelde vragen</a></li><li><a href="{rel}werkbladen/">Gratis werkbladen</a></li><li><a href="{rel}cadeau/">Cadeaubon</a></li><li><a href="{rel}meespringen/">Meespringpas</a></li><li><a href="{rel}verkeersexamen-groep-7-oefenen/">Verkeersexamen</a></li></ul></details>
<details class="fsec"><summary>Groepen en toetsen</summary><ul><li><a href="{rel}groep-7/">Groep 7</a></li><li><a href="{rel}groep-8/">Groep 8</a></li><li><a href="{rel}doorstroomtoets/">Doorstroomtoets 2027</a></li><li><a href="{rel}cito-doorstroomtoets-oefenen/">Cito oefenen</a></li><li><a href="{rel}iep-oefenen/">IEP oefenen</a></li><li><a href="{rel}route-8-oefenen/">Route 8 oefenen</a></li></ul></details>
<details class="fsec"><summary>Uitleg per onderwerp</summary><ul>{sk}<li><a href="{rel}oefenen/">Alle uitleg</a></li></ul></details>
<details class="fsec"><summary>Service</summary><ul><li><a href="{rel}privacy.html#contact">Contact</a></li><li><a href="{rel}voorwaarden/#klacht">Klacht melden</a></li><li><a href="{rel}privacy.html">Privacy</a></li><li><a href="{rel}voorwaarden/">Voorwaarden</a></li><li><a href="{rel}veiligheid/">Veiligheid</a></li><li><a href="{rel}verwerkersovereenkomst/">Voor scholen: verwerkersovereenkomst</a></li><li><a href="{rel}toegankelijkheid/">Toegankelijkheid</a></li><li><a href="{rel}herroepen/">Aankoop herroepen</a></li><li><a href="mailto:hallo@toetskikker.nl">hallo@toetskikker.nl</a></li></ul></details>
<div class="fbrand"><a class="logo" href="{rel}" style="color:#fff"><span class="lw" aria-label="toetskikker">t<svg class="fk lgeye" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11.5" fill="#2FC468"/><circle cx="12" cy="12.6" r="7.6" fill="#fff"/><g class="fk-pup"><circle cx="12.6" cy="13.2" r="3.7" fill="#0E2A33"/><circle cx="13.9" cy="11.7" r="1.25" fill="#fff"/></g><g class="fk-lid"><ellipse cx="12" cy="12.6" rx="8.2" ry="8.2" fill="#2FC468" transform="scale(1 0)"/></g></svg>ets<b>kikker</b></span></a><p>Reclamevrij oefenen voor de doorstroomtoets in groep 7 en 8.</p><p class="fco">{COMPANY}</p><p class="fco">© 2026 Toetskikker · Teksten en vragen mogen niet worden gebruikt voor tekst- en datamining of het trainen van AI.</p></div></div></footer>'''

PRODUCTS=[('Maandpas','4,95','Alles voor al je kinderen. Pauzeren of opzeggen met één klik.',True),
 ('Toetspas','34,95','Liever één keer betalen? Geldig tot en met de doorstroomtoets van dit schooljaar, met proeftoetsen, uitleg en printbladen.',False),
 ('Jaarpas','49','Een heel jaar alles voor al je kinderen, ook tafels, zomer en brugklas. Eén keer betalen, geen abonnement.',False),
 ('Uitbreiding','14,95','Heb je de toetspas al? Dan krijg je hiermee ook het tafeldiploma, de brugklas-starter en het zomerpakket.',False)]
FAQ=[('Kan ik altijd opzeggen?','Ja. De maandpas zeg je met één klik op in de app. Er is geen opzegtermijn en geen jaarcontract. Je kunt ook pauzeren, bijvoorbeeld in de zomer. Liever geen abonnement? Kies de Jaarpas (€49). Die betaal je één keer en stopt vanzelf na een jaar.'),
 ('Kan ik het eerst proberen?','Ja. De eerste 7 dagen kan je kind alles gratis gebruiken, zonder betaalgegevens. Daarna blijft 1 sprong per dag gratis. Het betaalde deel geldt voor al je kinderen.'),
 ('Past het zich aan mijn kind aan?','Ja. Elk onderdeel heeft een eigen niveau. Gaat het goed, dan worden de vragen moeilijker. Lukt het twee keer niet, dan doet de kikker een som voor en volgt een makkelijkere vraag.'),
 ('Sluit het aan op de doorstroomtoets?','Je kind oefent rekenen, taalverzorging en begrijpend lezen in de vorm van de doorstroomtoets. Je kiest welke toets de school doet: Leerling in beeld (Cito), IEP, Route 8, Dia of de DOE-toets. Het is een oefenapp, geen officiële toets.'),
 ('Is het veilig en wat gebeurt er met de gegevens?','Er is geen reclame, geen chat en geen contact met anderen. Je kind gebruikt alleen een bijnaam. Kopen en instellingen zitten achter jouw pincode. Met account staan de oefenresultaten in de EU. We verkopen nooit gegevens en je kunt alles downloaden of verwijderen.'),
 ('Wat als het niet bevalt?','Binnen 14 dagen na aankoop krijg je je geld terug. Dat regel je zonder inloggen op de pagina Aankoop herroepen, onderaan elke pagina.'),
 ('Werkt het op tablet, telefoon en computer?','Ja. Toetskikker werkt in de browser en je zet het met één tik op je beginscherm als app. Ook offline.')]

def landing():
    MAINLIST=['Rekenen, taal en begrijpend lezen, met proeftoetsen in de vorm van de toets van jouw school','Uitleg, hints en een app die meegroeit met je kind','Elke maand een nieuw maandthema met nieuwe teksten','Tafeldiploma, brugklas-starter en zomerpakket zitten erbij','Voor al je kinderen, ook op tablet en telefoon','Je prijs blijft gelijk zolang je lid bent']
    chk='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" stroke="#17964A" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    def card(n,p,d,m):
        if not m: return f'<div class="prod"><div><b>{E(n)}</b><p>{E(d)}</p></div><div class="price">€{p}</div></div>'
        li=''.join(f'<li>{chk}{E(x)}</li>' for x in MAINLIST)
        return f'<div class="prod main"><span class="badge">Onze aanrader</span><div class="mainl"><b>{E(n)}</b><div class="price big">€{p} <small>per maand</small></div><ul class="chk">{li}</ul></div><div class="mainr"><a class="cta" href="app/">Start 7 dagen gratis</a><small>Eerst 7 dagen gratis proberen, zonder betaalgegevens. Daarna kies je zelf. Pauzeren of opzeggen met één klik.</small></div></div>'
    _li=lambda L:''.join(f'<li>{chk}{E(x)}</li>' for x in L)
    _same=['Alles voor groep 7 en 8, met proeftoetsen','Ook tafeldiploma, zomerpakket en brugklas-starter','Voor al je kinderen, op tablet, telefoon en computer']
    prods=f'''<div class="p2"><div class="pc main"><span class="badge">Onze aanrader</span><b class="pn">Jaarpas</b><div class="price big">€49 <small>voor een heel jaar</small></div><p class="psave">Je bespaart €10,40 vergeleken met 12 losse maanden.</p><ul class="chk">{_li(['Eén keer betalen, stopt vanzelf na een jaar']+_same)}</ul><a class="cta" href="app/">Start 7 dagen gratis</a></div><div class="pc"><b class="pn">Maandpas</b><div class="price big">€4,95 <small>per maand</small></div><p class="psave">Opzeggen of pauzeren met één klik.</p><ul class="chk">{_li(['Per maand opzegbaar, zonder opzegtermijn']+_same)}</ul><a class="cta ghost" href="app/">Start 7 dagen gratis</a></div></div><div class="prod pseason" data-season="8-10" hidden><div><b>Toetspas</b><p>Alleen groep 8 en alleen tot de toets? Eén keer betalen, geldig tot en met de doorstroomtoets van dit schooljaar.</p></div><div class="price">€34,95</div></div><p class="pmee">Past het nu niet in het budget? Met de <a href="meespringen/">Meespringpas</a> oefent je kind een jaar gratis.</p>'''
    faq=''.join(f'<details><summary>{E(q)}</summary><p>{E(a)}</p></details>' for q,a in FAQ)
    groups={'rekenen':[], 'taal':[], 'lezen':[]}
    for k,u in UITLEG.items():
        if u['sub'] in groups: groups[u['sub']].append(u)
    _cnt={k:sum(1 for u in UITLEG.values() if u['sub']==k) for k in ('rekenen','taal','lezen')}
    skills=''.join(f'<a class="vt reveal" href="{h}/"><span class="vti" style="background:{c}">{t}</span><span><b>{n}</b><small>{d}</small></span><i aria-hidden="true">&rarr;</i></a>' for h,n,c,t,d in [('rekenen-oefenen','Rekenen','#7B5CE0','123',f"{_cnt['rekenen']} onderwerpen, van breuken tot grafieken"),('taal-oefenen','Taal','#FF5A36','ab',f"{_cnt['taal']} onderwerpen, met werkwoordspelling"),('begrijpend-lezen-oefenen','Begrijpend lezen','#E0A800','Aa',f"{_cnt['lezen']} onderwerpen, van hoofdgedachte tot conclusie"),('woordenschat-oefenen','Woordenschat','#17964A','?!','Woorden, spreekwoorden en betekenis')])
    ld={"@context":"https://schema.org","@graph":[
      {"@type":"Organization","name":"Toetskikker","url":"https://toetskikker.nl/","logo":"https://toetskikker.nl/icon-512.png","email":"hallo@toetskikker.nl","address":{"@type":"PostalAddress","streetAddress":"Stephanusstraat 21","postalCode":"6363 BM","addressLocality":"Wijnandsrade","addressCountry":"NL"}},
      {"@type":"Product","name":"Toetskikker maandpas","description":"Reclamevrij oefenen voor de doorstroomtoets voor het hele gezin, maandelijks opzegbaar.","brand":{"@type":"Brand","name":"Toetskikker"},"offers":{"@type":"Offer","price":"4.95","priceCurrency":"EUR","availability":"https://schema.org/InStock","url":"https://toetskikker.nl/#prijzen"}},
      {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in FAQ]}]}
    page=f'''<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Toetskikker | Oefenen voor de doorstroomtoets, zonder reclame</title>
<meta name="description" content="Oefen voor de doorstroomtoets in groep 7 en 8: rekenen, taal en begrijpend lezen. Reclamevrij, €4,95 per maand voor het hele gezin. 7 dagen gratis.">
<link rel="canonical" href="https://toetskikker.nl/">
<meta property="og:title" content="Toetskikker: oefenen voor de doorstroomtoets">
<meta property="og:description" content="Reclamevrij, €4,95 per maand, 7 dagen gratis. Met overzicht voor ouders en leraren.">
<meta property="og:image" content="https://toetskikker.nl/icon-512.png"><meta property="og:url" content="https://toetskikker.nl/"><meta property="og:type" content="website">
<meta name="theme-color" content="#0B4A57">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src \'self\' \'unsafe-inline\'; font-src \'self\'; img-src 'self' data:; connect-src 'self' https://kkigybjlqkebbcwziqae.supabase.co; base-uri 'self'; form-action 'self'">
<link rel="stylesheet" href="kikker.css">
<link rel="icon" href="icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="icon-192.png"><link rel="manifest" href="manifest.json">
{FONTS}
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>
<style>
/* VOICE: warm en eerlijk naar ouders, speels door de kikker
   IDEA: de vijver uit de app; elke sectie is een blad waarop de kikker landt
   PICTURE: 3D-vijver (Three.js) met dobberende lelieblaadjes, kikker springt erover (GSAP)
   COLOUR and TYPE: vijverblauw, leliegroen, zonnegeel; Baloo 2 + Nunito
   LAYOUT: hero met vijver, belofte, stappen, ouders, vergelijking, prijzen, scholen, FAQ */
{BASE_CSS}
.hero{{position:relative;background:var(--pond);color:#fff;overflow:hidden;min-height:min(72vh,640px);display:flex;align-items:center}}
#pond{{position:absolute;inset:0;width:100%;height:100%;display:block;background:#1290A0 url(img/hero-poster.webp) center/cover no-repeat}}
.hero::after{{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(90deg,rgba(8,58,68,.82) 0%,rgba(8,58,68,.5) 40%,rgba(8,58,68,0) 64%),linear-gradient(0deg,rgba(8,58,68,.45),rgba(8,58,68,0) 35%)}}
.hero .wrap{{position:relative;z-index:2;width:100%;padding-top:24px;padding-bottom:110px}}
.hero h1{{font-size:clamp(40px,4.6vw,64px);max-width:none;text-shadow:0 2px 24px rgba(0,40,50,.35)}}
.hero .sub{{font-size:clamp(18px,2.2vw,22px);max-width:40ch;margin:16px 0 26px;opacity:.95}}
.hero .ctas{{display:flex;gap:12px;flex-wrap:wrap}}
.trust{{display:flex;gap:18px;flex-wrap:wrap;margin-top:22px;font-weight:800;font-size:15px;opacity:.92}}
.trust span{{display:inline-flex;align-items:center;gap:7px}}.hero h1 .hl{{color:#FFE08A;white-space:nowrap}}
#heroFrog{{position:absolute;z-index:3;width:110px;height:110px;left:62%;bottom:120px;filter:drop-shadow(0 10px 14px rgba(0,30,40,.35));pointer-events:none}}
.promise{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;position:relative;z-index:3}}
.pcard{{background:var(--card);border-radius:24px;padding:22px;box-shadow:0 18px 40px rgba(17,48,58,.12);border:1px solid var(--line)}}
.pcard b{{display:block;font:800 24px/1.1 "Baloo 2",Nunito,system-ui,sans-serif;margin-bottom:6px}}.pcard p{{margin:0;color:var(--soft)}}
.steps{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;margin-top:34px;counter-reset:s}}
.step{{position:relative;padding:22px 22px 22px 22px;border-radius:22px;background:var(--tint)}}
.step::before{{counter-increment:s;content:counter(s);position:absolute;top:-18px;left:18px;width:44px;height:44px;border-radius:50%;background:var(--lily);color:#fff;font:800 24px/44px "Baloo 2",Nunito,system-ui,sans-serif;text-align:center;box-shadow:0 4px 0 var(--lilyd)}}
.step h3{{font-size:24px;margin:14px 0 6px}}.step p{{margin:0;color:var(--soft)}}
.demo{{display:grid;grid-template-columns:auto 1fr;gap:36px;align-items:center;margin-top:34px}}.phone{{position:relative;width:262px;padding:11px;border-radius:46px;background:linear-gradient(145deg,#2A3B42,#0B161A 60%,#1C2A30);box-shadow:inset 0 0 0 2px #3B4E55,inset 0 0 0 5px #0B161A,0 40px 70px -30px rgba(14,42,51,.65),0 0 0 1px rgba(0,0,0,.25)}}.scr{{position:relative;border-radius:36px;overflow:hidden;background:#0B4A57}}.sbar{{position:relative;height:34px;display:flex;align-items:center;justify-content:space-between;padding:0 22px 0 26px;color:#fff;font:800 13px Nunito,sans-serif;background:#0B4A57}}.sbar .sic{{display:flex;gap:5px;align-items:center}}.isl{{position:absolute;left:50%;top:8px;transform:translateX(-50%);width:78px;height:22px;border-radius:999px;background:#05090B}}.dapp [hidden]{{display:none!important}}.dapp{{position:relative;aspect-ratio:390/760;background:#F8F6F0;display:flex;flex-direction:column;overflow:hidden;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:manipulation;text-align:left;font-family:Nunito,system-ui,sans-serif;color:#0E2A33}}.dapp.user{{cursor:default}}.dtop{{background:#0B4A57;padding:6px 14px 14px;display:flex;align-items:center;gap:10px}}.ddots{{flex:1;display:flex;gap:5px}}.ddots i{{flex:1;height:7px;border-radius:9px;background:rgba(255,255,255,.18);transition:background .3s}}.ddots i.now{{background:#7EE2A3}}.ddots i.done{{background:#2FC468}}.dstar{{display:flex;align-items:center;gap:4px;background:rgba(255,255,255,.12);border-radius:999px;padding:3px 9px 3px 7px;color:#fff;font:800 13px Nunito,sans-serif;transition:transform .2s}}.dstar.pop{{transform:scale(1.25)}}.dstar b{{font-variant-numeric:tabular-nums}}.dbody{{flex:1;padding:16px 14px 18px;display:flex;flex-direction:column;gap:12px}}.dbody.in{{animation:din .35s ease-out}}@keyframes din{{from{{opacity:0;transform:translateX(18px)}}}}.dvak{{font:800 11px Nunito,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#17964A}}.dq{{margin:0;font:800 19px/1.2 "Baloo 2",Nunito,sans-serif}}.dq b{{color:#0B4A57;background:#FFF1C4;border-radius:6px;padding:0 3px;margin-right:1px}}.dans{{display:grid;grid-template-columns:1fr 1fr;gap:8px}}.dans.two{{grid-template-columns:1fr}}.dans button{{font:800 16px "Baloo 2",Nunito,sans-serif;color:#0E2A33;background:#fff;border:2px solid #E5E0D4;border-bottom-width:4px;border-radius:14px;padding:10px 6px;cursor:inherit;transition:transform .12s,background .2s,border-color .2s}}.dans.two button{{font-size:14px;text-align:left;padding:10px 12px}}.dans button.press{{transform:scale(.95)}}.dans button.ok{{background:#2FC468;border-color:#17964A;color:#fff;animation:dok .4s}}.dans button.no{{background:#FFE4DC;border-color:#FF5A36;color:#B33A1E;animation:dno .35s}}@keyframes dok{{50%{{transform:scale(1.07)}}}}@keyframes dno{{25%{{transform:translateX(-5px)}}75%{{transform:translateX(5px)}}}}.dhint{{display:flex;gap:8px;align-items:flex-end;animation:din .3s ease-out}}.dhint p{{margin:0;background:#fff;border:2px solid #FFC531;border-radius:14px 14px 14px 4px;padding:8px 10px;font-size:13px;font-weight:700;line-height:1.35}}.dfrog{{flex:none;width:40px;line-height:0}}.dfrog svg{{width:100%;height:auto}}.dend{{position:absolute;inset:0;background:#0B4A57;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;gap:6px;animation:din .4s ease-out}}.dend .big{{width:96px;animation:dhop 1s ease-in-out infinite}}@keyframes dhop{{50%{{transform:translateY(-10px)}}}}.dend b{{font:800 26px "Baloo 2",Nunito,sans-serif;color:#FFE08A}}.dend p{{margin:0 0 8px;font-weight:700;font-size:14px;opacity:.85}}.dgo{{background:#FFC531;color:#3A2A00;font:800 16px "Baloo 2",Nunito,sans-serif;padding:9px 18px;border-radius:999px;text-decoration:none;box-shadow:0 3px 0 #C99300}}.dfinger{{position:absolute;left:0;top:0;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:rgba(14,42,51,.28);border:3px solid rgba(255,255,255,.95);box-shadow:0 4px 12px rgba(0,0,0,.25);opacity:0;transition:transform .6s cubic-bezier(.5,0,.2,1),opacity .25s,scale .15s;pointer-events:none}}.dfinger.on{{opacity:1}}.dfinger.press{{scale:.75}}.dtap{{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);white-space:nowrap;background:#0E2A33;color:#fff;font:800 12px Nunito,sans-serif;padding:6px 12px;border-radius:999px;box-shadow:0 6px 16px rgba(0,0,0,.2);animation:dpulse 2s ease-in-out infinite;pointer-events:none}}.dapp.user .dtap,.dapp.fin .dtap{{display:none}}@keyframes dpulse{{50%{{transform:translateX(-50%) translateY(-3px)}}}}.hbar{{position:absolute;left:50%;bottom:7px;transform:translateX(-50%);width:96px;height:4px;border-radius:9px;background:rgba(14,42,51,.55)}}.pbtn{{position:absolute;width:3px;border-radius:3px;background:#22323A}}.pb1{{left:-3px;top:110px;height:30px}}.pb2{{left:-3px;top:156px;height:52px}}.pb3{{right:-3px;top:140px;height:74px}}.demot b{{font:800 28px/1.1 "Baloo 2",Nunito,sans-serif;display:block;margin-bottom:8px}}.demot p{{font-size:18px;color:var(--soft);margin:0 0 18px;max-width:42ch}}@media(max-width:759px){{.demo{{grid-template-columns:1fr;justify-items:center;text-align:center;gap:18px}}.phone{{width:236px}}.demot p{{margin-left:auto;margin-right:auto}}}}.skills{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:28px}}.vt{{display:flex;align-items:center;gap:14px;background:var(--card);border:2px solid var(--line);border-radius:22px;padding:16px 18px;text-decoration:none;color:var(--ink);transition:transform .15s,border-color .15s}}.vt:hover{{transform:translateY(-3px);border-color:var(--lily)}}.vt .vti{{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;color:#fff;font:800 18px "Baloo 2",Nunito,sans-serif}}.vt b{{display:block;font:800 21px/1.1 "Baloo 2",Nunito,sans-serif}}.vt small{{color:var(--soft);font-weight:600}}.vt i{{margin-left:auto;font-style:normal;font-weight:800;color:var(--lily);font-size:22px}}
.sk{{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:20px}}.sk h3{{font-size:26px}}.sk ul{{margin:10px 0 0;padding-left:18px}}.sk li{{margin:4px 0}}
.parents{{background:var(--deep);color:#fff}}.parents .lead{{color:#cfe7ea}}.parents .kicker{{color:var(--sun)}}
.pgrid{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:28px}}
.pf{{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:20px;padding:18px 20px}}.pf b{{font:800 22px "Baloo 2",Nunito,system-ui,sans-serif;display:block}}.pf p{{margin:4px 0 0;color:#cfe7ea}}
.mail{{background:#fff;color:var(--ink);border-radius:20px;padding:18px 20px;margin-top:22px;max-width:520px;box-shadow:0 18px 40px rgba(0,0,0,.25)}}
.mail small{{color:var(--soft)}}.mail p{{margin:8px 0 0}}
table{{width:100%;border-collapse:collapse;margin-top:26px;background:var(--card);border-radius:20px;overflow:hidden;border:1px solid var(--line)}}
th,td{{padding:14px 16px;text-align:left;border-bottom:1px solid var(--line)}}th{{font:800 18px "Baloo 2",Nunito,system-ui,sans-serif}}td:nth-child(2){{background:color-mix(in srgb,var(--lily) 8%,#fff);font-weight:800}}
.yes{{color:var(--lilyd)}}.no{{color:var(--coral)}}
.prods{{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;margin-top:28px}}
.prod{{display:flex;justify-content:space-between;gap:14px;min-width:0;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:18px}}.prod p{{margin:4px 0 0;color:var(--soft);font-size:15px}}
.prod.main{{position:relative;border:3px solid var(--pond2);grid-column:1/-1;align-items:center;padding:28px 24px 22px;gap:24px;flex-wrap:wrap}}.prod.main b{{font:800 28px "Baloo 2",Nunito,system-ui,sans-serif}}
.badge{{position:absolute;top:-17px;left:50%;transform:translateX(-50%);background:var(--pond2);color:#fff;font:800 15px "Baloo 2",Nunito,system-ui,sans-serif;padding:6px 16px;border-radius:999px;white-space:nowrap}}
.mainl{{flex:1 1 320px}}.mainr{{flex:0 1 280px;display:flex;flex-direction:column;gap:10px;text-align:center}}.mainr small{{color:var(--soft)}}
.price.big{{font-size:36px;margin:2px 0 8px}}.price small{{font:700 16px Nunito;color:var(--soft)}}
ul.chk{{list-style:none;padding:0;margin:0;display:grid;gap:8px}}ul.chk li{{display:flex;gap:10px;align-items:flex-start;font-weight:700}}ul.chk svg{{flex:none;margin-top:1px}}
.help{{margin-top:20px;color:var(--soft)}}.help a{{color:var(--pond);font-weight:800}}
.ill{{width:64px;height:64px;display:block;margin-bottom:8px;overflow:visible}}.ill.big{{width:110px;height:110px;flex:none}}
.safe{{display:flex;gap:26px;align-items:center}}
.fpeek{{display:block;width:110px;margin:-20px auto 6px}}
@media(max-width:820px){{.safe{{flex-direction:column;align-items:flex-start}}}}
.price{{font:800 26px "Baloo 2",Nunito,system-ui,sans-serif;white-space:nowrap;color:var(--pond)}}
.guar{{display:flex;gap:14px;flex-wrap:wrap;margin-top:18px}}.guar span{{background:var(--tint);border-radius:999px;padding:8px 14px;font-weight:800;font-size:15px}}
.school{{background:var(--tint)}}.sgrid{{display:grid;grid-template-columns:1.1fr 1fr;gap:30px;align-items:center}}
.mock{{background:var(--card);border-radius:22px;padding:18px;border:1px solid var(--line);box-shadow:0 18px 40px rgba(17,48,58,.1)}}
.mrow{{display:grid;grid-template-columns:7em 1fr 3em;gap:10px;align-items:center;padding:6px 0;font-weight:700;font-size:15px}}.bar{{height:10px;border-radius:9px;background:var(--tint);overflow:hidden}}.bar i{{display:block;height:100%;background:var(--lily);border-radius:9px}}
.code{{font:800 34px "Baloo 2",Nunito,system-ui,sans-serif;letter-spacing:4px;color:var(--pond)}}
details{{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 18px;margin:10px 0}}summary{{font-weight:800;cursor:pointer;font-size:18px}}details p{{margin:8px 0 0;color:var(--soft)}}
#reviews .revs{{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;margin-top:18px}}.rev{{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:18px}}.rev .st{{color:#E0A800;font-size:20px;letter-spacing:2px}}.rev p{{margin:6px 0}}.rev small{{color:var(--soft)}}
.final{{background:var(--pond);color:#fff;text-align:center}}.final h2{{max-width:20ch;margin:0 auto}}.final p{{opacity:.9}}
.groups{{position:relative;z-index:4;margin-top:-80px}}.gwrap{{display:grid;gap:14px;grid-template-columns:repeat(3,minmax(0,1fr))}}
.gcard{{display:flex;align-items:center;gap:14px;background:#fff;border:3px solid #CFEBD9;border-radius:28px 28px 28px 8px;padding:16px 18px;text-decoration:none;color:var(--ink);box-shadow:0 14px 34px rgba(17,48,58,.14);transition:transform .15s}}.gcard:hover{{transform:translateY(-3px)}}
.gcard b{{display:block;font:800 26px/1.1 "Baloo 2",Nunito,system-ui,sans-serif}}.gcard b i{{font-style:normal;color:var(--pond)}}.gcard small{{display:block;color:var(--soft);font-size:15px;margin-top:4px}}.gfrog{{flex:none}}
.hopline{{position:relative;height:150px;max-width:700px;margin:24px auto 0;overflow:visible}}.hpad{{position:absolute;bottom:18px;width:90px;height:22px;border-radius:50%;background:#17964A;box-shadow:inset 0 -5px 0 #0F7438}}.p1{{left:4%}}.p2{{left:calc(50% - 45px)}}.p3{{right:4%}}.hfrog{{position:absolute;left:6%;bottom:24px;margin-left:10px;line-height:0}}
.promise{{margin-top:30px}}
.scene{{position:relative;width:min(340px,100%);aspect-ratio:300/210}}.scene .sc-bg{{position:absolute;inset:0;width:100%;height:100%;overflow:visible}}
.sc-school{{background:linear-gradient(#DDF3F7,#F7FCFD);border-radius:28px;overflow:hidden}}.sc-walker{{position:absolute;left:4%;bottom:9%;line-height:0}}
.sc-fout{{background:linear-gradient(#FFF6E0,#F8F6F0);border-radius:28px;overflow:hidden}}.sc-hero{{position:absolute;left:12%;top:4%;line-height:0}}
.row2{{display:grid;grid-template-columns:1fr 1.3fr;gap:34px;align-items:center;margin:20px 0 50px}}.row2.rev .rill{{order:2}}.rill{{display:grid;place-items:center}}.rill svg{{max-width:280px;width:100%;height:auto}}
.mock{{background:#fff;border:1px solid var(--line);border-radius:22px;padding:18px;max-width:380px;margin:0 auto;box-shadow:0 10px 0 -4px rgba(14,42,51,.06)}}.mock small{{display:block;font-weight:800;font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:var(--lily)}}.mock b{{display:block;font:800 20px/1.25 "Baloo 2",Nunito,system-ui,sans-serif;margin:6px 0 12px;color:var(--ink)}}.mo{{display:grid;grid-template-columns:1fr 1fr;gap:8px}}.mo span{{border:2px solid var(--line);border-radius:14px;padding:12px 6px;text-align:center;font:700 16px "Baloo 2",Nunito,system-ui,sans-serif}}.mo .no{{border-color:var(--coral);background:#fdeae5;color:#B3341A}}.mh{{display:flex;gap:10px;align-items:flex-end;margin-top:12px}}.mh p{{margin:0;background:#FFF6DC;border:2px solid #FFC531;border-radius:14px 14px 14px 4px;padding:9px 12px;font-size:15px;font-weight:700;line-height:1.35}}
.pgrid.p3{{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:820px){{.pgrid.p3{{grid-template-columns:1fr}}}}
.band.rows{{padding-top:0}}@media(max-width:760px){{.row2.rev .rill{{display:grid!important}}.mock{{max-width:none}}}}
.p2{{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:34px;align-items:stretch}}.pc{{position:relative;background:var(--card);border:1px solid var(--line);border-radius:24px;padding:26px 24px 24px;display:flex;flex-direction:column}}.pc.main{{border:3px solid var(--pond2)}}.pn{{font:800 26px "Baloo 2",Nunito,system-ui,sans-serif}}.pc .price.big{{margin:2px 0 4px}}.pc .price small{{font-size:16px}}.psave{{margin:0 0 12px;font-weight:800;color:var(--lily)}}.pc:not(.main) .psave{{color:var(--soft)}}.pc .chk{{flex:1;margin-bottom:18px}}.pc .cta{{text-align:center}}.pc .cta.ghost{{background:#fff;color:var(--ink);border:2px solid var(--line);box-shadow:0 4px 0 var(--line)}}.pseason{{margin-top:14px}}.pseason[hidden]{{display:none}}@media(max-width:760px){{.p2{{grid-template-columns:1fr}}}}
table.t2 td:first-child{{font-weight:800;width:32%;color:var(--ink)}}
@media(max-width:760px){{table.t2 tbody tr{{display:block!important;border-bottom:1px solid var(--line)}}table.t2 tbody tr:last-child{{border-bottom:0}}table.t2 td{{display:block;width:100%!important;border:0!important}}table.t2 td:first-child{{background:none!important;padding:12px 16px 0!important;font-size:13px!important;color:var(--soft)!important;text-transform:uppercase;letter-spacing:.04em}}table.t2 td:last-child{{padding:2px 16px 12px!important;font-size:16px!important;font-weight:800;background:none!important}}}}
.band{{padding:clamp(40px,5vw,68px) 0}}
.final{{position:relative;overflow:hidden}}.floaty{{position:absolute;inset:0;pointer-events:none}}.fl{{position:absolute;width:54px;height:54px}}.f1{{left:10%;top:22%}}.f2{{right:12%;top:18%}}.f3{{left:16%;bottom:16%}}.f4{{right:18%;bottom:20%}}.f5{{left:46%;top:8%}}
@media(max-width:759px){{.promise{{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;margin-right:calc(-1 * max(5vw,18px));padding:4px max(5vw,18px) 14px 0;scrollbar-width:none}}.promise::-webkit-scrollbar{{display:none}}.promise .pcard{{flex:0 0 80%;scroll-snap-align:start}}.pgrid{{grid-template-columns:1fr 1fr!important;gap:10px!important}}.pf{{padding:14px!important}}.pf b{{font-size:16px!important;line-height:1.15}}.pf p{{font-size:13.5px!important;line-height:1.4}}.guar{{display:grid!important;grid-template-columns:1fr 1fr;gap:8px!important}}.guar span{{text-align:center;font-size:13.5px!important;padding:8px 10px!important}}.hopline{{display:none!important}}.skills{{grid-template-columns:1fr!important}}.trust{{flex-wrap:nowrap!important;gap:12px!important;font-size:14px!important}}.trust .lg{{display:none}}.hero .trust .sh{{display:inline}}}}
.trust .sh{{display:none}}.trust b{{font-weight:800}}.pfi{{width:26px;height:26px;display:block;margin-bottom:6px}}
.stick{{position:fixed;left:12px;right:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:40;display:flex;align-items:center;gap:10px;background:#0B4A57;color:#fff;border-radius:20px;padding:10px 10px 10px 16px;box-shadow:0 12px 30px -10px rgba(0,0,0,.45);transform:translateY(140%);transition:transform .35s cubic-bezier(.2,.9,.3,1.2)}}.stick.on{{transform:none}}.stick span{{flex:1;font-weight:800;font-size:14px;line-height:1.2}}.stick span small{{display:block;font-weight:600;opacity:.8}}.stick .cta{{padding:10px 16px;font-size:16px;white-space:nowrap}}@media(min-width:760px){{.stick{{display:none}}}}
@media(max-width:759px){{.hero{{flex-direction:column;align-items:stretch;min-height:0}}.hero .wrap{{order:1;padding-top:28px!important;padding-bottom:4px!important}}#pond{{position:relative;order:2;height:300px;margin-top:0;background-image:url(img/hero-poster-m.webp)}}.hero::after{{background:linear-gradient(180deg,rgba(8,58,68,.75) 0%,rgba(8,58,68,.35) 55%,rgba(8,58,68,0) 75%)}}.groups{{margin-top:-18px!important}}}}@media(max-width:820px){{.gwrap{{grid-template-columns:1fr}}.groups{{margin-top:-60px}}.row2{{grid-template-columns:1fr}}.row2.rev .rill{{order:0}}.fl{{width:38px;height:38px}}}}
.reveal{{opacity:0;transform:translateY(24px)}}
.no-js .reveal,.reduce .reveal{{opacity:1;transform:none}}
.prod>div:first-child{{min-width:0;flex:1}}
@media(max-width:820px){{.mainr{{flex:1 1 100%}}.prod.main{{padding:30px 18px 20px}}.promise,.steps,.skills,.pgrid,.sgrid{{grid-template-columns:1fr}}#heroFrog{{left:auto;right:6%;width:84px;height:84px;bottom:90px}}.hero .wrap{{padding-bottom:120px}}th,td{{padding:10px;font-size:14px}}}}
</style>
</head>
<body class="no-js">
{nav('./')}
<main>
<section class="hero">
  <svg class="hpads" viewBox="0 0 1200 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="#17964A"><path d="M90 120 l70 -14 a95 30 0 1 1 -40 -12 z"/><path d="M1010 150 l60 -12 a80 26 0 1 1 -34 -10 z"/></g><g fill="#2FC468"><path d="M770 110 l44 -9 a60 19 0 1 1 -25 -8 z"/></g><g fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="2"><ellipse cx="96" cy="124" rx="120" ry="38"/><ellipse cx="1016" cy="152" rx="104" ry="34"/></g></svg>
  <div class="wrap hgrid"><div class="htxt">
    <h1><span class="h1a">Klaar voor de doorstroomtoets.</span> <span class="hl">Zonder reclame.</span></h1>
    <p class="sub">29 onderwerpen voor groep 7 en 8. 10 minuten per dag, op het niveau van je kind, met uitleg bij elke fout.</p>
    <div class="ctas"><a class="cta" href="app/">Start 7 dagen gratis</a><a class="plink" href="#prijzen">Bekijk de prijs <span aria-hidden="true">&rarr;</span></a></div>
    <div class="trust"><span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#FFC531" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-8-8"/><path d="M12 7v5l3 2"/></svg><b class="lg">€4,95 per maand, opzeggen met één klik</b><b class="sh">€4,95 p/m</b></span><span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#FFC531" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg><b class="lg">Zonder reclame en volgcookies</b><b class="sh">Geen reclame</b></span><span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#FFC531" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg><b class="lg">14 dagen geld terug</b><b class="sh">Geld terug</b></span></div>
  </div><div class="hdemo"><span class="hdfrog" data-kwaak="Tik op de telefoon en speel mee!">{frog(sz=96)}</span><div class="phone"><span class="pbtn pb1"></span><span class="pbtn pb2"></span><span class="pbtn pb3"></span><div class="scr"><div class="sbar"><span>9:41</span><i class="isl"></i><span class="sic"><svg viewBox="0 0 18 12" width="17" height="11" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1" fill="#fff"/><rect x="5" y="5" width="3" height="7" rx="1" fill="#fff"/><rect x="10" y="2" width="3" height="10" rx="1" fill="#fff"/><rect x="15" y="0" width="3" height="12" rx="1" fill="#fff" opacity=".4"/></svg><svg viewBox="0 0 26 12" width="24" height="11" aria-hidden="true"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="#fff" opacity=".5"/><rect x="2" y="2" width="16" height="8" rx="2" fill="#fff"/><rect x="23.5" y="4" width="2" height="4" rx="1" fill="#fff" opacity=".5"/></svg></span></div><div id="demoApp" class="dapp" role="group" aria-label="Voorbeeld van een sprong in de app. Tik om zelf te spelen."></div><template id="demoFrog">{frog(sz=40)}</template><span class="hbar"></span></div></div><small class="hdcap">Probeer het zelf: tik op de telefoon</small></div></div>
</section>
<style>.gcard{{position:relative;flex-direction:row;align-items:center;gap:16px;border-width:3px;padding:14px 20px;border-radius:28px;min-height:0}}
.gcard.g7{{background:#E9F8EE;border-color:#BFE8CD}}.gcard.g8{{background:#FFF5D6;border-color:#FFE08A}}.gcard.gl{{background:#E8F1FE;border-color:#C6DCFB}}
.gcard .gfrog{{transition:transform .35s cubic-bezier(.3,1.6,.5,1);transform:rotate(-6deg)}}.gcard:hover .gfrog{{transform:rotate(4deg) translateY(-6px) scale(1.06)}}
.gcard .gtx{{display:flex;flex-direction:column;align-items:flex-start;gap:6px}}.gcard b{{font-size:28px}}.gcard small{{font-size:16px;color:#3E5A62;margin:0}}
.gbtn{{margin-top:6px;display:inline-flex;align-items:center;gap:6px;font:800 15px/1 "Baloo 2",Nunito,system-ui,sans-serif;padding:9px 14px;border-radius:999px;color:#fff;background:var(--lily);box-shadow:0 3px 0 #0F7438;transition:transform .15s}}.gcard:hover .gbtn{{transform:translateX(3px)}}
.g8 .gbtn{{background:#FFC531;color:#3A2A00;box-shadow:0 3px 0 #C99300}}.gl .gbtn{{background:#2B7DE9;box-shadow:0 3px 0 #1B5DB5}}.gbtn i{{font-style:normal}}
.gsticker{{position:absolute;top:-13px;right:16px;white-space:nowrap;width:auto;height:auto;background:#FF5A36;color:#fff;font:800 13px/1 Nunito,sans-serif;padding:7px 11px;border-radius:999px;transform:rotate(4deg);box-shadow:0 4px 10px rgba(255,90,54,.35)}}.gsticker b{{display:inline;font:inherit;font-variant-numeric:tabular-nums}}
@media(max-width:760px){{.gcard{{min-height:0;padding:14px 16px;gap:12px}}.gcard .gfrog svg{{width:76px;height:76px}}.gcard b{{font-size:24px}}.gcard small{{font-size:15px}}.gbtn{{font-size:14px;padding:8px 12px}}}}
@media(prefers-reduced-motion:reduce){{.gcard .gfrog,.gcard:hover .gfrog{{transition:none;transform:none}}}}
.groups{{margin-bottom:10px}}
.dchips{{list-style:none;padding:0;margin:0 0 20px;display:grid;gap:8px}}.dchips li{{display:flex;align-items:center;gap:10px;font-weight:800;font-size:17px}}.dchips i{{width:14px;height:14px;border-radius:50%;flex:none;box-shadow:0 0 0 4px rgba(14,42,51,.06)}}
@media(min-width:760px){{.demo{{grid-template-columns:auto minmax(0,1fr);gap:56px;margin-top:44px}}.phone{{width:290px}}.demot b{{font-size:34px}}}}
@media(max-width:759px){{.dchips{{justify-items:center}}}}
.vt{{border:0;box-shadow:0 6px 0 rgba(14,42,51,.06)}}.vt:nth-child(1){{background:#F1ECFF}}.vt:nth-child(2){{background:#FFEDE7}}.vt:nth-child(3){{background:#FFF5D6}}.vt:nth-child(4){{background:#E9F8EE}}.vt .vti{{width:58px;height:58px;font-size:20px;transform:rotate(-6deg);transition:transform .3s cubic-bezier(.3,1.6,.5,1)}}.vt:hover .vti{{transform:rotate(6deg) scale(1.08)}}.vt:hover{{border-color:transparent}}
.mk{{display:flex;gap:28px;align-items:center;background:#fff;border-radius:28px;padding:26px 30px;box-shadow:0 14px 34px rgba(17,48,58,.08)}}.mk h2{{margin:2px 0 8px}}.mk .lead{{margin:0}}.mkf{{flex:none}}
@media(max-width:760px){{.mk{{flex-direction:column;text-align:center;padding:22px 18px}}.mkf svg{{width:96px;height:96px}}}}
@media(max-width:760px){{.ctas .cta.ghost{{background:none;border:0;box-shadow:none;padding:6px 4px;text-decoration:underline;text-underline-offset:4px;font-size:17px}}.ftop .blocks{{display:none}}}}
.fk-hint,.bubble-hint{{font-size:14px}}
.hero h1 .h1a,.hero h1 .hl{{display:block}}@media(min-width:900px){{.hero h1 .h1a{{white-space:nowrap}}}}.hero .ctas{{align-items:center}}.plink{{color:#fff;font:800 18px "Baloo 2",Nunito,system-ui,sans-serif;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px;padding:8px 6px;margin-left:8px}}.plink:hover{{color:#FFE08A}}.plink span{{display:inline-block;transition:transform .15s}}.plink:hover span{{transform:translateX(3px)}}
@media(min-width:761px){{.gcard.g7{{transform:rotate(-1.6deg)}}.gcard.g8{{transform:rotate(.8deg) translateY(-6px)}}.gcard.gl{{transform:rotate(1.8deg)}}.gcard:hover{{transform:rotate(0) translateY(-6px)!important}}}}
.duo{{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:stretch}}.duoc{{background:#fff;border-radius:28px;padding:26px 28px;box-shadow:0 14px 34px rgba(17,48,58,.08)}}.duoc .safe{{display:block}}.duoc .safe .ill{{width:64px;height:64px;margin-bottom:6px}}.duo .mk{{flex-direction:column;align-items:flex-start;gap:8px}}.duo .mkf svg{{width:84px;height:84px}}.duo h2{{font-size:30px}}.duo .lead{{font-size:17px}}
@media(max-width:760px){{.fl.f3,.fl.f4,.fl.f2{{display:none}}.step{{padding:16px 16px 14px 70px!important;position:relative}}.step::before{{top:16px!important;left:14px!important}}.steps{{gap:12px!important;margin-top:20px!important}}.step h3{{margin-top:0}}.row2.rev .rill{{display:none}}.duo{{grid-template-columns:1fr}}.duo .mk{{align-items:center}}}}

#pond.live{{background-image:none!important}}
#faq summary,.acc summary{{list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px}}#faq summary::-webkit-details-marker{{display:none}}#faq summary::after{{content:"";flex:none;width:26px;height:26px;border-radius:50%;background:#E3F4EA url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M7 10l5 5 5-5' stroke='%2317964A' stroke-width='3' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/18px no-repeat;transition:transform .2s}}#faq details[open] summary::after{{transform:rotate(180deg)}}#faq details p{{margin:10px 0 2px;color:var(--soft)}}
@media(max-width:760px){{
 table thead th:first-child{{display:none}}table thead tr,table tbody tr{{display:grid;grid-template-columns:1fr 1fr}}table td:first-child{{grid-column:1/-1;font-weight:800;background:#F4F1E8;padding:8px 12px!important;font-size:14px}}table td,table th{{padding:10px 12px!important;font-size:14px}}
 .guar{{display:flex!important;flex-wrap:wrap;gap:6px!important}}.guar span{{font-size:13px!important;padding:6px 11px!important;text-align:left}}
 .pgrid{{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px!important;margin:20px -18px 0;padding:0 18px 8px;scrollbar-width:none}}.pgrid::-webkit-scrollbar{{display:none}}.pf{{flex:0 0 76%;scroll-snap-align:start}}
 .row2{{margin:10px 0 28px}}.row2.rev{{padding-bottom:6px}}
 .duo .mk{{align-items:flex-start;text-align:left}}
}}

.hero{{background:#0B4A57!important;min-height:0!important;display:block!important}}.hero::after{{display:none!important}}
.hpads{{position:absolute;left:0;right:0;bottom:70px;width:100%;height:200px;opacity:.4;pointer-events:none}}
.hgrid{{display:grid!important;grid-template-columns:minmax(0,1.15fr) auto;gap:40px;align-items:center;padding-top:34px!important;padding-bottom:120px!important}}
.hero h1{{font-size:clamp(36px,4.3vw,58px)!important;text-shadow:none!important}}.hero h1 .h1a{{white-space:normal!important}}
.hdemo{{position:relative;justify-self:end;text-align:center}}.hdemo .phone{{width:236px;margin:0 auto}}
.hdfrog{{position:absolute;left:-58px;bottom:26px;z-index:3;cursor:pointer}}.hdcap{{display:block;margin-top:10px;font-weight:800;color:rgba(255,255,255,.85);font-size:14px}}
@media(min-width:761px){{.gcard.g7,.gcard.g8,.gcard.gl{{transform:none!important}}.gcard:hover{{transform:translateY(-5px)!important}}}}
@media(max-width:860px){{.groups{{margin-top:18px!important}}.hgrid{{grid-template-columns:1fr;gap:22px;padding-bottom:28px!important}}.hdemo{{justify-self:center}}.hdfrog{{left:-40px}}.hdfrog svg{{width:72px;height:72px}}.hpads{{display:none}}}}
footer details ul{{list-style:none;padding:0!important;margin:8px 0 0}}footer details li{{margin:6px 0}}footer details a{{text-decoration:none;color:rgba(255,255,255,.82)}}footer details a:hover{{color:#FFE08A;text-decoration:none}}@media(min-width:760px){{footer details summary{{pointer-events:none;list-style:none}}footer details summary::-webkit-details-marker{{display:none}}footer details summary::after{{display:none!important}}}}</style>
<section class="groups"><div class="wrap gwrap">
  <a class="gcard g7 reveal" href="groep-7/" data-track="Kaart groep 7"><span class="gfrog">{frog(sz=100,acc='tas')}</span><span class="gtx"><b>Groep 7</b><small>Rustig opbouwen op het niveau van je kind.</small><span class="gbtn">Bekijk groep 7 <i aria-hidden="true">&rarr;</i></span></span></a>
  <a class="gcard g8 reveal" href="groep-8/" data-track="Kaart groep 8"><span class="gsticker" hidden>Nog <b class="gcd">0</b> dagen</span><span class="gfrog">{frog(sz=100,acc='hoed')}</span><span class="gtx"><b>Groep 8</b><small>Klaar voor de doorstroomtoets.</small><span class="gbtn">Bekijk groep 8 <i aria-hidden="true">&rarr;</i></span></span></a>
  <a class="gcard gl reveal" href="leraren/" data-track="Kaart leraren"><span class="gfrog">{frog(sz=100,acc='leesbril')}</span><span class="gtx"><b>Leraren</b><small>Gratis klasoverzicht voor je groep.</small><span class="gbtn">Voor leraren <i aria-hidden="true">&rarr;</i></span></span></a>
</div></section>
<section class="band" id="hoe"><div class="wrap">
  <h2>Drie stappen naar de toets</h2>
  <div class="steps">
    <div class="step reveal"><h3>Instaptoets</h3><p>12 vragen. Daarna weet Toetskikker waar je kind staat en krijgt het vragen op zijn niveau.</p></div>
    <div class="step reveal"><h3>Elke dag een sprong</h3><p>10 vragen per keer. Rekenen, taal en lezen, met uitleg en hints. Jij bepaalt hoeveel per dag.</p></div>
    <div class="step reveal"><h3>Proeftoets</h3><p>36 vragen in 45 minuten, zoals de echte toets. Met een uitslag per onderdeel en de toetsklaar-meter.</p></div>
  </div>
  <div class="skills">{skills}</div>
</div></section>

<section class="band rows"><div class="wrap">
  <div class="row2 reveal"><div class="rill"><div class="mock" aria-hidden="true"><small>Rekenen · verhoudingen · 2F</small><b>Voor 4 personen heb je 200 gram rijst nodig. Hoeveel voor 6 personen?</b><div class="mo"><span>250 gram</span><span>300 gram</span><span>400 gram</span><span>1200 gram</span></div></div></div>
   <div><h2>Dezelfde stof als op school</h2><p class="lead">Breuken, procenten, verhoudingen, meten, werkwoordspelling en begrijpend lezen, met de woorden die de juf of meester ook gebruikt. Op de niveaus 1F, 2F en 1S waar scholen mee werken.</p></div></div>
  <div class="row2 rev reveal"><div class="rill"><div class="mock" aria-hidden="true"><small>Rekenen · verhoudingen · 2F</small><b>Voor 4 personen heb je 200 gram rijst nodig. Hoeveel voor 6 personen?</b><div class="mo"><span class="no">250 gram</span><span>300 gram</span><span>400 gram</span><span>1200 gram</span></div><div class="mh">{frog(sz=46)}<p>Reken eerst uit hoeveel 1 persoon nodig heeft. Probeer het nog een keer.</p></div></div></div>
   <div><h2>Fouten maken mag</h2><p class="lead">Bij een fout krijgt je kind een hint en mag het nog een keer proberen. Lukt het dan nog niet, dan doet de kikker de som voor. De klok bij de proeftoets kun je uitzetten.</p></div></div>
</div></section>
<section class="band parents" id="ouders"><div class="wrap">
  <h2>Zo weet je hoe het gaat</h2>
  <p class="lead">Je ziet elke week wat je kind heeft geoefend en wat je thuis kunt doen. Oefendagen, weekdoel en het aantal sprongen per dag stel je in vanaf je eigen telefoon.</p>
  <div class="pgrid p3">
    <div class="pf reveal"><svg class="pfi" viewBox="0 0 24 24" fill="none" stroke="#FFC531" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/></svg><b>Weekoverzicht op zondag</b><p>Drie zinnen: wat ging goed, wat moet beter, en een tip voor thuis.</p></div>
    <div class="pf reveal"><svg class="pfi" viewBox="0 0 24 24" fill="none" stroke="#FFC531" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 18a8 8 0 0 1 16 0"/><path d="M12 18l4-5"/></svg><b>Toetsklaar-meter</b><p>Per onderdeel zie je of je kind op weg is naar het streefniveau 2F/1S.</p></div>
    <div class="pf reveal"><svg class="pfi" viewBox="0 0 24 24" fill="none" stroke="#FFC531" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/></svg><b>Gokken herkennen</b><p>Klikt je kind steeds heel snel? Dan telt het niet mee en zie jij het meteen.</p></div>
  </div>
  <div class="mail reveal"><small>Voorbeeld weekoverzicht</small><p><b>Sem oefende 74 minuten deze week.</b> Goed: werkwoordspelling (88%). Lastig: procenten (52%). Tip: reken samen met folders uit hoeveel 25% korting is.</p></div>
</div></section>

<section class="band"><div class="wrap">
  <h2>Wat je krijgt</h2>
  <table class="t2"><tbody>
   <tr><td>Opzeggen</td><td>Met één klik in de app. Pauzeren kan ook</td></tr>
   <tr><td>Reclame en volgcookies</td><td>Geen</td></tr>
   <tr><td>Proeftoets</td><td>36 vragen in de vorm van jouw toets: Cito, IEP, Route 8, Dia, AMN of DOE</td></tr>
   <tr><td>Gratis</td><td>Elke dag 1 sprong, ook na schooltijd en in de vakantie</td></tr>
   <tr><td>Fouten maken</td><td>Kost niets. Geen levens die opraken, wel een hint</td></tr>
   <tr><td>Krap bij kas</td><td>Met de <a href="meespringen/">Meespringpas</a> een jaar gratis</td></tr>
  </tbody></table>
  <p style="font-size:13px;color:var(--soft)">Ter vergelijking: Squla kost in de App Store €11,99 tot €17,99 per maand (bekeken op 2 december 2026).</p>
</div></section>

<section class="band" id="prijzen" style="padding-top:0"><div class="wrap">
  <h2>€49 per jaar of €4,95 per maand</h2>
  <p class="lead">Probeer eerst 7 dagen alles gratis, zonder betaalgegevens. Daarna kies je zelf, en blijft 1 sprong per dag gratis.</p>
  {prods}<p class="help" style="margin-top:12px">Wil je het cadeau geven? <a href="cadeau/">Bekijk de cadeaubon</a>.</p>
  <div class="guar"><span>Prijzen inclusief btw</span><span>Betalen met iDEAL of Bancontact</span><span>14 dagen geld-terug-garantie</span><span>Voor al je kinderen</span></div>
  <p class="help">Vragen over bestellen? Kijk bij de <a href="#faq">veelgestelde vragen</a> of mail naar <a href="mailto:hallo@toetskikker.nl">hallo@toetskikker.nl</a>.</p>
</div></section>

<section class="band school" id="scholen"><div class="wrap sgrid">
  <div><h2>Gratis klasoverzicht voor leraren</h2>
  <p class="lead">Maak een klas aan en deel de klascode met ouders. Ouders geven zelf toestemming. Jij ziet per leerling de oefenresultaten en welke vaardigheden de hele klas lastig vindt. Leerlingen kunnen thuis elke dag gratis een sprong doen, ook na schooltijd en in de vakantie.</p>
  <p><a class="cta green" href="app/#leraar">Maak een gratis leraar-account</a></p></div>
  <div class="mock reveal"><div class="small" style="color:var(--soft);font-weight:700">Klascode groep 8B</div><div class="code">RAHUZD</div>
   <div class="mrow"><span>Procenten</span><span class="bar"><i style="width:45%;background:var(--coral)"></i></span><b>45%</b></div>
   <div class="mrow"><span>Breuken</span><span class="bar"><i style="width:71%;background:var(--sun)"></i></span><b>71%</b></div>
   <div class="mrow"><span>Spelling</span><span class="bar"><i style="width:82%"></i></span><b>82%</b></div>
   <div class="mrow"><span>Lezen</span><span class="bar"><i style="width:76%"></i></span><b>76%</b></div>
   <div style="font-size:13px;color:var(--soft);margin-top:6px">Voorbeeld met verzonnen cijfers.</div></div>
</div></section>



<section class="band" id="bewijs" hidden><div class="wrap"><div class="bew"><b class="bewn" id="bewPct"></b><div><h2 id="bewKop"></h2><p class="lead" id="bewTxt"></p><p style="font-size:13.5px;color:var(--soft);margin:6px 0 0">Dit zijn onze eigen cijfers uit de app, geen onafhankelijk onderzoek. We tellen alleen kinderen die in hun eerste week en in week vier of vijf genoeg vragen maakten.</p></div></div></div></section>
<section class="band" id="reviews" hidden style="padding-top:0"><div class="wrap">
  <h2>Wat ouders zeggen</h2>
  <p style="font-size:13px;color:var(--soft)">Echte reviews van ouders met een account. Iedere review is gecontroleerd voordat hij hier staat. We passen de tekst niet aan.</p>
  <div class="revs" id="revs"></div>
</div></section>

<section class="band"><div class="wrap duo"><div class="duoc">
  <div class="safe"><svg class="ill big" viewBox="0 0 80 80" aria-hidden="true"><circle class="p" cx="40" cy="40" r="30" fill="#fff" stroke="#FF5A36" stroke-width="8"/><rect class="p" x="22" y="30" width="36" height="22" rx="5" fill="#FFC531" transform="rotate(-12 40 41)"/><text class="p" x="31" y="47" font-family="Baloo 2,sans-serif" font-weight="800" font-size="15" fill="#7A5400" transform="rotate(-12 40 41)">AD</text><path class="p" d="M19 61L61 19" stroke="#FF5A36" stroke-width="8" stroke-linecap="round"/></svg><div><h2>Veilig voor kinderen</h2>
  <p class="lead">Geen reclame, geen chat, geen echte namen. Kinderen hebben geen account nodig. Zonder ouderaccount blijft alles op het apparaat. Met account staan de gegevens in de EU en kun je alles downloaden of verwijderen. <a href="privacy.html">Lees hoe we met gegevens omgaan</a> en <a href="veiligheid/">hoe we kinderen beschermen</a>.</p></div></div>
</div><div class="mk reveal" id="over"><span class="mkf">{frog(sz=120,acc='bril')}</span><div><h2>Gemaakt in Limburg</h2><p class="lead">Toetskikker is gemaakt door Michael, een vader uit Wijnandsrade. Zijn zoon oefende op tien verschillende sites en apps, en elke keer was het net niet. Daarom staat het beste van al die sites nu in één app: betaalbaar, zonder reclame en zonder volgcookies. Een vraag of idee? Mail gerust, je krijgt antwoord van Michael zelf.</p></div></div></div></section>
<section class="band" id="faq" style="padding-top:0"><div class="wrap" style="max-width:860px">
  <h2>Veelgestelde vragen</h2>{faq}
</div></section>

<section class="band final"><div class="wrap">
    <span class="fk-peek fpeek" data-kwaak="Spring je mee?">{frog(sz=110)}</span>
  <h2>Probeer Toetskikker 7 dagen gratis</h2><p>Zonder betaalgegevens. Daarna blijft 1 sprong per dag gratis.</p><a class="cta" href="app/">Start 7 dagen gratis</a>
</div></section>
<div class="stick" id="stick" aria-hidden="true"><span>7 dagen gratis<small>Daarna €4,95 per maand</small></span><a class="cta" href="app/" tabindex="-1">Start gratis</a></div>
</main>
{foot('./')}
<script src="vendor/gsap.min.js"></script><script src="vendor/ScrollTrigger.min.js"></script><script src="kikker.js"></script><script src="nav.js"></script><script src="demo.js" defer></script>
<script type="module" src="site.js"></script>
</body>
</html>'''
    open(f'{ROOT}/index.html','w').write(page.replace('@@','./'))

def _ttl(u):
    t=u["titel"]
    if u["sub"]=="brugklas": return f"{t} voor de brugklas: uitleg en oefenen | Toetskikker"
    for v in (f"{t} oefenen groep 7 en 8: uitleg | Toetskikker",f"{t} oefenen groep 7 en 8 | Toetskikker",f"{t}: uitleg groep 7 en 8 | Toetskikker",f"{t} | Toetskikker"):
        if len(v)<=70: return v
    return v
def seo_pages():
    os.makedirs(f'{ROOT}/oefenen',exist_ok=True)
    items=list(UITLEG.items())
    cards=''
    from uitleg_extra import EXTRA
    HK={'rekenen':('Zo reken je het uit','Voorbeeld stap voor stap','Nu jij','Thuis oefenen'),'taal':('De regels','Voorbeeld','Nu jij','Thuis oefenen'),'lezen':('Zo vind je het antwoord','Voorbeeld','Nu jij','Samen lezen')}
    BOX={'rekenen':('Meer sommen over {t}','In Toetskikker krijgt je kind elke dag nieuwe sommen over {t}, met een hint bij elke fout. De eerste 7 dagen zijn gratis.'),'taal':('Verder oefenen met {t}','In Toetskikker oefent je kind {t} in korte rondes van 10 vragen, met uitleg bij elke fout. De eerste 7 dagen zijn gratis.'),'lezen':('Oefenen met echte teksten','In Toetskikker leest je kind korte teksten met vragen over {t}. Jij ziet elke week hoe het ging. De eerste 7 dagen zijn gratis.')}
    def qbox(v): return f'<div class="q" data-a="{E(v["a"])}" data-u="{E(v["u"])}"><b>{E(v["q"])}</b><div class="opts">{"".join(f"<button type=\"button\">{E(o)}</button>" for o in v["o"])}</div><div class="fb" aria-live="polite"></div></div>'
    for k,u in items:
        x=EXTRA.get(k);hk=HK.get(u['sub'],('Zo pak je het aan','Voorbeeld','Probeer het zelf','Tip voor ouders'));bx=BOX.get(u['sub'],('Oefen dit elke dag 10 minuten','In Toetskikker oefent je kind {t} in korte rondes, met hints en uitleg. De eerste 7 dagen zijn gratis.'))
        tl=u['titel'].lower()
        uit=f'<h2>{hk[1]}</h2><div class="uit"><b>{E(x["uit"][0])}</b><ol class="st">{"".join(f"<li>{E(r)}</li>" for r in x["uit"][1])}</ol></div><h2>Hier gaat het vaak mis</h2><p class="mis">{E(x["fout"])}</p>' if x else ''
        vragen=qbox(u['voorbeeld'])+(''.join(qbox(q) for q in x['extra']) if x else '')
        d=f'{ROOT}/oefenen/{u["slug"]}';os.makedirs(d,exist_ok=True)
        v=u['voorbeeld']
        others=[x for x in items if x[1]['sub']==u['sub'] and x[0]!=k][:6]
        sub={'rekenen':'Rekenen','taal':'Taal','lezen':'Begrijpend lezen','tafels':'Tafels','brugklas':'Brugklas'}[u['sub']]
        ld={"@context":"https://schema.org","@type":"LearningResource","name":u['titel']+' uitleg en oefenen','educationalLevel':'Groep 7 en 8','inLanguage':'nl','learningResourceType':'Uitleg met oefenvraag','provider':{"@type":"Organization","name":"Toetskikker","url":"https://toetskikker.nl/"}}
        page=f'''<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(_ttl(u))}</title>
<meta name="description" content="{E(u["kort"])} {"Met een uitgewerkt voorbeeld en 3 oefenvragen." if x else "Met uitleg in 3 stappen en een oefenvraag."}">
<link rel="canonical" href="https://toetskikker.nl/oefenen/{u["slug"]}/"><meta name="theme-color" content="#0B4A57"><link rel="icon" href="../../icon.svg" type="image/svg+xml"><link rel="stylesheet" href="../../kikker.css">
{FONTS}<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>
<style>{BASE_CSS}
.art{{max-width:780px;margin:0 auto;padding:40px max(5vw,18px) 60px}}.crumb{{font-size:14px;color:var(--soft);font-weight:700}}.crumb a{{color:var(--pond)}}
.art h1{{font-size:clamp(36px,5vw,52px);margin:8px 0 10px}}.art h2{{font-size:28px;margin:30px 0 10px}}
ol.st{{padding-left:22px}}ol.st li{{margin:8px 0}}
.q{{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:18px}}.q b{{font:800 22px/1.25 "Baloo 2",Nunito,system-ui,sans-serif;display:block;margin-bottom:10px}}
.opts{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}.opts button{{font:700 18px "Baloo 2",Nunito,system-ui,sans-serif;min-height:56px;border-radius:14px;border:2px solid var(--line);background:#fff;cursor:pointer}}
.opts button.ok{{border-color:var(--lily);background:#e7f6ec}}.opts button.no{{border-color:var(--coral);background:#fdeae5}}.fb{{margin-top:10px;font-weight:700;min-height:1.6em}}
.ouder{{background:var(--tint);border-radius:18px;padding:16px 18px}}.box{{background:var(--pond);color:#fff;border-radius:22px;padding:22px;margin-top:30px}}.box p{{opacity:.92}}
.qs{{display:grid;gap:12px}}.uit{{background:var(--card);border:1px solid var(--line);border-left:6px solid var(--lily);border-radius:16px;padding:14px 18px}}.uit b{{font:800 20px/1.3 "Baloo 2",Nunito,system-ui,sans-serif}}.mis{{background:#fdeae5;border-radius:16px;padding:14px 18px;margin:0}}
.more{{display:flex;flex-wrap:wrap;gap:8px}}.more a{{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:8px 14px;font-weight:800;text-decoration:none}}
</style></head><body>{nav('../../')}
<main class="art"><div class="crumb"><a href="../../">Toetskikker</a> › <a href="../">Uitleg</a> › {sub}</div>
<h1>{E(u["titel"])}</h1><p class="lead">{E(u["kort"])}</p>
<h2>{hk[0]}</h2><ol class="st">{"".join(f"<li>{E(st)}</li>" for st in u["stappen"])}</ol>
{uit}<h2>{hk[2]}</h2><div class="qs">{vragen}</div>
<h2>{hk[3]}</h2><div class="ouder">{E(u["ouder"])}</div>
<div class="box"><h2 style="margin:0 0 6px;font-size:28px">{E(bx[0].format(t=tl))}</h2><p>{E(bx[1].format(t=tl))}</p><a class="cta" href="../../app/">Start gratis</a></div>
<h2>Meer uitleg over {sub.lower()}</h2><div class="more">{"".join(f"<a href=\"../{x[1]["slug"]}/\">{E(x[1]["titel"])}</a>" for x in others)}</div>
</main>{foot('../../')}<script src="../../vendor/gsap.min.js"></script><script src="../../kikker.js"></script><script src="../../nav.js"></script><script src="../oefen.js"></script></body></html>'''
        open(f'{d}/index.html','w').write(page.replace('@@','../../'))
        cards+=f'<a class="sk" href="{u["slug"]}/"><b>{E(u["titel"])}</b><span>{E(u["kort"])}</span></a>'
    NAMES={'rekenen':'Rekenen','taal':'Taal','lezen':'Begrijpend lezen','tafels':'Tafels','brugklas':'Brugklas'}
    grouped=''.join(f'<h2 id="{sub}" style="margin:34px 0 0">{NAMES[sub]}</h2><div class="grid">'+''.join(f'<a class="sk" href="{u["slug"]}/"><b>{E(u["titel"])}</b><span>{E(u["kort"])}</span></a>' for k,u in items if u['sub']==sub)+'</div>' for sub in ['rekenen','taal','lezen','tafels','brugklas'] if any(u['sub']==sub for k,u in items))
    hub=f'''<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Uitleg en oefenen voor groep 7 en 8 | Toetskikker</title><meta name="description" content="Gratis uitleg met oefenvragen voor rekenen, taal en begrijpend lezen in groep 7 en 8. Ter voorbereiding op de doorstroomtoets.">
<link rel="canonical" href="https://toetskikker.nl/oefenen/"><link rel="icon" href="../icon.svg" type="image/svg+xml"><link rel="stylesheet" href="../kikker.css">{FONTS}
<style>{BASE_CSS}.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;margin-top:24px}}.sk{{display:block;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px;text-decoration:none;transition:transform .12s}}.sk:hover{{transform:translateY(-3px);border-color:var(--lily)}}.sk b{{font:800 21px "Baloo 2",Nunito,system-ui,sans-serif;display:block}}.sk span{{color:var(--soft);font-size:15px}}</style></head><body>{nav('../')}
<main class="wrap band"><div class="kicker">Gratis uitleg</div><h1 style="font-size:clamp(36px,5vw,54px)">Uitleg en oefenen voor groep 7 en 8</h1><p class="lead">Elke vaardigheid van de doorstroomtoets in 3 stappen uitgelegd, met een oefenvraag en een tip voor ouders.</p>{grouped}</main>{foot('../')}<script src="../vendor/gsap.min.js"></script><script src="../kikker.js"></script><script src="../nav.js"></script></body></html>'''
    open(f'{ROOT}/oefenen/index.html','w').write(hub.replace('@@','../'))
    open(f'{ROOT}/oefenen/oefen.js','w').write("document.querySelectorAll('.q').forEach(q=>{const a=q.dataset.a,u=q.dataset.u,fb=q.querySelector('.fb');q.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{const ok=b.textContent===a;b.classList.add(ok?'ok':'no');fb.textContent=(ok?'Goed! ':'Niet helemaal. ')+u}))});\n")
    urls=['https://toetskikker.nl/','https://toetskikker.nl/oefenen/','https://toetskikker.nl/privacy.html']+[f'https://toetskikker.nl/oefenen/{u["slug"]}/' for k,u in items]
    open(f'{ROOT}/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{x}</loc></url>' for x in urls)+'</urlset>\n')
    return len(items)
landing();print('pages',seo_pages())
import site_pages
_h=open(f'{ROOT}/index.html',encoding='utf8').read()
_a=_h.index('<div class="phone">');_b=_h.index('<span class="hbar"></span></div></div>',_a)+len('<span class="hbar"></span></div></div>')
site_pages.PHONE_HTML=re.sub(r'<template id="demoFrog">.*?</template>','<template id="demoFrog">'+frog(sz=40)+'</template>',_h[_a:_b],flags=re.S).replace('id="demoApp" class="dapp"','id="demoApp" class="dapp" data-app="../app/"')
_c=_h.index('.phone{position:relative;width:262px');_e=_h.index('.demot b{',_c)
site_pages.PHONE_CSS=_h[_c:_e]
extra=site_pages.build(ROOT,BASE_CSS,FONTS,nav,foot,frog,UITLEG)
import juridisch;extra+=juridisch.build(ROOT,BASE_CSS,FONTS,nav,foot)+juridisch.build_mee(ROOT,BASE_CSS,FONTS,nav,foot,frog)
sm=open(f'{ROOT}/sitemap.xml').read().replace('</urlset>',''.join(f'<url><loc>https://toetskikker.nl/{x}/</loc></url>' for x in extra)+'</urlset>')
open(f'{ROOT}/sitemap.xml','w').write(sm);print('extra',extra)
import seo_post;seo_post.run(ROOT)
