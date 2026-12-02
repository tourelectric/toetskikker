"""Na de build: gelijke kop (iconen, deelkaart, app-tags) op elke sitepagina, sitemap met datum en een 404-pagina."""
import os, re, json, html, datetime

SKIP = ('app', 'beheer', 'vendor', 'audio', 'tts', 'fonts', 'splash', 'img', '.git', '.github')
DROP = [r'<link rel="icon"[^>]*>', r'<link rel="apple-touch-icon"[^>]*>', r'<link rel="manifest"[^>]*>',
        r'<meta property="og:[^>]*>', r'<meta name="twitter:[^>]*>', r'<meta name="theme-color"[^>]*>',
        r'<meta name="robots"[^>]*>', r'<!--tk-head-->.*?<!--/tk-head-->', r'<script src="[./]*install\.js"[^>]*></script>', r'<script src="/tk-stat\.js"[^>]*></script>']


CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self' https://kkigybjlqkebbcwziqae.supabase.co; base-uri 'self'; form-action 'self'; object-src 'none'"

def head_block(title, desc, url, noindex=False):
    t = html.escape(re.sub(r'\s*\|\s*Toetskikker$', '', title).replace('Toetskikker | ', ''), quote=True)
    d = html.escape(desc, quote=True)
    return ('<!--tk-head--><meta name="tdm-reservation" content="1">'
            '<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/icon.svg" type="image/svg+xml">'
            '<link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/manifest.json">'
            '<meta name="theme-color" content="#0B4A57"><meta name="apple-mobile-web-app-title" content="Toetskikker">'
            f'<meta name="robots" content="{"noindex" if noindex else "index,follow,max-image-preview:large"}">'
            '<meta property="og:type" content="website"><meta property="og:site_name" content="Toetskikker"><meta property="og:locale" content="nl_NL">'
            f'<meta property="og:title" content="{t}"><meta property="og:description" content="{d}"><meta property="og:url" content="{url}">'
            '<meta property="og:image" content="https://toetskikker.nl/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
            '<meta property="og:image:alt" content="Toetskikker: oefenen voor de doorstroomtoets in groep 7 en 8">'
            '<meta name="twitter:card" content="summary_large_image">'
            '<!--/tk-head-->')


def fix(path, root):
    s = open(path).read()
    rel = os.path.relpath(path, root).replace(os.sep, '/')
    for pat in DROP:
        s = re.sub(pat, '', s, flags=re.S)
    title = (re.search(r'<title>(.*?)</title>', s, re.S) or [None, 'Toetskikker'])[1]
    title = html.unescape(title)
    m = re.search(r'<meta name="description" content="([^"]*)"', s)
    if rel == 'privacy.html':
        if not m:
            s = s.replace('</title>', '</title><meta name="description" content="Hoe Toetskikker omgaat met gegevens van kinderen en ouders, de voorwaarden van de maandpas en toetspas, en hoe je contact opneemt.">', 1)
        if 'rel="canonical"' not in s:
            s = s.replace('</title>', '</title><link rel="canonical" href="https://toetskikker.nl/privacy.html">', 1)
        m = re.search(r'<meta name="description" content="([^"]*)"', s)
    desc = html.unescape(m[1]) if m else ''
    c = re.search(r'<link rel="canonical" href="([^"]*)"', s)
    url = c[1] if c else 'https://toetskikker.nl/' + rel.replace('index.html', '')
    if 'Content-Security-Policy' not in s and not re.search(r'<script(?![^>]*(src=|type="application/))', s):
        s = s.replace('<meta name="viewport"', '<meta http-equiv="Content-Security-Policy" content="' + CSP + '"><meta name="viewport"', 1)
    s = s.replace('</head>', head_block(title, desc, url, noindex=rel == '404.html') + '</head>', 1)
    if 'install.js' not in s:
        s = s.replace('</body>', '<script src="/install.js" defer></script></body>', 1)
    if 'tk-stat.js' not in s:
        s = s.replace('</body>', '<script src="/tk-stat.js" defer></script></body>', 1)
    if rel == 'index.html' and '"@type": "WebSite"' not in s:
        ws = {"@context": "https://schema.org", "@type": "WebSite", "name": "Toetskikker", "alternateName": "toetskikker.nl", "url": "https://toetskikker.nl/", "inLanguage": "nl"}
        s = s.replace('</head>', f'<script type="application/ld+json">{json.dumps(ws, ensure_ascii=False, indent=None)}</script></head>', 1)
    open(path, 'w').write(s)


def page_404(root):
    home = open(f'{root}/index.html').read()
    css = re.search(r'<link rel="stylesheet" href="\./fonts/fonts\.css">', home)
    body = '''<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Deze pagina bestaat niet | Toetskikker</title><meta name="description" content="Deze pagina bestaat niet (meer).">
<link rel="stylesheet" href="/fonts/fonts.css"><link rel="stylesheet" href="/kikker.css">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F8F6F0;color:#0E2A33;font-family:Nunito,system-ui;text-align:center;padding:24px}
h1{font:800 clamp(34px,6vw,52px)/1 "Baloo 2";margin:14px 0 8px}p{font-size:18px;color:#4A6670;margin:0 0 22px}
.k{display:inline-block}.r{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
a.b{font:800 18px "Baloo 2";text-decoration:none;border-radius:999px;padding:12px 22px;background:#17964A;color:#fff;box-shadow:0 4px 0 #0F7438}
a.l{font:800 18px "Baloo 2";color:#0B4A57;padding:12px 10px}</style></head><body><main>
<span class="k" id="k" data-kwaak="Kwaak?"></span><h1>Hier is de kikker weggesprongen</h1><p>Deze pagina bestaat niet (meer). Probeer het via de start.</p>
<div class="r"><a class="b" href="/app/">Naar de app</a><a class="l" href="/">Naar de website</a></div></main>
<script src="/vendor/gsap.min.js"></script><script src="/kikker.js"></script><script src="/404.js"></script></body></html>'''
    open(f'{root}/404.html', 'w').write(body)
    open(f'{root}/404.js', 'w').write("document.getElementById('k').innerHTML=Kikker.svg('#17964A',150,'oei','');\n")


def sitemap(root):
    today = datetime.date.today().isoformat()
    s = open(f'{root}/sitemap.xml').read()
    locs = list(dict.fromkeys(re.findall(r'<loc>([^<]+)</loc>', s)))
    out = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    out += ''.join(f'<url><loc>{u}</loc><lastmod>{today}</lastmod></url>\n' for u in locs) + '</urlset>\n'
    open(f'{root}/sitemap.xml', 'w').write(out)
    return len(locs)


def run(root):
    page_404(root)
    n = 0
    for d, dirs, files in os.walk(root):
        dirs[:] = [x for x in dirs if not (d == root and x in SKIP)]
        for f in files:
            if f.endswith('.html'):
                fix(os.path.join(d, f), root); n += 1
    open(f'{root}/robots.txt', 'w').write(''.join('User-agent: %s\nDisallow: /\n\n'%b for b in ['GPTBot','Google-Extended','CCBot','ClaudeBot','anthropic-ai','Applebot-Extended','Bytespider','meta-externalagent','Amazonbot','cohere-ai'])+'User-agent: *\nAllow: /\nDisallow: /beheer/\nSitemap: https://toetskikker.nl/sitemap.xml\n')
    print('seo_post', n, 'paginas, sitemap', sitemap(root))
