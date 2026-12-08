"""Zet de gratis pakketten (pdf) in de afgeschermde Supabase-bucket 'pakketten'.
Gebruik: python tts/pakketten_upload.py <map met pdf's>   (draait in GitHub Actions)."""
import os, sys, urllib.request, urllib.error

URL = os.environ['SUPABASE_URL'].rstrip('/'); KEY = os.environ.get('SUPABASE_SERVICE_KEY', '')
if not KEY:
    print('FOUT: geen SUPABASE_SERVICE_KEY'); sys.exit(1)
H = {'apikey': KEY} if KEY.startswith('sb_') else {'Authorization': 'Bearer ' + KEY, 'apikey': KEY}
MAP = sys.argv[1]
fout = 0
for f in sorted(os.listdir(MAP)):
    if not f.endswith('.pdf'):
        continue
    r = urllib.request.Request(f'{URL}/storage/v1/object/pakketten/{f}', data=open(os.path.join(MAP, f), 'rb').read(), method='POST',
        headers={**H, 'Content-Type': 'application/pdf', 'x-upsert': 'true'})
    try:
        urllib.request.urlopen(r, timeout=60).read(); print('ok', f)
    except urllib.error.HTTPError as e:
        fout += 1; print('FOUT', f, e.code, e.read()[:200])
# controle: zonder inlog mag het bestand NIET publiek op te halen zijn
try:
    urllib.request.urlopen(f'{URL}/storage/v1/object/public/pakketten/weekplanner-groep-8.pdf', timeout=30)
    print('FOUT: bestand is publiek bereikbaar'); fout += 1
except urllib.error.HTTPError as e:
    print('goed: publiek geweigerd met', e.code)
sys.exit(1 if fout else 0)
