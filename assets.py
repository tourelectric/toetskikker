"""Maakt favicon, app-iconen, deelafbeelding en iOS-opstartschermen voor Toetskikker."""
import os, io
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = '/home/claude/sprong-web'
os.makedirs(f'{ROOT}/splash', exist_ok=True)
FONT = f'file://{ROOT}/fonts/fonts.css'
ICON = open(f'{ROOT}/icon.svg').read()
CREAM, POND, INK = '#F8F6F0', '#0B4A57', '#0E2A33'

# iPhone/iPad opstartschermen: (breedte css, hoogte css, pixelratio)
SPLASH = [(430, 932, 3), (393, 852, 3), (428, 926, 3), (390, 844, 3), (375, 812, 3),
          (414, 896, 3), (414, 896, 2), (375, 667, 2), (440, 956, 3), (402, 874, 3),
          (820, 1180, 2), (768, 1024, 2), (834, 1194, 2), (1024, 1366, 2)]


def page_html(body, w, h, bg):
    return f'''<!doctype html><html><head><link rel="stylesheet" href="{FONT}"><script src="file://{ROOT}/kikker.js"></script>
<style>html,body{{margin:0;width:{w}px;height:{h}px;background:{bg};overflow:hidden;font-family:Nunito}}</style></head><body>{body}</body></html>'''


def load(pg, html):
    open('/tmp/tk_asset.html','w').write(html); pg.goto('file:///tmp/tk_asset.html', wait_until='networkidle')


with sync_playwright() as p:
    b = p.chromium.launch()

    def shot(html, w, h, dpr=1, path=None, fmt='png'):
        pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=dpr)
        load(pg, html)
        pg.evaluate('document.fonts.ready')
        pg.evaluate("document.querySelectorAll('[data-frog]').forEach(e=>e.innerHTML=Kikker.svg(e.dataset.c||'#17964A',+e.dataset.s,e.dataset.m||'blij',e.dataset.a||''))")
        pg.wait_for_timeout(150)
        data = pg.screenshot(type=fmt, **({'quality': 88} if fmt == 'jpeg' else {}))
        pg.close()
        if path:
            open(path, 'wb').write(data)
        return data

    # nieuw app-icoon: kikker die boven het water uitkijkt
    pg = b.new_page(); load(pg, page_html('', 10, 10, CREAM))
    fr = pg.evaluate("Kikker.svg('#2FC468',100,'blij','')"); pg.close()
    inner = fr[fr.index('>')+1:fr.rindex('</svg>')]
    ic = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><clipPath id="r"><rect width="512" height="512" rx="112"/></clipPath></defs><g clip-path="url(#r)">'
          '<rect width="512" height="512" fill="#0B4A57"/><circle cx="420" cy="92" r="150" fill="#0E5866"/>'
          '<g transform="translate(46 70) scale(4.2)">' + inner + '</g>'
          '<path d="M0 418c60-26 110-26 170 0s110 26 172 0 110-26 170 0V512H0z" fill="#08343E"/>'
          '<path d="M0 418c60-26 110-26 170 0s110 26 172 0 110-26 170 0" stroke="#FFC531" stroke-width="14" fill="none" stroke-linecap="round"/></g></svg>')
    open(f'{ROOT}/icon.svg', 'w').write(ic); globals()['ICON'] = ic

    # statische kikker voor het laadscherm in de app
    pg = b.new_page(); load(pg, page_html('', 10, 10, CREAM))
    open('/home/claude/build/frog_boot.svg', 'w').write(pg.evaluate("Kikker.svg('#17964A',132,'blij','')"))
    pg.close()

    # vierkante iconen uit icon.svg
    def icon_png(size, pad=0, bg=None):
        inner = size - 2 * pad
        html = page_html(f'<div style="width:{size}px;height:{size}px;display:grid;place-items:center;background:{bg or "transparent"}">'
                         f'<div style="width:{inner}px;height:{inner}px">{ICON.replace("<svg ", f"<svg width={inner} height={inner} ")}</div></div>', size, size, bg or 'transparent')
        pg = b.new_page(viewport={'width': size, 'height': size})
        load(pg, html); data = pg.screenshot(omit_background=bg is None); pg.close()
        return Image.open(io.BytesIO(data)).convert('RGBA')

    # favicon.ico met 16, 32 en 48 px (Google wil een veelvoud van 48)
    big = icon_png(256)
    big.save(f'{ROOT}/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
    big.resize((96, 96), Image.LANCZOS).save(f'{ROOT}/icon-96.png')
    icon_png(192).save(f'{ROOT}/icon-192.png'); icon_png(512).save(f'{ROOT}/icon-512.png')
    # apple touch icon: vol vlak, iOS maakt zelf de ronde hoeken
    def full_square(size):
        svg = ICON.replace('rx="112"', 'rx="0"').replace('<svg ', f'<svg width={size} height={size} ')
        pg = b.new_page(viewport={'width': size, 'height': size}); load(pg, page_html(svg, size, size, POND))
        data = pg.screenshot(); pg.close(); return Image.open(io.BytesIO(data)).convert('RGB')
    full_square(180).save(f'{ROOT}/apple-touch-icon.png', optimize=True)
    # maskable: kikker binnen de veilige zone (80%) op een vol vlak
    for s in (192, 512):
        full_square(s).save(f'{ROOT}/icon-maskable-{s}.png', optimize=True)

    # deelafbeelding voor WhatsApp, Facebook en Google (1200x630)
    og = f'''<div style="width:1200px;height:630px;background:{POND};display:flex;align-items:center;gap:56px;padding:0 90px;box-sizing:border-box;position:relative;overflow:hidden">
<div style="position:absolute;right:-120px;bottom:-160px;width:620px;height:420px;border-radius:50%;background:#17964A;opacity:.35"></div>
<div style="position:absolute;left:-80px;top:-120px;width:340px;height:260px;border-radius:50%;background:#fff;opacity:.06"></div>
<div data-frog data-s="330" data-a="pet" style="flex:none;position:relative"></div>
<div style="color:#fff;position:relative">
<div style="font:800 96px/1 'Baloo 2';letter-spacing:-.02em;display:flex;align-items:center;color:#fff">t<svg viewBox="0 0 24 24" style="width:.92em;height:.92em;margin:0 .02em;display:block"><circle cx="12" cy="12" r="11.5" fill="#2FC468"/><circle cx="12" cy="12.6" r="7.6" fill="#fff"/><circle cx="12.6" cy="13.2" r="3.7" fill="#0E2A33"/><circle cx="13.9" cy="11.7" r="1.25" fill="#fff"/></svg>ets<span style="color:#7EE2A3">kikker</span></div>
<div style="font:800 44px/1.15 'Baloo 2';margin-top:18px;color:#FFE08A">Oefenen voor de doorstroomtoets</div>
<div style="font:700 30px/1.35 Nunito;margin-top:22px;opacity:.95">Groep 7 en 8. Rekenen, taal en lezen.<br>Reclamevrij. 7 dagen gratis.</div>
</div></div>'''
    shot(page_html(og, 1200, 630, POND), 1200, 630, path=f'{ROOT}/og.png')

    # iOS opstartschermen, zelfde beeld als het laadscherm in de app
    for w, h, d in SPLASH:
        body = f'''<div style="width:{w}px;height:{h}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px">
<div data-frog data-s="{min(150, w * .36):.0f}"></div>
<div style="font:800 40px/1 'Baloo 2';letter-spacing:-.02em;display:flex;margin-top:8px;align-items:center;color:{INK}">t<svg viewBox="0 0 24 24" style="width:.92em;height:.92em;margin:0 .02em;display:block"><circle cx="12" cy="12" r="11.5" fill="#2FC468"/><circle cx="12" cy="12.6" r="7.6" fill="#fff"/><circle cx="12.6" cy="13.2" r="3.7" fill="#0E2A33"/><circle cx="13.9" cy="11.7" r="1.25" fill="#fff"/></svg>ets<span style="color:#17964A">kikker</span></div></div>'''
        shot(page_html(body, w, h, CREAM), w, h, d, path=f'{ROOT}/splash/{w*d}x{h*d}.png')
    b.close()

# kleiner maken
for f in os.listdir(f'{ROOT}/splash'):
    im = Image.open(f'{ROOT}/splash/{f}').convert('P', palette=Image.ADAPTIVE, colors=128)
    im.save(f'{ROOT}/splash/{f}', optimize=True)
og = Image.open(f'{ROOT}/og.png').convert('RGB'); og.save(f'{ROOT}/og.jpg', quality=86, optimize=True); os.remove(f'{ROOT}/og.png')

links = ''.join(
    f'<link rel="apple-touch-startup-image" media="(device-width:{w}px) and (device-height:{h}px) and (-webkit-device-pixel-ratio:{d}) and (orientation:portrait)" href="@@splash/{w*d}x{h*d}.png">'
    for w, h, d in SPLASH)
open('/home/claude/build/splash_links.txt', 'w').write(links)
print('ok', len(SPLASH))
