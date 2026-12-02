import json,os,html
E=html.escape
def build(ROOT,BASE_CSS,FONTS,nav,foot,frog,UITLEG):
    css=BASE_CSS+'''
.phero{background:#0B4A57;color:#fff;position:relative;overflow:hidden}
.phero .wrap{display:grid;grid-template-columns:minmax(0,1.15fr) auto;gap:40px;align-items:center;padding-top:36px;padding-bottom:84px}
.pdemo{position:relative;justify-self:end;text-align:center}.pdemo .phone{width:228px;margin:0 auto}.pdfrog{position:absolute;left:-56px;bottom:30px;z-index:3;cursor:pointer}.pdcap{display:block;margin-top:10px;font-weight:800;color:rgba(255,255,255,.85);font-size:14px}.ptrust{display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:16px;font-weight:800;font-size:15px;color:rgba(255,255,255,.9)}.ptrust span::before{content:'';display:inline-block;width:8px;height:8px;border-radius:50%;background:#FFC531;margin-right:8px}
.phero h1{font-size:clamp(34px,4.3vw,54px);color:#fff}.phero p{font-size:19px;max-width:44ch}.phero .heroimg{display:grid;place-items:center}
.wave{display:block;width:100%;height:60px;margin-top:-59px;position:relative}.wave+section{padding-top:clamp(44px,5vw,64px)!important}
.tablet{max-width:440px;margin:0 auto;border-radius:30px;background:#1c2b30;padding:14px;box-shadow:0 24px 50px rgba(17,48,58,.25)}.tablet img{display:block;width:100%;height:auto;border-radius:18px}
.usps{display:grid;gap:22px;max-width:760px;margin:0 auto}.usp{display:grid;grid-template-columns:90px 1fr;gap:16px;align-items:start}.usp h3{font-size:24px;margin-bottom:4px}.usp p{margin:0;color:var(--soft)}
.acc details{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 18px;margin:10px 0;box-shadow:0 4px 0 var(--line)}.acc summary{font:800 20px "Baloo 2",Nunito,system-ui,sans-serif;cursor:pointer}.acc ul{margin:10px 0 0;padding-left:20px}.acc li{margin:5px 0}
.center{text-align:center}.prose{max-width:760px;margin:0 auto}.prose h2{margin:34px 0 10px;font-size:32px}.prose p,.prose li{font-size:18px}
.steps3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:20px}.steps3 div{background:var(--tint);border-radius:18px;padding:16px}.steps3 b{font:800 22px "Baloo 2",Nunito,system-ui,sans-serif;display:block}
@media(max-width:820px){.phero .wrap{grid-template-columns:1fr;gap:24px;padding-bottom:70px}.pdemo{justify-self:center}.pdfrog{left:-40px}.pdfrog svg{width:72px;height:72px}.steps3{grid-template-columns:1fr}}
'''
    ill={
     'veilig':'<svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true"><path d="M40 6l28 10v20c0 18-12 30-28 38C24 66 12 54 12 36V16z" fill="#2B7DE9"/><path d="M40 14l20 7v15c0 13-8 22-20 28-12-6-20-15-20-28V21z" fill="#FFC531"/><path d="M30 40l7 7 14-15" stroke="#0E2A33" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
     'groei':'<svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true"><path d="M8 70h64" stroke="#C9B99A" stroke-width="4" stroke-linecap="round"/><path d="M18 70V58" stroke="#17964A" stroke-width="4"/><circle cx="18" cy="54" r="6" fill="#2FC468"/><path d="M40 70V44" stroke="#17964A" stroke-width="4"/><circle cx="34" cy="44" r="7" fill="#2FC468"/><circle cx="46" cy="40" r="7" fill="#2FC468"/><path d="M62 70V26" stroke="#17964A" stroke-width="4"/><circle cx="62" cy="20" r="10" fill="#7B5CE0"/><circle cx="62" cy="20" r="4" fill="#FFC531"/></svg>',
     'ouder':'<svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true"><path d="M8 62h64" stroke="#E7E1D3" stroke-width="3"/><path d="M12 52L30 34 44 44 68 14" stroke="#17964A" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="52" r="6" fill="#0B4A57"/><circle cx="30" cy="34" r="6" fill="#0B4A57"/><circle cx="44" cy="44" r="6" fill="#0B4A57"/><circle cx="68" cy="14" r="8" fill="#FFC531"/></svg>',
     'klok':'<svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true"><circle cx="40" cy="42" r="30" fill="#fff" stroke="#FF5A36" stroke-width="6"/><path d="M40 24v18l12 8" stroke="#0E2A33" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="33" y="4" width="14" height="8" rx="3" fill="#FF5A36"/></svg>',
     'klas':'<svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true"><rect x="8" y="10" width="64" height="44" rx="6" fill="#17964A"/><path d="M18 24h30M18 34h44M18 44h22" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="34" y="56" width="12" height="16" fill="#8B5A2B"/></svg>',
    }
    wave='<svg class="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30c240 30 480 30 720 0s480-30 720 0v30H0z" fill="#F8F6F0"/></svg>'
    def skills(sub,groep7=False):
        hard={'negatief','schaal','inhoud','breukkomma'}
        return ''.join(f'<li><a href="../oefenen/{u["slug"]}/">{E(u["titel"])}</a>{" (vooral groep 8)" if groep7 and k in hard else ""}</li>' for k,u in UITLEG.items() if u['sub']==sub)
    D_REK=[{"v":"Rekenen · breuken","q":"Hoeveel is <b>¾ van 60</b>?","a":["40","45","50","15"],"ok":1,"wrong":0,"hint":"Eerst 60 : 4 = 15. Hoeveel is dan 3 keer 15?"},{"v":"Rekenen · procenten","q":"Een jas kost €80. Je krijgt <b>25% korting</b>. Wat betaal je?","a":["€55","€60","€20","€75"],"ok":1,"hint":"25% is een kwart. Een kwart van 80 is 20. Dus 80 min 20."},{"v":"Rekenen · meten","q":"<b>2,5 km</b> is hoeveel meter?","a":["250","2500","25","25 000"],"ok":1,"hint":"1 km is 1000 meter. Dus 2,5 keer 1000."}]
    D_TAAL=[{"v":"Taal · werkwoorden","q":"Welke zin is goed?","a":["Hij word morgen 12.","Hij wordt morgen 12."],"ok":1,"hint":"Hij is één persoon: stam + t. Word + t = wordt."},{"v":"Taal · spelling","q":"Welk woord is goed geschreven?","a":["vakansie","vakantie","vakantsie","vakkantie"],"ok":1,"wrong":0,"hint":"Je hoort -sie, maar je schrijft -tie."},{"v":"Taal · leestekens","q":"Welke zin is goed?","a":["Ik neem brood, kaas en melk mee.","Ik neem brood kaas en melk mee."],"ok":0,"hint":"Bij een opsomming zet je komma's tussen de dingen."}]
    D_LEZ=[{"v":"Lezen · verwijswoord","q":"Sem gaf Noor zijn boek. Van wie is het boek?","a":["Van Noor","Van Sem"],"ok":1,"hint":"'Zijn' wijst terug naar de jongen in de zin."},{"v":"Lezen · feit of mening","q":"Welke zin is een <b>mening</b>?","a":["Een week heeft 7 dagen.","Voetbal is de leukste sport."],"ok":1,"hint":"Een mening is wat iemand vindt. Je kunt het niet controleren."},{"v":"Lezen · woordbetekenis","q":"'Het regende pijpenstelen.' Wat betekent dat?","a":["Het regende heel hard","Het regende een beetje"],"ok":0,"hint":"Pijpenstelen zijn lang en recht, net als harde regen."}]
    D_WOORD=[{"v":"Woordenschat","q":"Wat betekent <b>vermijden</b>?","a":["Ergens uit de buurt blijven","Iets heel graag willen"],"ok":0,"hint":"Als je een plas vermijdt, loop je eromheen."},{"v":"Spreekwoorden","q":"Wat betekent 'de knoop doorhakken'?","a":["Een besluit nemen","Iets kapotmaken"],"ok":0,"hint":"Je twijfelt niet langer. Je kiest."},{"v":"Woordenschat","q":"Wat betekent <b>tevreden</b>?","a":["Blij met wat je hebt","Een beetje boos"],"ok":0,"hint":"Wie tevreden is, hoeft niets anders."}]
    D_G7=[{"v":"Rekenen · kommagetallen","q":"<b>3,5 + 1,2</b> = ?","a":["4,7","4,5","5,7","3,7"],"ok":0,"wrong":1,"hint":"Tel eerst de helen op, dan de tienden."},D_TAAL[0],{"v":"Rekenen · tijd","q":"De film begint om 14:15 en duurt <b>1 uur en 30 minuten</b>. Hoe laat is hij klaar?","a":["15:30","15:45","16:15","15:15"],"ok":1,"hint":"Eerst 1 uur erbij: 15:15. Dan nog 30 minuten."}]
    D_VERK=[{"v":"Verkeer · voorrang","q":"Je komt bij een kruispunt <b>zonder borden</b>. Wie gaat voor?","a":["Wie van rechts komt","Wie van links komt"],"ok":0,"wrong":1,"hint":"Zonder borden of tekens geldt: rechts gaat voor."},{"v":"Verkeer · tekens","q":"Wat betekenen <b>haaientanden</b> op de weg?","a":["Je moet voorrang geven","Je hebt voorrang"],"ok":0,"hint":"De punten wijzen naar jou. Jij wacht op het andere verkeer."},{"v":"Verkeer · afslaan","q":"Je fietst en wilt linksaf. Wat doe je eerst?","a":["Omkijken en je hand uitsteken","Meteen naar links sturen"],"ok":0,"hint":"Eerst kijken of het kan, dan laten zien wat je gaat doen."}]
    D_G8=[{"v":"Rekenen · procenten","q":"Van de 48 kinderen komen er 12 met de fiets. <b>Hoeveel procent</b> is dat?","a":["12%","25%","36%","4%"],"ok":1,"wrong":0,"hint":"12 van de 48 is een kwart. Hoeveel procent is een kwart?"},{"v":"Taal · werkwoorden","q":"Het pakje wordt morgen ...","a":["bezorgt","bezorgd"],"ok":1,"hint":"Maak het langer: het bezorgde pakje. Je hoort een d."},{"v":"Rekenen · breuken","q":"<b>1/2 + 1/4</b> = ?","a":["2/6","3/4","2/4","1/6"],"ok":1,"wrong":0,"hint":"Maak de noemers gelijk: 1/2 is 2/4."}]
    D_TOETS=[{"v":"Proeftoets · rekenen","q":"Een fles bevat <b>1,5 liter</b>. Hoeveel glazen van 250 ml schenk je daaruit?","a":["4","5","6","8"],"ok":2,"wrong":0,"hint":"1,5 liter is 1500 ml. Hoe vaak past 250 daarin?"},{"v":"Proeftoets · taalverzorging","q":"Welke zin is goed?","a":["Vind jij dat ook?","Vindt jij dat ook?"],"ok":0,"hint":"Staat jij achter het werkwoord, dan valt de t weg."},{"v":"Proeftoets · lezen","q":"Welke zin is een <b>mening</b>?","a":["Een week heeft 7 dagen.","Voetbal is de leukste sport."],"ok":1,"hint":"Een mening is wat iemand vindt. Je kunt het niet controleren."}]
    def demo_q(slug):
        if slug.startswith('verkeer'): return D_VERK
        if slug=='groep-8': return D_G8
        if slug=='doorstroomtoets' or any(k in slug for k in ('cito','iep','route-8','dia-toets','amn')): return D_TOETS
        if slug.startswith('rekenen'): return D_REK
        if slug.startswith('taal'): return D_TAAL
        if slug.startswith('begrijpend'): return D_LEZ
        if slug.startswith('woordenschat'): return D_WOORD
        if slug=='groep-7': return D_G7
        return [D_REK[0],D_TAAL[0],D_REK[1]]
    def page(slug,title,desc,h1,lead,acc,img,body,faq=None,extra_ld=None):
        rel='../'
        ld=[{"@context":"https://schema.org","@type":"WebPage","name":title,"description":desc,"url":f"https://toetskikker.nl/{slug}/"}]
        if faq: ld.append({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in faq]})
        faqh=''.join(f'<details><summary>{E(q)}</summary><p>{E(a)}</p></details>' for q,a in (faq or []))
        slot=(('Begin met de instaptoets van 12 vragen','Daarna krijgt je kind vragen op zijn eigen niveau. 7 dagen gratis, zonder betaalgegevens.') if slug.startswith('groep-') else ('Maak je klas aan in 1 minuut','Gratis voor leraren. Ouders geven zelf toestemming.') if slug=='leraren' else ('Maak een proeftoets in de vorm van jouw toets','36 vragen in 45 minuten, met een uitslag per onderdeel. 7 dagen gratis.') if ('toets' in slug or 'iep' in slug or 'route' in slug) else ('Oefen 10 minuten per dag','7 dagen gratis, zonder betaalgegevens. Daarna blijft 1 sprong per dag gratis.'))
        out=f'''<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title><meta name="description" content="{E(desc)}"><link rel="canonical" href="https://toetskikker.nl/{slug}/">
<meta name="theme-color" content="#0B4A57"><link rel="icon" href="../icon.svg" type="image/svg+xml"><link rel="stylesheet" href="../kikker.css">{FONTS.replace('@@','../')}
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script><style>{css}{PHONE_CSS}</style></head><body>{nav(rel)}
<main><section class="phero"><div class="wrap"><div><h1>{h1}</h1><p>{lead}</p><a class="cta" href="../app/">{'Maak een gratis leraar-account' if slug=='leraren' else 'Start 7 dagen gratis'}</a><div class="ptrust">{'<span>Gratis voor leraren</span><span>Ouders geven toestemming</span><span>Zonder reclame</span>' if slug=='leraren' else '<span>€4,95 per maand</span><span>Opzeggen met één klik</span><span>Zonder reclame</span>'}</div></div><div class="pdemo"><span class="pdfrog" data-kwaak="Tik op de telefoon en speel mee!">{frog(sz=96,acc=acc)}</span>{PHONE_HTML}<small class="pdcap">{'Dit zien je leerlingen. Tik om mee te spelen' if slug=='leraren' else 'Probeer het zelf: tik op de telefoon'}</small></div></div></section>{wave}
{body}
{f'<section class="band" style="padding-top:0"><div class="wrap prose acc"><h2>Veelgestelde vragen</h2>{faqh}</div></section>' if faq else ''}
<section class="band" style="background:var(--pond);color:#fff;text-align:center"><div class="wrap"><h2>{slot[0]}</h2><p>{slot[1]}</p><a class="cta" href="../app/">Start 7 dagen gratis</a></div></section>
</main>{foot(rel)}<script src="../vendor/gsap.min.js"></script><script src="../kikker.js"></script><script src="../nav.js"></script><script src="../oefenen/oefen.js"></script><script type="application/json" id="tkDemo">{json.dumps(demo_q(slug),ensure_ascii=False).replace("</","<\\/")}</script><script src="../demo.js"></script></body></html>'''
        os.makedirs(f'{ROOT}/{slug}',exist_ok=True);open(f'{ROOT}/{slug}/index.html','w').write(out)
    def usps(items): return '<section class="band" style="padding-top:0"><div class="wrap usps">'+''.join(f'<div class="usp reveal">{ill[i]}<div><h3>{E(h)}</h3><p>{E(t)}</p></div></div>' for i,h,t in items)+'</div></section>'
    def accs(title,g7): return f'''<section class="band" style="padding-top:0"><div class="wrap prose acc"><h2>{title}</h2>
<details open><summary>Rekenen</summary><ul>{skills("rekenen",g7)}</ul></details><details><summary>Taal</summary><ul>{skills("taal",g7)}</ul></details><details><summary>Begrijpend lezen</summary><ul>{skills("lezen",g7)}</ul></details></div></section>'''
    GCSS='''<style>
.tl{list-style:none;margin:22px 0 0;padding:0;position:relative}
.tl::before{content:"";position:absolute;left:19px;top:8px;bottom:8px;width:4px;border-radius:4px;background:repeating-linear-gradient(var(--lily) 0 10px,transparent 10px 18px)}
.tl li{position:relative;padding:0 0 18px 56px}
.tl li::before{content:"";position:absolute;left:8px;top:2px;width:26px;height:26px;border-radius:50%;background:var(--lily);box-shadow:0 0 0 5px #E3F4EA}
.tl li.hot::before{background:var(--coral);box-shadow:0 0 0 5px #FFE2D9}
.tl b{display:block;font:800 19px/1.2 "Baloo 2",Nunito,system-ui,sans-serif}.tl span{color:var(--soft)}
.vakken{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin-top:20px}
.vak{background:#fff;border:2px solid var(--line);border-radius:24px;padding:20px 20px 16px;position:relative;overflow:hidden}
.vak h3{font:800 24px "Baloo 2",Nunito,system-ui,sans-serif;margin:0 0 4px}.vak .pain{background:var(--bg);border-radius:14px;padding:10px 12px;font-weight:700;font-size:15px;margin:12px 0}
.vak ul{padding-left:18px;margin:8px 0}.vak a{font-weight:800;color:var(--pond)}
.vak .vi{position:absolute;right:-14px;top:-14px;width:86px;height:86px;border-radius:50%;opacity:.16}
.tips{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-top:18px}
.tip{background:var(--pond);color:#fff;border-radius:22px;padding:18px}.tip b{display:block;font:800 20px "Baloo 2",Nunito,system-ui,sans-serif;margin-bottom:4px;color:#FFE08A}
.feel{display:grid;grid-template-columns:1.2fr .8fr;gap:24px;align-items:center}
@media (max-width:760px){.feel{grid-template-columns:1fr}}
.feel .big{font:800 clamp(30px,5vw,44px)/1.05 "Baloo 2",Nunito,system-ui,sans-serif;margin:0 0 12px}
.gcards{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin-top:18px}
.gcard{border-radius:22px;padding:18px;color:#0E2A33;min-height:150px;display:flex;flex-direction:column;justify-content:flex-end;position:relative;overflow:hidden;box-shadow:0 6px 0 rgba(0,0,0,.12)}
.gcard b{font:800 21px/1.05 "Baloo 2",Nunito,system-ui,sans-serif}.gcard small{font-weight:700;opacity:.8}.gcard svg{position:absolute;top:12px;right:12px;width:56px;height:56px}
.pricebox{display:flex;gap:20px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:#fff;border:3px solid var(--lily);border-radius:26px;padding:22px 24px}
.pricebox .pr{font:800 44px/1 "Baloo 2",Nunito,system-ui,sans-serif;color:var(--pond)}.pricebox .pr small{font:700 16px Nunito;color:var(--soft)}
.pricebox ul{margin:0;padding-left:18px;font-weight:700}
</style>'''
    GAMES_HTML='''<div class="gcards">
<div class="gcard reveal" style="background:#FFC531"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".5"/><text x="30" y="40" text-anchor="middle" font-family="Baloo 2",Nunito,system-ui,sans-serif font-weight="800" font-size="26" fill="#0E2A33">7×8</text></svg><b>Tafelrace</b><small>Spring naar het goede antwoord</small></div>
<div class="gcard reveal" style="background:#FF8A5B"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#E0A04A"/><circle cx="30" cy="30" r="23" fill="#FFE3A3"/><path d="M30 30V7A23 23 0 0 1 53 30z" fill="#FF5A36"/></svg><b>Breukenpizza</b><small>Pak precies het goede deel</small></div>
<div class="gcard reveal" style="background:#7EC8FF"><svg viewBox="0 0 60 60"><rect x="6" y="16" width="48" height="24" rx="10" fill="#fff"/><text x="30" y="33" text-anchor="middle" font-family="Baloo 2",Nunito,system-ui,sans-serif font-weight="800" font-size="14" fill="#FF5A36">wor_</text></svg><b>Woordenregen</b><small>d, t of dt voor het in het water valt</small></div>
<div class="gcard reveal" style="background:#8EE6A8"><svg viewBox="0 0 60 60"><path d="M30 4l7 5 9-1 3 8 8 5-3 9 3 9-8 5-3 8-9-1-7 5-7-5-9 1-3-8-8-5 3-9-3-9 8-5 3-8 9 1z" fill="#17964A"/><circle cx="30" cy="30" r="16" fill="#fff"/><text x="30" y="36" text-anchor="middle" font-family="Baloo 2",Nunito,system-ui,sans-serif font-weight="800" font-size="16" fill="#FF5A36">7</text></svg><b>Badges en reeksen</b><small>Elke dag oefenen levert iets op</small></div></div>'''
    PRICE='''<section class="band" style="padding-top:0"><div class="wrap"><div class="pricebox reveal"><div><div style="font-weight:800;color:var(--lily)">Maandpas voor het hele gezin</div><div class="pr">€4,95 <small>per maand</small></div></div><ul><li>Alle kinderen, alle onderdelen, alle spellen</li><li>7 dagen gratis, geen betaalgegevens nodig</li><li>Pauzeren of opzeggen met één klik</li></ul><a class="cta" href="../app/">Start 7 dagen gratis</a></div></div></section>'''
    def vak(titel, kleur, intro, pain, items, links):
        return (f'<div class="vak reveal"><div class="vi" style="background:{kleur}"></div><h3>{titel}</h3><p>{intro}</p><div class="pain">{pain}</div><ul>'
                + ''.join(f'<li>{i}</li>' for i in items) + '</ul><p style="margin:6px 0 0">' + ' · '.join(f'<a href="../oefenen/{s}/">{t}</a>' for s, t in links) + '</p></div>')

    g7 = (GCSS + '''<section class="band" style="padding-top:0"><div class="wrap prose"><h2>Groep 7 in één oogopslag</h2><p>Groep 7 is het jaar waarin de stof flink moeilijker wordt en de middelbare school ineens dichtbij voelt. Zo ziet het jaar er meestal uit:</p>
<ol class="tl"><li class="reveal"><b>Herfst: nieuwe stof</b><span>Breuken, procenten en werkwoordspelling komen erbij. Teksten worden langer.</span></li>
<li class="reveal"><b>Winter: toetsen van school</b><span>Je kind maakt de middentoetsen. Daar zie je goed waar het staat.</span></li>
<li class="reveal hot"><b>Voorjaar: verkeersexamen</b><span>Op de meeste scholen in groep 7. <a href="../verkeersexamen-groep-7-oefenen/">Oefen de borden en voorrangsregels</a>.</span></li>
<li class="reveal hot"><b>Eind van het jaar: pre-advies</b><span>Sommige scholen geven al een eerste advies voor de middelbare school. Andere wachten tot groep 8.</span></li></ol></div></section>
<section class="band" style="padding-top:0"><div class="wrap"><h2>Wat leert je kind in groep 7?</h2><div class="vakken">'''
      + vak('Rekenen', '#FFC531', 'Rekenen wordt in groep 7 ineens een stuk abstracter.', 'Herken je dit? Je wilt helpen met huiswerk, maar ze leren het anders dan jij vroeger.',
            ['Breuken, procenten en kommagetallen', 'Verhoudingen en schaal', 'Oppervlakte en inhoud', 'Staartdelingen en grote getallen'],
            [('breuken-uitleg-groep-8', 'Breuken'), ('procenten-uitleg-groep-8', 'Procenten'), ('schaal-kaart-rekenen-groep-8', 'Schaal')])
      + vak('Taal', '#7EC8FF', 'Spelling en grammatica worden een stuk lastiger.', 'Werkwoorden zijn voor veel kinderen hét struikelblok in groep 7.',
            ['Werkwoordspelling: d, t of dt', 'Zinsdelen en woordsoorten', 'Moeilijke woorden zoals trema en leenwoorden', 'Spreekwoorden en uitdrukkingen'],
            [('werkwoordspelling-uitleg-groep-8', 'Werkwoorden'), ('zinsdelen-ontleden-groep-8', 'Zinsdelen'), ('spelling-oefenen-groep-8', 'Spelling')])
      + vak('Begrijpend lezen', '#8EE6A8', 'De teksten worden langer en de vragen slimmer.', 'Snel lezen is iets anders dan goed begrijpen wat er staat.',
            ['De hoofdgedachte vinden', 'Feit of mening herkennen', 'Verwijswoorden', 'Conclusies trekken'],
            [('hoofdgedachte-tekst-groep-8', 'Hoofdgedachte'), ('feit-of-mening-groep-8', 'Feit of mening'), ('verwijswoorden-uitleg-groep-8', 'Verwijswoorden')])
      + '''</div></div></section>
<section class="band" style="padding-top:0"><div class="wrap feel"><div><p class="big">Alvast wennen aan toetsvragen</p><p>Bij een toets gaat het vaak niet om wat je weet, maar om hoe de vraag gesteld wordt. In Toetskikker zien kinderen al in groep 7 vragen in de vorm van de doorstroomtoets. Gaat het fout, dan doet de kikker eerst voor hoe het moet en komt er een makkelijkere vraag. Zo bouwt je kind zelfvertrouwen op, zonder druk.</p></div>
<div class="reveal" style="text-align:center">''' + frog(sz=210, acc='bril') + '''</div></div></section>
<section class="band" style="padding-top:0"><div class="wrap"><h2>Oefenen dat niet voelt als huiswerk</h2><p>Na de dagelijkse sprong wachten de spellen. Ze oefenen dezelfde stof: tafels, breuken en werkwoorden.</p>''' + GAMES_HTML + '''</div></section>'''
      + usps([('groei', 'Groeit mee', 'Gaat een onderdeel goed, dan wordt het moeilijker. Lukt het niet, dan doet de kikker het eerst voor.'), ('veilig', 'Veilig en zonder reclame', 'Geen chat, geen reclame, geen echte namen. Kopen zit achter de pincode van de ouder.'), ('ouder', 'Jij kijkt mee', 'Per onderdeel zie je hoe het gaat, met een tip om het thuis uit te leggen.')])
      + PRICE)
    page('groep-7', 'Oefenen in groep 7: rekenen, taal, lezen en verkeer | Toetskikker', 'Groep 7 is een belangrijk jaar: breuken, werkwoorden, langere teksten, verkeersexamen en soms al een pre-advies. Oefen 10 minuten per dag, zonder reclame.',
         'Oefenen in groep 7', 'Groep 7 is een belangrijk jaar. Nieuwe stof, een verkeersexamen en de middelbare school komt in zicht. Met 10 minuten per dag houdt je kind het bij, op zijn eigen niveau.', 'tas', 'app-home.jpg', g7,
         faq=[('Is Toetskikker niet te moeilijk voor groep 7?', 'Nee. Bij een kind in groep 7 begint elk onderdeel op niveau 1. Lastige onderdelen komen pas als het basiswerk goed gaat.'), ('Kan mijn kind ook oefenen voor het verkeersexamen?', 'Ja. In de app staat een verkeersexamen met de belangrijkste borden en voorrangsregels, met uitleg bij elke vraag.'), ('Hoe lang moet mijn kind per dag oefenen?', 'Een sprong duurt ongeveer 10 minuten. Je kiest zelf hoeveel sprongen per dag.'), ('Kan mijn kind in groep 8 doorgaan?', 'Ja. Zet in het ouderdeel de groep op 8. De voortgang blijft bewaard.')])

    g8 = (GCSS + '''<section class="band" style="padding-top:0"><div class="wrap prose"><h2>Het laatste jaar, maand voor maand</h2><p>Groep 8 gaat snel. Dit zijn de belangrijke momenten in schooljaar 2026-2027:</p>
<ol class="tl"><li class="reveal"><b>September tot december: rustig opbouwen</b><span>Tien minuten per dag. Lastige onderdelen komen vanzelf vaker terug.</span></li>
<li class="reveal hot"><b>10 tot en met 31 januari 2027: voorlopig schooladvies</b><span>De leerkracht geeft een eerste advies voor de middelbare school.</span></li>
<li class="reveal hot"><b>25 januari tot en met 12 februari 2027: doorstroomtoets</b><span>Op papier op 26 en 27 januari. De digitale toets op een dag die de school kiest.</span></li>
<li class="reveal"><b>Uiterlijk 24 maart 2027: definitief advies</b><span>Scoort je kind hoger dan het voorlopige advies, dan kijkt de school opnieuw.</span></li>
<li class="reveal"><b>25 tot en met 31 maart 2027: aanmelden</b><span>Je meldt je kind aan bij de middelbare school.</span></li></ol></div></section>
<section class="band" style="padding-top:0"><div class="wrap"><h2>Wat oefent je kind in groep 8?</h2><div class="vakken">'''
      + vak('Rekenen', '#FFC531', 'Alles uit groep 7 komt terug, maar dan sneller en in één opgave gecombineerd.', 'Op de toets staan verhaalsommen waar breuken, procenten en tabellen door elkaar heen lopen.',
            ['Breuken, procenten en kommagetallen omrekenen', 'Verhoudingen en schaal', 'Tabellen en grafieken lezen', 'Meten, tijd en geld'],
            [('breuken-kommagetallen-procenten-groep-8', 'Breuken en procenten'), ('tabellen-grafieken-lezen-groep-8', 'Grafieken'), ('verhoudingen-uitleg-groep-8', 'Verhoudingen')])
      + vak('Taal', '#7EC8FF', 'Taalverzorging telt mee voor het referentieniveau.', 'Een d of t vergeten kost op de toets net zo veel als een rekenfout.',
            ['Werkwoordspelling in alle tijden', 'Leestekens en hoofdletters', 'Zinsdelen benoemen', 'Woordenschat en spreekwoorden'],
            [('werkwoordspelling-uitleg-groep-8', 'Werkwoorden'), ('leestekens-hoofdletters-groep-8', 'Leestekens'), ('woordenschat-spreekwoorden-groep-8', 'Spreekwoorden')])
      + vak('Begrijpend lezen', '#8EE6A8', 'Het grootste deel van de toets is lezen.', 'Ook rekenvragen zijn vaak leesvragen: wie de tekst niet snapt, maakt de som fout.',
            ['Tekstdoel en hoofdgedachte', 'Conclusies trekken', 'Volgorde in een tekst', 'Woordbetekenis uit de tekst halen'],
            [('tekstdoel-uitleg-groep-8', 'Tekstdoel'), ('conclusie-trekken-tekst-groep-8', 'Conclusie'), ('volgorde-tekst-groep-8', 'Volgorde')])
      + '''</div></div></section>
<section class="band" style="padding-top:0"><div class="wrap"><h2>Warmdraaien voor de doorstroomtoets</h2><p>Een goede voorbereiding is meer dan sommen maken. Vier dingen die echt helpen:</p><div class="tips">
<div class="tip reveal"><b>Kort en vaak</b>Tien minuten per dag werkt beter dan een uur in het weekend.</div>
<div class="tip reveal"><b>Weet wat er komt</b>Maak een paar proeftoetsen in de vorm van de toets van de school: Cito, IEP, Route 8, Dia of AMN.</div>
<div class="tip reveal"><b>Slaap en rust</b>Een uitgerust kind leest beter. De week van de toets geen extra oefenwerk meer.</div>
<div class="tip reveal"><b>Geen druk</b>Je kunt niet zakken. Een hogere score kan het advies alleen maar omhoog brengen.</div></div>
<p style="margin-top:16px"><a href="../doorstroomtoets/" style="font-weight:800;color:var(--pond)">Alles over de doorstroomtoets 2027</a></p></div></section>
<section class="band" style="padding-top:0"><div class="wrap feel"><div><p class="big">Nog even de oudste van school</p><p>Groep 8 is ook het jaar van de musical, het kamp en het afscheid. Je kind is de oudste van school en dat voelt goed. Tegelijk komt de brugklas eraan, met een nieuwe school, nieuwe vrienden en een rooster. Toetskikker zorgt dat het oefenen klein en voorspelbaar blijft, zodat er tijd overblijft voor de leuke dingen. Na de toets gaat de app gewoon door met de brugklas: Engels en plannen.</p></div>
<div class="reveal" style="text-align:center">''' + frog(sz=210, acc='pet') + '''</div></div></section>
<section class="band" style="padding-top:0"><div class="wrap"><h2>Proeftoetsen en spellen</h2><p>Kies welke toets de school doet. De proeftoets volgt die vorm en de app telt af naar de toetsdag. Na de dagelijkse sprong wachten de spellen.</p>''' + GAMES_HTML + '''</div></section>'''
      + usps([('klok', 'Proeftoets zoals de echte', 'Kies welke toets de school doet. Bij Route 8 worden de vragen moeilijker of makkelijker, net als bij de echte toets.'), ('ouder', 'Toetsklaar-meter', 'Per onderdeel zie je of je kind op weg is naar 1F, 2F of 1S.'), ('groei', 'Herhalen op het goede moment', 'Foute vragen komen na 1, 3 en 7 dagen terug, zodat de stof blijft hangen.')])
      + PRICE)
    page('groep-8', 'Oefenen in groep 8: klaar voor de doorstroomtoets 2027 | Toetskikker', 'Groep 8: alle data van 2027, wat je kind moet kunnen voor rekenen, taal en lezen, proeftoetsen in de vorm van Cito, IEP, Route 8, Dia of AMN. €4,95 per maand.',
         'Oefenen in groep 8', 'Het laatste jaar op de basisschool. Afscheid, musical en de brugklas in zicht. En eerst de doorstroomtoets, tussen 25 januari en 12 februari 2027. Zo bereidt je kind zich rustig voor.', 'hoed', 'app-spiegel.jpg', g8,
         faq=[('Welke doorstroomtoetsen zijn er?', 'Er zijn zes erkende doorstroomtoetsen: Leerling in beeld (Cito), IEP, Route 8, Dia, AMN en de DOE-toets van de overheid. De school kiest welke toets je kind maakt.'), ('Wanneer moet mijn kind beginnen met oefenen?', 'Hoe eerder, hoe rustiger. Tien minuten per dag vanaf de herfst is genoeg.'), ('Is dit een officiële toets?', 'Nee. Toetskikker is een oefenapp. De uitslag van de proeftoets is een indicatie, geen officiële score.'), ('Wat als mijn kind na de toets klaar is?', 'De app gaat door met de brugklas: Engels, plannen en de zomer tussen groep 8 en de brugklas.')])
    page('leraren','Gratis klasoverzicht voor leraren | Toetskikker','Leraren in groep 7 en 8 zien gratis per leerling de oefenresultaten en welke onderdelen de klas lastig vindt. Ouders geven zelf toestemming.',
         'Gratis klasoverzicht voor leraren','Maak een klas aan en deel de klascode met ouders. Je ziet per leerling de oefenresultaten en per onderdeel wat de klas lastig vindt. Gratis, zonder reclame.','leesbril','app-home.jpg',
         usps([('klas','Klascode in 1 minuut','Maak een gratis leraar-account, maak een klas aan en deel de code. Ouders vullen de code zelf in.'),('veilig','Ouders geven toestemming','Je ziet alleen kinderen van wie de ouder de klascode heeft ingevuld, en dan alleen de bijnaam en de oefenresultaten.'),('ouder','Zie wat de klas lastig vindt','Per onderdeel zie je het percentage goed van de hele klas. Zo weet je welke stof je nog een keer uitlegt.')])+
         '<section class="band" style="padding-top:0"><div class="wrap prose"><h2>Zo werkt het</h2><div class="steps3"><div><b>1. Account</b>Maak in de app een leraar-account.</div><div><b>2. Klas</b>Maak een klas aan en kopieer de klascode.</div><div><b>3. Ouders</b>Deel de code. Ouders koppelen hun kind zelf.</div></div><p style="margin-top:20px"><a class="cta green" href="../app/#leraar">Maak een gratis leraar-account</a></p></div></section>',
         faq=[('Kost het iets voor de school?','Nee. Het klasoverzicht is gratis. Ouders kiezen zelf of ze lid worden.'),('Moeten leerlingen een account maken?','Nee. Kinderen hebben geen account nodig. De ouder koppelt het kind en vult de klascode in.'),('Waar staan de gegevens?','In de EU, beveiligd per account. De school ziet alleen de bijnaam en de oefenresultaten.')])
    TOETSLIJST=[('cito-doorstroomtoets-oefenen','Leerling in beeld (Cito)','Cito','de Leerling in beeld-doorstroomtoets van Cito','Cito B.V.','op papier of op de computer','Ruim de helft van alle groep 8-leerlingen maakt deze toets. Het is de opvolger van de bekende Cito-eindtoets. De vragen lijken op de Cito-toetsen die je kind al jaren op school maakt.','Kies in het ouderdeel "Leerling in beeld (Cito)". De proeftoets heeft dan veel rekenvragen, taalverzorging en een paar langere leesteksten.'),
     ('iep-oefenen','IEP-doorstroomtoets','IEP','de IEP-doorstroomtoets','Bureau ICE','op papier of op de computer','De IEP-toets gebruikt veel plaatjes en korte vragen. Kinderen schrijven het antwoord soms zelf op in plaats van een keuze aan te kruisen.','Kies in het ouderdeel "IEP-doorstroomtoets". De proeftoets heeft dan kortere vragen en vaker een open antwoord.'),
     ('route-8-oefenen','Route 8','Route 8','de ROUTE 8-doorstroomtoets','A-VISION','op de computer','Route 8 past zich aan je kind aan. Gaat een vraag goed, dan wordt de volgende moeilijker. Gaat hij fout, dan wordt de volgende makkelijker. Zo maakt elk kind een eigen toets.','Kies in het ouderdeel "Route 8". De proeftoets werkt dan ook zo: de vragen worden moeilijker of makkelijker, afhankelijk van de antwoorden.'),
     ('dia-toets-oefenen','Dia-doorstroomtoets','Dia','de Dia-doorstroomtoets','Diataal','op de computer','De Dia-toets heeft relatief veel taal en lezen. Je kind leest teksten en beantwoordt daar vragen over.','Kies in het ouderdeel "Dia-doorstroomtoets". De proeftoets heeft dan meer taal- en leesvragen.'),
     ('amn-doorstroomtoets-oefenen','AMN-doorstroomtoets','AMN','de AMN-doorstroomtoets','AMN','op de computer','De AMN-toets meet net als de andere toetsen taal en rekenen.','Kies in het ouderdeel "AMN-doorstroomtoets". De proeftoets heeft dan een mix van rekenen, taal en lezen.')]
    DATUM=('<h2>Wanneer is de doorstroomtoets in 2027?</h2><ul>'
      '<li><b>10 tot en met 31 januari 2027:</b> je kind krijgt het voorlopig schooladvies.</li>'
      '<li><b>25 januari tot en met 12 februari 2027:</b> groep 8 maakt de doorstroomtoets. De school kiest de dag.</li>'
      '<li><b>26 en 27 januari 2027:</b> de toets op papier.</li>'
      '<li><b>Uiterlijk 15 maart 2027:</b> de school krijgt de uitslag.</li>'
      '<li><b>Uiterlijk 24 maart 2027:</b> je krijgt het definitieve schooladvies.</li>'
      '<li><b>25 tot en met 31 maart 2027:</b> aanmelden bij de middelbare school.</li></ul>'
      '<p style="font-size:14px;color:var(--soft)">Bron: Rijksoverheid en VO-raad, tijdpad schooljaar 2026-2027.</p>')
    tlinks='<ul>'+''.join(f'<li><a href="../{t[0]}/">{t[1]} oefenen</a></li>' for t in TOETSLIJST)+'</ul>'
    dbody=('<section class="band" style="padding-top:0"><div class="wrap prose">'
      '<h2>Wat is de doorstroomtoets?</h2><p>Sinds schooljaar 2023-2024 heet de eindtoets in groep 8 de doorstroomtoets. De toets is een laatste check op het voorlopig schooladvies. Scoort je kind hoger dan het advies, dan moet de school het advies opnieuw bekijken. Je kunt niet zakken voor de toets.</p>'
      +DATUM+
      '<h2>Welke toetsen zijn er?</h2><p>Er zijn zes erkende doorstroomtoetsen. De school kiest er een. Lees per toets hoe hij werkt en hoe je kind ervoor oefent:</p>'+tlinks+
      '<p>De zesde is de DOE-toets van de overheid. Die is in 2026 alleen in een braille- en slechtziendenversie afgenomen, omdat te weinig scholen hem kozen. Vanaf schooljaar 2029-2030 wil het kabinet nog maar één doorstroomtoets.</p>'
      '<h2>Wat wordt er getoetst?</h2><p>De toets meet taal en rekenen. Bij taal gaat het om lezen en taalverzorging (spelling, werkwoorden, interpunctie en grammatica). Bij rekenen om getallen, verhoudingen (breuken, procenten, kommagetallen), meten en meetkunde, en verbanden (tabellen en grafieken). De uitslag laat zien op welk referentieniveau je kind zit: 1F, 2F of 1S.</p>'
      '<h2>Hoe bereid je je kind voor?</h2><p>Kort en vaak werkt beter dan lang en af en toe. Tien minuten per dag, met uitleg bij fouten en herhaling van lastige vragen. Maak een paar keer een proeftoets in de vorm van de toets van de school, zodat je kind weet wat het kan verwachten. En houd het rustig: een uitgeruste kind maakt de toets beter.</p>'
      '</div></section>')
    page('doorstroomtoets','Doorstroomtoets 2027: datum, toetsen en oefenen | Toetskikker','Doorstroomtoets 2027: van 25 januari tot en met 12 februari, op papier 26 en 27 januari. Alle 6 toetsen (Cito, IEP, Route 8, Dia, AMN, DOE) en hoe je kind oefent.',
         'Doorstroomtoets 2027: alles voor ouders','Wanneer je kind de toets maakt, welke toetsen er zijn en hoe je je kind rustig voorbereidt.','hoed','app-spiegel.jpg',dbody,
         faq=[('Wanneer is de doorstroomtoets 2027?','Tussen 25 januari en 12 februari 2027. De toets op papier is op 26 en 27 januari 2027. De school kiest de dag voor de digitale toets.'),('Mag mijn kind de doorstroomtoets in groep 7 maken?','Alleen als je kind na groep 7 al naar de middelbare school gaat. Om te oefenen kan je kind wel oefenvragen maken, zoals in Toetskikker.'),('Wat als mijn kind lager scoort dan het advies?','Het advies blijft dan staan. Alleen bij een hogere score kijkt de school opnieuw naar het advies.'),('Moet ik bijles regelen?','Meestal niet. Dagelijks kort oefenen met uitleg helpt veel kinderen al. Twijfel je, overleg dan met de leerkracht.')])
    for slug,naam,kort,lang,maker,vorm,over,inapp in TOETSLIJST:
        andere='<ul>'+''.join(f'<li><a href="../{t[0]}/">{t[1]} oefenen</a></li>' for t in TOETSLIJST if t[0]!=slug)+'<li><a href="../doorstroomtoets/">Alles over de doorstroomtoets</a></li></ul>'
        body=('<section class="band" style="padding-top:0"><div class="wrap prose">'
          f'<h2>Wat is {E(lang)}?</h2><p>{E(lang[0].upper()+lang[1:])} is een van de zes erkende doorstroomtoetsen voor groep 8. De toets komt van {E(maker)} en je kind maakt hem {E(vorm)}. {E(over)}</p>'
          '<h2>Wat zit er in de toets?</h2><p>Net als bij alle doorstroomtoetsen gaat het om taal en rekenen: begrijpend lezen, spelling en werkwoorden, interpunctie, grammatica, getallen, breuken, procenten, kommagetallen, meten, meetkunde en tabellen en grafieken. De uitslag laat zien of je kind op 1F, 2F of 1S zit.</p>'
          +DATUM+
          f'<h2>{E(kort)} oefenen met Toetskikker</h2><p>{E(inapp)} Daarnaast oefent je kind elke dag 10 minuten met vragen die zich aanpassen aan zijn niveau. Foute vragen komen na 1, 3 en 7 dagen terug.</p>'
          '<h2>Gratis uitleg per onderwerp</h2><ul><li><a href="../oefenen/breuken-kommagetallen-procenten-groep-8/">Breuken, kommagetallen en procenten</a></li><li><a href="../oefenen/werkwoordspelling-uitleg-groep-8/">Werkwoordspelling</a></li><li><a href="../oefenen/hoofdgedachte-tekst-groep-8/">Hoofdgedachte van een tekst</a></li><li><a href="../oefenen/tabellen-grafieken-lezen-groep-8/">Tabellen en grafieken</a></li><li><a href="../oefenen/">Alle uitleg</a></li></ul>'
          '<h2>Andere doorstroomtoetsen</h2>'+andere+
          f'<p style="font-size:14px;color:var(--soft)">Toetskikker is een oefenapp en is niet verbonden aan {E(maker)}. We noemen de naam van de toets alleen zodat je weet waarvoor je kind oefent.</p>'
          '</div></section>')
        page(slug,('Cito doorstroomtoets oefenen (Leerling in beeld)' if kort=='Cito' else f'{naam} oefenen: doorstroomtoets groep 8')+' | Toetskikker',f'Oefenen voor {lang} in groep 8: hoe de toets werkt, de data in 2027 en een proeftoets in dezelfde vorm.',
             f'{E(naam)} oefenen',f'Maakt je kind in groep 8 {E(lang)}? Hier lees je hoe de toets werkt en hoe je kind er thuis rustig voor oefent.','hoed','app-spiegel.jpg',body,
             faq=[(f'Is dit de echte {kort}-toets?',f'Nee. Toetskikker is een oefenapp en is niet verbonden aan {maker}. De proeftoets lijkt op de vorm van de toets, maar de vragen zijn van ons.'),('Hoe weet ik welke toets de school doet?','Dat staat meestal in de schoolgids of de nieuwsbrief van groep 8. Je kunt het ook aan de leerkracht vragen.'),('Hoeveel moet mijn kind oefenen?','Tien minuten per dag is genoeg. Begin liefst een paar maanden voor de toets.')])
    VAKP = [
      ('rekenen-oefenen', 'rekenen', 'Rekenen oefenen voor groep 7 en 8', 'Rekenen oefenen groep 7 en 8: uitleg en spellen | Toetskikker',
       'Rekenen oefenen voor groep 7 en 8: breuken, procenten, kommagetallen, verhoudingen, meten en grafieken. Gratis uitleg en dagelijks oefenen in de app.',
       'Breuken, procenten, kommagetallen en verhaalsommen. Alles wat je kind voor de doorstroomtoets moet kunnen, in korte stappen.',
       'Op de doorstroomtoets zijn veel rekenvragen eigenlijk leesvragen: een verhaal met een tabel of plaatje. Oefen daarom altijd met het hele verhaal, niet alleen met kale sommen.',
       ['tafel', 'pizza']),
      ('taal-oefenen', 'taal', 'Taal oefenen voor groep 7 en 8', 'Taal oefenen groep 7 en 8: spelling en werkwoorden | Toetskikker',
       'Taal oefenen voor groep 7 en 8: werkwoordspelling, spelling, leestekens, zinsdelen en spreekwoorden. Gratis uitleg en dagelijks oefenen in de app.',
       'Werkwoorden, spelling, leestekens en zinsdelen. De taalverzorging van de doorstroomtoets, uitgelegd zoals een kind het snapt.',
       'Werkwoordspelling is voor de meeste kinderen het lastigste stuk. Het helpt om elke dag een paar zinnen te doen in plaats van één keer per week een hele lijst.',
       ['regen']),
      ('begrijpend-lezen-oefenen', 'lezen', 'Begrijpend lezen oefenen voor groep 7 en 8', 'Begrijpend lezen oefenen groep 7 en 8 | Toetskikker',
       'Begrijpend lezen oefenen voor groep 7 en 8: hoofdgedachte, tekstdoel, feit of mening, verwijswoorden en conclusies. Gratis uitleg en korte teksten in de app.',
       'Hoofdgedachte, tekstdoel, feit of mening en verwijswoorden. Het grootste deel van de doorstroomtoets is lezen.',
       'Laat je kind na het lezen in één zin vertellen waar de tekst over ging. Lukt dat, dan is de hoofdgedachte meestal ook goed.',
       []),
      ('woordenschat-oefenen', 'woordenschat', 'Woordenschat oefenen voor groep 7 en 8', 'Woordenschat oefenen groep 7 en 8, met spreekwoorden | Toetskikker',
       'Woordenschat oefenen voor groep 7 en 8: moeilijke woorden, spreekwoorden en woordbetekenis uit de tekst halen. Gratis uitleg en oefenen in de app.',
       'Moeilijke woorden, spreekwoorden en de betekenis van een woord uit de tekst halen. Een grote woordenschat helpt bij elk vak.',
       'Praat thuis over woorden die je kind niet kent. Vraag eerst wat het denkt dat het woord betekent en kijk dan samen in de tekst of dat klopt.',
       [])]
    GNAMES = {'tafel': 'Tafelrace', 'pizza': 'Breukenpizza', 'regen': 'Woordenregen'}
    WOORD = ['woordenschat-spreekwoorden-groep-8', 'woordbetekenis-tekst-groep-8', 'verwijswoorden-uitleg-groep-8']
    for slug, sub, h1, title, desc, lead, tip, games in VAKP:
        if sub == 'woordenschat':
            items = [u for u in UITLEG.values() if u['slug'] in WOORD]
        else:
            items = [u for u in UITLEG.values() if u['sub'] == sub]
        cards = ''.join(f'<a class="vk2 reveal" href="../oefenen/{u["slug"]}/"><b>{E(u["titel"])}</b><span>{E(u["kort"])}</span></a>' for u in items)
        andere = ''.join(f'<a href="../{x[0]}/">{E(x[2].split(" oefenen")[0])}</a>' for x in VAKP if x[0] != slug)
        gm = (f'<h2>Leren met een spel</h2><p>In de app wachten na de dagelijkse sprong de spellen. Voor dit vak: {", ".join(GNAMES[g] for g in games)}.</p>' + GAMES_HTML) if games else ''
        body = (GCSS + '''<style>.vk2s{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;margin-top:16px}
.vk2{display:block;background:#fff;border:2px solid var(--line);border-radius:20px;padding:16px;text-decoration:none;color:var(--ink);transition:transform .15s,border-color .15s}
.vk2:hover{transform:translateY(-3px);border-color:var(--lily)}.vk2 b{display:block;font:800 20px "Baloo 2",Nunito,system-ui,sans-serif;margin-bottom:4px}.vk2 span{font-size:15px;color:var(--soft)}
.vtip{background:var(--pond);color:#fff;border-radius:22px;padding:20px 22px;margin-top:24px}.vtip b{color:#FFE08A;font:800 20px "Baloo 2",Nunito,system-ui,sans-serif;display:block;margin-bottom:4px}
.vand{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.vand a{background:#fff;border:2px solid var(--line);border-radius:999px;padding:8px 14px;font-weight:800;text-decoration:none;color:var(--ink)}</style>'''
                + f'<section class="band" style="padding-top:0"><div class="wrap"><h2>Gratis uitleg per onderwerp</h2><p>Elk onderwerp in 3 stappen, met een oefenvraag en een tip voor ouders.</p><div class="vk2s">{cards}</div>'
                + f'<div class="vtip reveal"><b>Tip voor thuis</b>{E(tip)}</div>{gm}<h2 style="margin-top:34px">Andere vakken</h2><div class="vand">{andere}</div></div></section>'
                + PRICE)
        page(slug, title, desc, h1, lead, 'bril' if sub == 'lezen' else 'pet', 'app-home.jpg', body,
             faq=[('Is de uitleg gratis?', 'Ja. Alle uitlegpagina\'s met oefenvraag zijn gratis. In de app oefent je kind elke dag met nieuwe vragen op zijn eigen niveau.'),
                  ('Past dit bij wat ze op school leren?', 'Ja. De onderwerpen volgen de referentieniveaus 1F, 2F en 1S die ook op de doorstroomtoets getoetst worden.')])
    vbody=(GCSS+'<section class="band" style="padding-top:0"><div class="wrap prose"><h2>Wat is het verkeersexamen?</h2><p>De meeste scholen doen in groep 7 mee aan het verkeersexamen van Veilig Verkeer Nederland. Het examen bestaat uit een theorie-examen met vragen over borden en regels. Veel gemeenten organiseren ook een praktijkexamen, waarbij je kind een route door de eigen woonplaats fietst. Het examen is meestal in het voorjaar. De precieze datum hoor je van school.</p>'
      '<h2>Wat moet je kind kennen?</h2><ul><li>Verkeersborden: stop, voorrang verlenen, voorrangsweg, verboden in te rijden, fietspad</li><li>Voorrangsregels: verkeer van rechts, trams, uitritten en zebrapaden</li><li>Haaientanden en verkeerslichten, ook knipperend oranje</li><li>Richting aangeven, verlichting en de dode hoek van vrachtwagens</li><li>Geen telefoon in je hand op de fiets</li></ul>'
      '<h2>Oefenen in Toetskikker</h2><p>In de app staat een verkeersexamen met 24 vragen. Je kind krijgt elke ronde 10 vragen, met plaatjes van de borden en uitleg na elk antwoord. Haal 7 of meer goed en je bent geslaagd.</p>'
      '<p style="font-size:14px;color:var(--soft)">Toetskikker is niet verbonden aan Veilig Verkeer Nederland. Het echte examen kan andere vragen hebben.</p></div></section>'+PRICE)
    page('verkeersexamen-groep-7-oefenen','Verkeersexamen groep 7 oefenen: borden en voorrang | Toetskikker','Oefen voor het verkeersexamen in groep 7: verkeersborden, voorrangsregels, haaientanden en de dode hoek. 10 vragen per ronde met uitleg.',
         'Verkeersexamen groep 7 oefenen','Het verkeersexamen komt eraan. Oefen de borden en voorrangsregels met korte rondes van 10 vragen, met uitleg bij elk antwoord.','pet','app-home.jpg',vbody,
         faq=[('Wanneer is het verkeersexamen?','Meestal in het voorjaar van groep 7. De school vertelt de precieze datum.'),('Hoeveel vragen moet je goed hebben?','Dat verschilt per jaar. In onze oefenrondes ben je geslaagd met 7 van de 10 goed.'),('Is er ook een praktijkexamen?','In veel gemeenten wel. Dan fiets je een route door je eigen woonplaats.')])

    # ---------- werkbladen ----------
    from werkbladen import BLADEN
    KL={'Rekenen':'#7B5CE0','Taal':'#FF5A36','Lezen':'#E0A800'}
    wcards=''.join(f'<a class="wb" href="{b[0]}.pdf" download data-track="Werkblad {E(b[1])}"><span class="wbi" style="background:{KL[b[2]]}">{E(b[2])}</span><b>{E(b[1])}</b><small>{len(b[5])} opgaven met antwoorden · pdf, 2 pagina\'s</small><span class="wbd">Download</span></a>' for b in BLADEN)
    wld=[{"@context":"https://schema.org","@type":"CollectionPage","name":"Gratis werkbladen groep 7 en 8","url":"https://toetskikker.nl/werkbladen/"}]
    wout=f"""<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Gratis werkbladen groep 7 en 8 (pdf) | Toetskikker</title><meta name="description" content="Gratis werkbladen voor groep 7 en 8 als pdf: breuken, procenten, werkwoordspelling, meten en begrijpend lezen. Met antwoorden, om te printen.">
<link rel="canonical" href="https://toetskikker.nl/werkbladen/"><meta name="theme-color" content="#0B4A57"><link rel="icon" href="../icon.svg" type="image/svg+xml"><link rel="stylesheet" href="../kikker.css">{FONTS.replace('@@','../')}
<script type="application/ld+json">{json.dumps(wld,ensure_ascii=False)}</script><style>{css}
.ww{{max-width:900px;margin:0 auto;padding:36px max(5vw,18px) 60px}}.ww h1{{font-size:clamp(32px,5vw,48px);margin:0 0 8px}}.ww h2{{font-size:28px;margin:34px 0 8px}}
.wgrid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;margin-top:22px}}
.wb{{display:flex;flex-direction:column;gap:4px;background:var(--card);border:1px solid var(--line);border-radius:22px;padding:18px;text-decoration:none;color:var(--ink);box-shadow:0 5px 0 var(--line);transition:transform .12s}}.wb:hover{{transform:translateY(-3px)}}
.wbi{{align-self:flex-start;color:#fff;font:800 13px Nunito,sans-serif;border-radius:999px;padding:3px 10px;margin-bottom:4px}}.wb b{{font:800 24px/1.1 "Baloo 2",Nunito,system-ui,sans-serif}}.wb small{{color:var(--soft);font-weight:600;flex:1}}
.wbd{{margin-top:12px;align-self:flex-start;background:var(--sun,#FFC531);color:#3A2A00;font:800 16px "Baloo 2",Nunito,sans-serif;border-radius:999px;padding:7px 16px;box-shadow:0 3px 0 #C99300}}
.wtip{{background:var(--pond);color:#fff;border-radius:22px;padding:22px;margin-top:34px}}.wtip h2{{margin:0 0 6px;color:#fff}}.wtip p{{opacity:.92;margin:0 0 14px}}</style></head><body>{nav('../')}
<main class="ww"><h1>Gratis werkbladen voor groep 7 en 8</h1><p class="lead">Vijf werkbladen om te printen. Op de eerste pagina staan de opgaven, op de tweede de antwoorden. Je hoeft niets in te vullen en geen account te maken.</p>
<div class="wgrid">{wcards}</div>
<h2>Zo gebruik je een werkblad</h2><ol class="st" style="padding-left:22px"><li>Print alleen pagina 1 en leg de antwoorden nog even weg.</li><li>Laat je kind eerst het groene vak met uitleg lezen.</li><li>Kijk samen na. Bij een fout: zoek op waar het misging en maak de opgave opnieuw.</li></ol>
<div class="wtip"><h2>Liever elke dag nieuwe opgaven?</h2><p>In de app krijgt je kind elke dag andere vragen op zijn eigen niveau, met een hint bij elke fout. De eerste 7 dagen zijn gratis.</p><a class="cta" href="../app/">Start 7 dagen gratis</a></div>
<h2>Uitleg bij de werkbladen</h2><div class="more" style="display:flex;flex-wrap:wrap;gap:8px">{''.join(f'<a style="background:var(--card);border:1px solid var(--line);border-radius:999px;padding:8px 14px;font-weight:800;text-decoration:none" href="../oefenen/{UITLEG[k]["slug"]}/">{E(UITLEG[k]["titel"])}</a>' for k in ('breuken','procenten','werkwoorden','meten','hoofdgedachte'))}</div>
</main>{foot('../')}<script src="../vendor/gsap.min.js"></script><script src="../kikker.js"></script><script src="../nav.js"></script><script src="../tk-stat.js"></script></body></html>"""
    os.makedirs(f'{ROOT}/werkbladen',exist_ok=True);open(f'{ROOT}/werkbladen/index.html','w').write(wout)
    # ---------- herroepen ----------
    hout=f"""<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Aankoop herroepen | Toetskikker</title><meta name="description" content="Herroep je aankoop bij Toetskikker binnen 14 dagen. Zonder inloggen, met directe bevestiging.">
<link rel="canonical" href="https://toetskikker.nl/herroepen/"><meta name="theme-color" content="#0B4A57"><link rel="icon" href="../icon.svg" type="image/svg+xml"><link rel="stylesheet" href="../kikker.css">{FONTS.replace('@@','../')}
<style>{css}
.hw{{max-width:620px;margin:0 auto;padding:36px max(5vw,18px) 70px}}.hw h1{{font-size:clamp(32px,5vw,46px);margin:0 0 8px}}.hw .lead{{margin:0 0 22px}}
.hcard{{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:22px}}.hcard label{{display:block;font-weight:800;margin:14px 0 6px}}.hcard label:first-child{{margin-top:0}}.hcard small{{font-weight:600;color:var(--soft)}}
.hcard input,.hcard select,.hcard textarea{{width:100%;font:600 17px Nunito,system-ui,sans-serif;padding:12px 14px;border:2px solid var(--line);border-radius:14px;background:#fff;color:var(--ink)}}.hcard input:focus,.hcard select:focus,.hcard textarea:focus{{outline:3px solid #BFE9F2;border-color:var(--pond2)}}
.hcard .cta{{width:100%;margin-top:18px;text-align:center;border:0;cursor:pointer}}#hmsg{{color:#B3341A;font-weight:800;min-height:1.5em;margin-top:10px}}
#hdone[hidden],#hf[hidden]{{display:none}}#hdone{{border:3px solid var(--lily)}}#hdone h2{{margin:0 0 6px;font-size:28px}}.hrow{{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--line)}}.hrow b{{font-variant-numeric:tabular-nums;text-align:right}}
.hnote{{font-size:15px;color:var(--soft);margin-top:16px}}</style></head><body>{nav('../')}
<main class="hw"><h1>Aankoop herroepen</h1><p class="lead">Binnen 14 dagen na je aankoop krijg je je geld terug. Je hoeft niet in te loggen en geen reden te geven.</p>
<form class="hcard" id="hf" novalidate>
<label for="hname">Je naam</label><input id="hname" maxlength="80" autocomplete="name" required>
<label for="hmail">E-mailadres van je account of je bestelling</label><input id="hmail" type="email" maxlength="160" autocomplete="email" inputmode="email" required>
<label for="hprod">Wat heb je gekocht?</label><select id="hprod"><option value="maandpas">Maandpas</option><option value="jaarpas">Jaarpas</option><option value="toetspas">Toetspas</option><option value="uitbreiding">Uitbreiding</option><option value="cadeaubon">Cadeaubon</option></select>
<label for="hdate">Datum van de aankoop <small>(mag leeg)</small></label><input id="hdate" type="date">
<label for="hnote">Wil je nog iets kwijt? <small>(mag leeg)</small></label><textarea id="hnote" rows="3" maxlength="500"></textarea>
<button class="cta" id="hbtn" type="submit">Herroeping bevestigen</button><div id="hmsg" role="alert"></div></form>
<div class="hcard" id="hdone" hidden tabindex="-1" role="status"><h2>Je herroeping is ontvangen</h2><p>Je krijgt het bedrag binnen 14 dagen terug op de rekening waarmee je betaalde.</p>
<div class="hrow"><span>Nummer</span><b id="href"></b></div><div class="hrow"><span>Ontvangen op</span><b id="hwhen"></b></div><div class="hrow"><span>Aankoop</span><b id="hwhat"></b></div>
<a class="cta" id="hsave" href="#" style="display:block;text-align:center;margin-top:18px">Bewaar de bevestiging</a><p class="hnote">Bewaar dit nummer. Je kunt ernaar verwijzen als je contact opneemt.</p></div>
<p class="hnote">Lukt het formulier niet? Mail dan naar <a href="mailto:hallo@toetskikker.nl">hallo@toetskikker.nl</a> met je naam en wat je hebt gekocht. De volledige regels staan in de <a href="../voorwaarden/#herroepen">voorwaarden</a>.</p>
</main>{foot('../')}<script src="../vendor/gsap.min.js"></script><script src="../kikker.js"></script><script src="../nav.js"></script><script src="../tk-stat.js"></script><script src="../herroepen.js"></script></body></html>"""
    os.makedirs(f'{ROOT}/herroepen',exist_ok=True);open(f'{ROOT}/herroepen/index.html','w').write(hout)
    # ---------- cadeaubon ----------
    ccss=css+'''
.cgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;max-width:760px;margin:0 auto}.copt[hidden]{display:none}.cgrid:has(.copt[hidden]){grid-template-columns:minmax(0,420px);justify-content:center}.cgrid:has(.copt[hidden]) .tag{display:none}
.copt{position:relative;display:block;background:#fff;border:3px solid var(--line);border-radius:24px;padding:22px 22px 20px;cursor:pointer;transition:border-color .15s,transform .15s,box-shadow .15s}
.copt:hover{transform:translateY(-3px)}.copt input{position:absolute;opacity:0;pointer-events:none}
.copt:has(input:checked){border-color:var(--lily);box-shadow:0 0 0 5px #E3F4EA}
.copt:has(input:focus-visible){outline:3px solid #2B7DE9;outline-offset:3px}
.copt b{display:block;font:800 26px/1.1 "Baloo 2",Nunito,system-ui,sans-serif}.copt .pr{font:800 40px/1 "Baloo 2",Nunito,system-ui,sans-serif;color:var(--pond);margin:10px 0 6px;font-variant-numeric:tabular-nums}
.copt ul{margin:10px 0 0;padding-left:20px;color:var(--soft)}.copt li{margin:4px 0}.copt .tag{position:absolute;top:-14px;right:18px;background:var(--sun);color:#3A2A00;font:800 13px Nunito,sans-serif;padding:5px 12px;border-radius:999px}
.copt .chk{position:absolute;top:18px;right:18px;width:28px;height:28px;border-radius:50%;border:3px solid var(--line);display:grid;place-items:center;transition:all .15s}.copt:has(input:checked) .chk{background:var(--lily);border-color:var(--lily)}.copt .chk svg{opacity:0}.copt:has(input:checked) .chk svg{opacity:1}
.cform{max-width:760px;margin:22px auto 0;display:grid;grid-template-columns:1fr 1fr;gap:14px}.cform label{font-weight:800;display:block;margin-bottom:6px}.cform input{width:100%;font:17px Nunito,sans-serif;padding:13px 14px;border-radius:14px;border:2px solid var(--line);background:#fff}.cform input:focus{outline:none;border-color:var(--lily)}
.cbuy{grid-column:1/-1;text-align:center;margin-top:6px}.cbuy .cta{font-size:22px;padding:16px 30px;border:0;cursor:pointer}.cbuy p{color:var(--soft);font-size:15px;margin:10px 0 0}.cmsg{color:#C9401F;font-weight:800;margin-top:10px}
.bonwrap{max-width:560px;margin:0 auto;text-align:center}
.bon{position:relative;overflow:hidden;background:linear-gradient(150deg,#138A99,#0B4A57 70%);color:#fff;border-radius:28px;padding:30px 28px 26px;text-align:left;box-shadow:0 30px 60px -30px rgba(11,74,87,.7)}
.bon::before{content:"";position:absolute;right:-90px;bottom:-110px;width:330px;height:230px;border-radius:50%;background:#17964A;opacity:.4}
.bon .bfrog{position:absolute;right:16px;top:48px;width:130px}.bon .bfrog svg{width:100%;height:auto}
.bon .bw{display:inline-flex;align-items:center;font:800 28px/1 "Baloo 2",Nunito,sans-serif;letter-spacing:-.5px}.bon .bw span{color:#7EE2A3}.bon .bw svg{width:.92em;height:.92em;margin:0 .02em}
.bon h2{color:#FFE08A;font-size:34px;margin:18px 0 2px}.bon .bprod{font-weight:800;font-size:18px;position:relative}.bon .bnames{margin:14px 0 0;font-size:17px;position:relative;min-height:1em}
.bcode{position:relative;margin:20px 0 12px;background:#fff;color:var(--ink);border-radius:16px;padding:14px;text-align:center;font:800 30px/1 "Baloo 2",Nunito,monospace;letter-spacing:2px;font-variant-numeric:tabular-nums}
.bon .bhow{position:relative;font-size:14px;opacity:.9;margin:0}
.bact{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px}.bact button{font:800 17px "Baloo 2",Nunito,sans-serif;border-radius:999px;padding:11px 20px;border:2px solid var(--line);background:#fff;color:var(--ink);cursor:pointer}.bact .pri{background:var(--sun);border-color:var(--sun);color:#3A2A00;box-shadow:0 4px 0 #C99300}
.bwait{display:grid;place-items:center;gap:12px;padding:30px 0}.bwait i{width:44px;height:44px;border-radius:50%;border:5px solid #E3F4EA;border-top-color:var(--lily);animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
@media(max-width:680px){.cgrid,.cform{grid-template-columns:1fr}.bon .bfrog{width:92px;top:60px}.bcode{font-size:24px}}
@media print{body *{visibility:hidden}.bon,.bon *{visibility:visible}.bon{position:fixed;left:50%;top:40px;transform:translateX(-50%);width:520px;box-shadow:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
'''
    EYE='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11.5" fill="#2FC468"/><circle cx="12" cy="12.6" r="7.6" fill="#fff"/><circle cx="12.6" cy="13.2" r="3.7" fill="#0E2A33"/><circle cx="13.9" cy="11.7" r="1.25" fill="#fff"/></svg>'
    CHK='<span class="chk" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'
    cfaq=[('Hoe wissel je de cadeaubon in?','Open toetskikker.nl/app, ga naar Voor ouders en dan Account. Log in of maak een gratis ouderaccount en vul de code in bij Cadeaubon.'),
          ('Hoe lang is de bon geldig?','Twee jaar na aankoop. De Jaarpas loopt 365 dagen vanaf het moment van inwisselen.'),
          ('Wat als het kind al lid is?','Dan telt de Jaarpas op bij wat er al is. Een lopend maandabonnement kun je daarna zelf stopzetten.'),
          ('Kan ik mijn geld terugkrijgen?','Ja, binnen 14 dagen na aankoop, zolang de bon nog niet is ingewisseld. Dat regel je op de pagina Aankoop herroepen.')]
    ld=[{"@context":"https://schema.org","@type":"WebPage","name":"Cadeaubon Toetskikker","url":"https://toetskikker.nl/cadeau/"},{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in cfaq]}]
    cout=f"""<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Cadeaubon Toetskikker: een cadeau dat helpt bij de doorstroomtoets</title><meta name="description" content="Geef een Jaarpas van Toetskikker cadeau. Reclamevrij oefenen voor groep 7 en 8. Direct een bon om te printen of door te sturen.">
<link rel="canonical" href="https://toetskikker.nl/cadeau/"><meta name="theme-color" content="#0B4A57"><link rel="icon" href="../icon.svg" type="image/svg+xml"><link rel="stylesheet" href="../kikker.css">{FONTS.replace('@@','../')}
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script><style>{ccss}</style></head><body>{nav('../')}
<main><section class="phero"><div class="wrap"><div><h1>Geef een cadeau dat echt helpt</h1><p>Een Jaarpas van Toetskikker. Elke dag een korte sprong rekenen, taal en lezen, zonder reclame. Je krijgt de bon direct na betalen.</p><a class="cta" href="#kies">Kies een cadeaubon</a></div><div class="heroimg"><span data-kwaak="Fijne feestdagen!">{frog(sz=230,acc='muts')}</span></div></div></section>{wave}
<section class="band" id="bon" hidden><div class="wrap bonwrap"></div></section>
<section class="band" id="kies" style="padding-top:20px"><div class="wrap"><h2 class="center">Kies je cadeaubon</h2>
<form id="cf" novalidate><div class="cgrid">
<label class="copt"><span class="tag">Meeste waarde</span><input type="radio" name="p" value="jaar" checked>{CHK}<b>Jaarpas</b><div class="pr">€49</div><ul><li>Een jaar lang alles</li><li>Ook tafels, zomer en brugklas</li><li>Voor het hele gezin</li></ul></label>
<label class="copt" data-season="8-10" hidden><input type="radio" name="p" value="toetspas">{CHK}<b>Toetspas</b><div class="pr">€34,95</div><ul><li>Alles voor groep 7 en 8</li><li>Tot en met de doorstroomtoets</li><li>Uitleg en oefenbladen</li></ul></label>
</div>
<div class="cform"><div><label for="cto">Voor wie? <small style="font-weight:600;color:var(--soft)">(mag leeg)</small></label><input id="cto" maxlength="40" autocomplete="off" placeholder="Bijvoorbeeld: Mila"></div>
<div><label for="cfrom">Van wie? <small style="font-weight:600;color:var(--soft)">(mag leeg)</small></label><input id="cfrom" maxlength="40" autocomplete="off" placeholder="Bijvoorbeeld: opa en oma"></div>
<div class="cbuy"><button class="cta" id="cbtn" type="submit">Betaal en ontvang de bon</button><p>Veilig betalen met iDEAL via Mollie. Je hebt geen account nodig.</p><div class="cmsg" id="cmsg" role="alert"></div></div></div></form></div></section>
<section class="band" style="padding-top:0"><div class="wrap"><div class="steps3"><div><b>1. Kies</b>De Jaarpas, met de naam van het kind erop.</div><div><b>2. Betaal</b>Met iDEAL. Daarna zie je meteen de bon met code.</div><div><b>3. Geef</b>Print de bon of stuur hem via WhatsApp.</div></div></div></section>
<section class="band" style="padding-top:0"><div class="wrap prose acc"><h2>Vragen over de cadeaubon</h2>{''.join(f'<details><summary>{E(q)}</summary><p>{E(a)}</p></details>' for q,a in cfaq)}</div></section>
</main><template id="bonTpl"><div class="bon"><span class="bw" aria-label="toetskikker">t{EYE}ets<span>kikker</span></span><span class="bfrog">{frog(sz=130,acc='muts')}</span><h2>Cadeaubon</h2><div class="bprod"></div><p class="bnames"></p><div class="bcode"></div><p class="bhow">Wissel in op toetskikker.nl/app onder Voor ouders, Account. Een jaar geldig.</p></div></template>
{foot('../')}<script src="../vendor/gsap.min.js"></script><script src="../kikker.js"></script><script src="../nav.js"></script><script src="../cadeau.js"></script></body></html>"""
    os.makedirs(f'{ROOT}/cadeau',exist_ok=True);open(f'{ROOT}/cadeau/index.html','w').write(cout)
    return ['cadeau','werkbladen','groep-7','groep-8','leraren','doorstroomtoets','verkeersexamen-groep-7-oefenen','rekenen-oefenen','taal-oefenen','begrijpend-lezen-oefenen','woordenschat-oefenen']+[t[0] for t in TOETSLIJST]
