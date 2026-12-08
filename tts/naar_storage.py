"""Zet de standaard voorleesstem (map audio/) in Supabase Storage: bucket 'stemmen/standaard/<hash>.mp3'.
Hervat waar het gebleven was en controleert aan het eind of alles er echt staat.
Draait in GitHub Actions met SUPABASE_URL en SUPABASE_SERVICE_KEY."""
import json, os, sys, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor

URL = os.environ['SUPABASE_URL'].rstrip('/'); KEY = os.environ.get('SUPABASE_SERVICE_KEY', '')
if not KEY:
    print('FOUT: geen SUPABASE_SERVICE_KEY in de GitHub secrets.'); sys.exit(1)
print('soort sleutel:', KEY[:10].replace('_', ' '), 'lengte', len(KEY))
MAP = sys.argv[1] if len(sys.argv) > 1 else 'audio'
STEM = 'standaard'
PUB = f'{URL}/storage/v1/object/public/stemmen/{STEM}/'
# nieuwe sleutels (sb_secret_...) alleen in de apikey-header; oude JWT-sleutels ook als Bearer
H = {'apikey': KEY} if KEY.startswith('sb_') else {'Authorization': 'Bearer ' + KEY, 'apikey': KEY}

def up(naam, data, ctype):
    r = urllib.request.Request(f'{URL}/storage/v1/object/stemmen/{STEM}/{naam}', data=data, method='POST',
        headers={**H, 'Content-Type': ctype, 'x-upsert': 'true', 'Cache-Control': 'max-age=31536000'})
    err = None
    for i in range(5):
        try:
            urllib.request.urlopen(r, timeout=60).read(); return True
        except Exception as e:
            err = e; time.sleep(2 + i * 3)
    print('upload mislukt', naam, err); return False

def bestaande():
    """Alle namen die al in de bucket staan (via de list-API, per 1000)."""
    have, off = set(), 0
    while True:
        body = json.dumps({'prefix': STEM, 'limit': 1000, 'offset': off}).encode()
        r = urllib.request.Request(f'{URL}/storage/v1/object/list/stemmen', data=body, method='POST',
            headers={**H, 'Content-Type': 'application/json'})
        rows = json.load(urllib.request.urlopen(r, timeout=60))
        have |= {x['name'][:-4] for x in rows if x['name'].endswith('.mp3')}
        if len(rows) < 1000: return have
        off += 1000

# eerst één proefupload, zodat een fout meteen zichtbaar is in plaats van duizend keer opnieuw proberen
try:
    urllib.request.urlopen(urllib.request.Request(f'{URL}/storage/v1/object/stemmen/{STEM}/proef.json', data=b'{}', method='POST',
        headers={**H, 'Content-Type': 'application/json', 'x-upsert': 'true'}), timeout=30).read()
    print('proefupload gelukt')
except urllib.error.HTTPError as e:
    print('FOUT bij proefupload:', e.code, e.read()[:300]); sys.exit(1)

lokaal = sorted(f[:-4] for f in os.listdir(MAP) if f.endswith('.mp3'))
have = bestaande()
todo = [h for h in lokaal if h not in have]
print('lokaal:', len(lokaal), 'al in Storage:', len(have), 'nog te doen:', len(todo))

with ThreadPoolExecutor(16) as pool:
    for i, ok in enumerate(pool.map(lambda h: up(h + '.mp3', open(f'{MAP}/{h}.mp3', 'rb').read(), 'audio/mpeg'), todo)):
        if (i + 1) % 1000 == 0: print(i + 1, '/', len(todo))

have = bestaande()
mist = [h for h in lokaal if h not in have]
# index.json alleen met wat echt online staat, zodat de app nooit een ontbrekend bestand probeert
idx = sorted(set(json.load(open(f'{MAP}/index.json'))) & have) if os.path.exists(f'{MAP}/index.json') else sorted(have)
up('index.json', json.dumps(idx).encode(), 'application/json')
# steekproef: haal 20 bestanden publiek op
fout = 0
for h in idx[::max(1, len(idx) // 20)][:20]:
    try:
        n = len(urllib.request.urlopen(PUB + h + '.mp3', timeout=30).read())
        if n < 500: fout += 1
    except Exception:
        fout += 1
print('in Storage:', len(have), 'ontbreekt nog:', len(mist), 'index:', len(idx), 'steekproef fout:', fout)
if mist or fout: sys.exit(1)
print('KLAAR: alles staat in Storage')
