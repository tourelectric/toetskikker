"""Maakt de gratis werkbladen (pdf) voor de site. Elke pdf: pagina 1 opgaven, pagina 2 antwoorden."""
import os, html, asyncio
from playwright.async_api import async_playwright
E = html.escape
ROOT = '/home/claude/sprong-web'
OUT = f'{ROOT}/werkbladen'

# (slug, titel, vak, groep, uitleg, [(vraag, antwoord)], tekst of None)
BLADEN = [
 ('breuken-werkblad-groep-7-8', 'Breuken', 'Rekenen', 'Groep 7 en 8',
  'Een deel van een getal reken je zo uit: eerst delen door het getal onder de streep, dan keer het getal erboven. Voorbeeld: 3/4 van 20. Eerst 20 : 4 = 5. Dan 5 × 3 = 15.',
  [('Hoeveel is 1/2 van 18?', '9'), ('Hoeveel is 1/4 van 36?', '9'), ('Hoeveel is 3/4 van 24?', '18'), ('Hoeveel is 2/3 van 27?', '18'),
   ('Hoeveel is 3/5 van 40?', '24'), ('Hoeveel is 5/8 van 64?', '40'), ('Welke breuk is even groot als 1/2: 2/6, 3/6 of 4/6?', '3/6'),
   ('Welke is groter: 2/3 of 3/4?', '3/4 (2/3 = 8/12 en 3/4 = 9/12)'), ('1/2 + 1/4 = ?', '3/4'), ('1/3 + 1/6 = ?', '3/6 = 1/2'),
   ('Van een taart is 3/8 op. Welk deel is er nog?', '5/8'), ('In een klas van 30 kinderen heeft 2/5 een huisdier. Hoeveel kinderen zijn dat?', '12')], None),
 ('procenten-werkblad-groep-7-8', 'Procenten', 'Rekenen', 'Groep 7 en 8',
  'Procent betekent: van de honderd. Handig om te weten: 50% is de helft, 25% is een kwart en 10% is delen door 10. Voorbeeld: 20% van 60. Eerst 10% = 6. Dan twee keer zoveel: 12.',
  [('Hoeveel is 50% van 80?', '40'), ('Hoeveel is 10% van 250?', '25'), ('Hoeveel is 25% van 60?', '15'), ('Hoeveel is 20% van 45?', '9'),
   ('Hoeveel is 75% van 40?', '30'), ('Hoeveel is 5% van 300?', '15'), ('Een boek kost €20. Je krijgt 10% korting. Hoeveel korting is dat?', '€2'),
   ('Een jas kost €80. Hij is 25% afgeprijsd. Wat betaal je?', '€60'), ('Een fiets van €300 wordt 10% duurder. Wat is de nieuwe prijs?', '€330'),
   ('Van de 40 kinderen komen er 10 met de fiets. Hoeveel procent is dat?', '25%'), ('Hoeveel procent is 3/4?', '75%'), ('Hoeveel procent is 1/5?', '20%')], None),
 ('werkwoordspelling-werkblad-groep-7-8', 'Werkwoordspelling', 'Taal', 'Groep 7 en 8',
  'Tegenwoordige tijd: ik = stam, hij of zij = stam + t. Staat jij achter het werkwoord, dan valt de t weg. Verleden tijd: zit de laatste letter van de stam in \'t kofschip? Dan -te of -ten. Anders -de of -den.',
  [('Hij (worden) morgen twaalf jaar.', 'wordt'), ('(Vinden) jij dat een goed idee?', 'Vind'), ('Mijn zus (antwoorden) altijd snel.', 'antwoordt'), ('Ik (rijden) elke dag naar school.', 'rijd'),
   ('Gisteren (fietsen) wij naar het zwembad.', 'fietsten'), ('Vorige week (verhuizen) onze buren.', 'verhuisden'), ('De juf (lachen) hard om de grap. (verleden tijd)', 'lachte'),
   ('Hij (beloven) gisteren dat hij zou komen.', 'beloofde'), ('De deur is (verven).', 'geverfd'), ('Ik heb mijn kamer (opruimen).', 'opgeruimd'),
   ('Het pakje wordt morgen (bezorgen).', 'bezorgd'), ('Jij (houden) van voetbal.', 'houdt')], None),
 ('meten-omrekenen-werkblad-groep-7-8', 'Meten en omrekenen', 'Rekenen', 'Groep 7 en 8',
  '1 km = 1000 m. 1 m = 100 cm. 1 cm = 10 mm. 1 kg = 1000 gram. 1 liter = 1000 ml. Van groot naar klein doe je keer. Van klein naar groot deel je.',
  [('3 km = ... m', '3000 m'), ('2,5 m = ... cm', '250 cm'), ('450 cm = ... m', '4,5 m'), ('7 cm = ... mm', '70 mm'),
   ('1,2 kg = ... gram', '1200 gram'), ('750 gram = ... kg', '0,75 kg'), ('2 liter = ... ml', '2000 ml'), ('500 ml = ... liter', '0,5 liter'),
   ('Een fles bevat 1,5 liter. Hoeveel glazen van 250 ml schenk je daaruit?', '6 glazen'), ('Een plank van 2 m wordt in stukken van 40 cm gezaagd. Hoeveel stukken zijn dat?', '5 stukken'),
   ('Een kamer is 5 m lang en 4 m breed. Wat is de oppervlakte?', '20 m²'), ('Een tuin is 8 m bij 6 m. Hoeveel meter hek heb je nodig voor de hele rand?', '28 m')], None),
 ('begrijpend-lezen-werkblad-groep-7-8', 'Begrijpend lezen', 'Lezen', 'Groep 7 en 8',
  'Lees eerst de titel en de vragen. Lees daarna de tekst rustig. Zoek bij elke vraag de zin op waar het antwoord staat.',
  [('Wat is de hoofdgedachte van de tekst?', 'Fietsen is in Nederland zo gewoon geworden doordat het veilig is gemaakt.'),
   ('Waarom gingen bewoners in de jaren zeventig de straat op?', 'Er vielen veel verkeersdoden, ook onder kinderen. Ze eisten veiliger wegen.'),
   ('"Daarna legden gemeenten aparte fietspaden aan." Waarna?', 'Na de protesten van de bewoners.'),
   ('Wat betekent "autoluw"?', 'Met weinig auto\'s.'),
   ('Is de zin "Fietsen is de fijnste manier om naar school te gaan" een feit of een mening?', 'Een mening. Je kunt het niet controleren.'),
   ('Waarom komen andere landen in Nederland kijken?', 'Ze willen leren hoe Nederland fietsen veilig heeft gemaakt.'),
   ('Welk doel heeft deze tekst: informeren, overhalen of vermaken?', 'Informeren.'),
   ('Noem twee dingen die gemeenten hebben gedaan.', 'Aparte fietspaden aangelegd en binnensteden autoluw gemaakt.')],
  ('Waarom Nederland zoveel fietsen heeft', 'In Nederland zijn meer fietsen dan mensen. Dat komt niet alleen doordat het land vlak is. In de jaren zeventig kwamen er steeds meer auto\'s en vielen er veel verkeersdoden, ook onder kinderen. Bewoners gingen de straat op en eisten veiliger wegen. Daarna legden gemeenten aparte fietspaden aan en maakten ze binnensteden autoluw. Omdat fietsen daardoor veilig en snel werd, bleven mensen het doen. Andere landen komen nu kijken hoe dat is aangepakt.')),
]

CSS = '''
@font-face{font-family:"Baloo 2";font-weight:800;src:url("file://%s/fonts/baloo-2-latin-800-normal.woff2")}
@font-face{font-family:Nunito;font-weight:500;src:url("file://%s/fonts/nunito-latin-500-normal.woff2")}
@font-face{font-family:Nunito;font-weight:800;src:url("file://%s/fonts/nunito-latin-800-normal.woff2")}
@page{size:A4;margin:14mm 15mm 16mm}
*{box-sizing:border-box}body{margin:0;font:500 12.5pt/1.45 Nunito,sans-serif;color:#0E2A33}
.pg{page-break-after:always;position:relative;min-height:262mm}.pg:last-child{page-break-after:auto}
.top{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2.5pt solid #0B4A57;padding-bottom:6pt;margin-bottom:10pt}
.logo{font:800 17pt "Baloo 2",sans-serif;color:#0B4A57}.logo b{color:#17964A}.meta{font-weight:800;font-size:10pt;color:#5A6B70;text-align:right}
h1{font:800 27pt/1.05 "Baloo 2",sans-serif;margin:0 0 2pt}.naam{display:flex;gap:18pt;font-weight:800;font-size:11pt;margin:8pt 0 10pt}.naam span{flex:1;border-bottom:1pt solid #9AA8AE;padding-bottom:2pt}
.uit{background:#EAF6EF;border-left:5pt solid #17964A;border-radius:6pt;padding:8pt 11pt;margin-bottom:11pt;font-size:11.5pt}.uit b{font-weight:800}
.txt{border:1.2pt solid #C9D3D6;border-radius:8pt;padding:9pt 12pt;margin-bottom:11pt}.txt h2{font:800 14pt "Baloo 2",sans-serif;margin:0 0 3pt}.txt p{margin:0}
ol{list-style:none;margin:0;padding:0;counter-reset:q}li{counter-increment:q;display:grid;grid-template-columns:22pt 1fr;gap:4pt;margin:0 0 9.5pt;break-inside:avoid}
li::before{content:counter(q);font:800 11pt "Baloo 2",sans-serif;background:#0B4A57;color:#fff;border-radius:50%%;width:17pt;height:17pt;display:grid;place-items:center;margin-top:1pt}
.q{font-weight:800}.lijn{border-bottom:1pt solid #9AA8AE;height:15pt;margin-top:1pt}.kort li{grid-template-columns:22pt 1fr 120pt;align-items:end}.kort .lijn{margin:0}
.lees li{margin-bottom:7pt}.lees .lijn{height:19pt}.ant li{margin-bottom:6pt}.ant .a{color:#0F7438;font-weight:800}
.foot{position:absolute;left:0;right:0;bottom:0;border-top:1pt solid #C9D3D6;padding-top:5pt;font-size:9.5pt;color:#5A6B70;display:flex;justify-content:space-between}
''' % (ROOT, ROOT, ROOT)

def page_html(slug, titel, vak, groep, uitleg, vragen, tekst):
    kort = tekst is None and all(len(q) < 62 for q, _ in vragen)
    top = lambda extra: f'<div class="top"><div class="logo">toets<b>kikker</b></div><div class="meta">{E(vak)} · {E(groep)}{extra}</div></div>'
    foot = '<div class="foot"><span>Gratis werkblad van toetskikker.nl. Kopiëren voor thuis en in de klas mag.</span><span>Elke dag 10 minuten oefenen: toetskikker.nl</span></div>'
    if kort:
        opg = ''.join(f'<li><span class="q">{E(q)}</span><span class="lijn"></span></li>' for q, _ in vragen)
    else:
        opg = ''.join(f'<li><div><div class="q">{E(q)}</div><div class="lijn"></div></div></li>' for q, _ in vragen)
    tx = f'<div class="txt"><h2>{E(tekst[0])}</h2><p>{E(tekst[1])}</p></div>' if tekst else ''
    ant = ''.join(f'<li><div><span class="q">{E(q)}</span><br><span class="a">{E(a)}</span></div></li>' for q, a in vragen)
    return f'''<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><title>Werkblad {E(titel)} groep 7 en 8 | Toetskikker</title><style>{CSS}</style></head><body>
<div class="pg">{top('')}<h1>{E(titel)}</h1><div class="naam">Naam: <span></span> Datum: <span style="flex:.5"></span></div>
<div class="uit"><b>Zo doe je het.</b> {E(uitleg)}</div>{tx}<ol class="{'kort' if kort else 'lees' if tekst else ''}">{opg}</ol>{foot}</div>
<div class="pg">{top(' · antwoorden')}<h1>{E(titel)}: antwoorden</h1><p style="margin:6pt 0 12pt">Kijk samen na. Fout? Zoek op waar het misging en probeer de som nog een keer.</p><ol class="ant">{ant}</ol>{foot}</div></body></html>'''

async def main():
    os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        for bl in BLADEN:
            tmp = f'/tmp/wb_{bl[0]}.html'; open(tmp, 'w', encoding='utf8').write(page_html(*bl))
            await pg.goto('file://' + tmp); await pg.wait_for_timeout(400)
            await pg.pdf(path=f'{OUT}/{bl[0]}.pdf', format='A4', print_background=True, prefer_css_page_size=True)
            print(bl[0])
        await b.close()

if __name__ == '__main__':
    asyncio.run(main())
