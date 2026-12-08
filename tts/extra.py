"""Maakt extra voorleesstemmen met Piper en zet ze in Supabase Storage (bucket 'stemmen/<stem>/<hash>.mp3).
Gebruik: python tts/extra.py nl_BE-nathalie-x_low   Draait in GitHub Actions, hervat waar het gebleven was."""
import json, os, sys, subprocess, time, urllib.request, urllib.error, wave
from concurrent.futures import ThreadPoolExecutor
VOICE = sys.argv[1]
URL = os.environ['SUPABASE_URL'].rstrip('/'); KEY = os.environ.get('SUPABASE_SERVICE_KEY', '')
if not KEY:
    print('Geen SUPABASE_SERVICE_KEY ingesteld, niets gedaan.'); sys.exit(0)
STOP = time.time() + 5.5 * 3600
MAN = json.load(open('tts/manifest.json', encoding='utf-8'))
HF = 'https://huggingface.co/rhasspy/piper-voices/resolve/main/'
PUB = f'{URL}/storage/v1/object/public/stemmen/{VOICE}/'
def up(path, data, ctype):
    r = urllib.request.Request(f'{URL}/storage/v1/object/stemmen/{VOICE}/{path}', data=data, method='POST',
        headers={**({'apikey': KEY} if KEY.startswith('sb_') else {'Authorization': 'Bearer ' + KEY, 'apikey': KEY}), 'Content-Type': ctype, 'x-upsert': 'true', 'Cache-Control': 'max-age=31536000'})
    for i in range(4):
        try:
            urllib.request.urlopen(r, timeout=60).read(); return True
        except Exception as e:
            err = e; time.sleep(2 + i * 3)
    print('upload mislukt', path, err); return False
try:
    have = set(json.load(urllib.request.urlopen(PUB + 'index.json?t=%d' % time.time(), timeout=30)))
except Exception:
    have = set()
todo = [(h, t) for h, t in MAN.items() if h not in have]
print(VOICE, 'al klaar:', len(have), 'nieuw:', len(todo))
voices = json.load(urllib.request.urlopen(HF + 'voices.json'))
files = [f for f in voices[VOICE]['files'] if f.endswith('.onnx') or f.endswith('.onnx.json')]
for f in files: urllib.request.urlretrieve(HF + f, os.path.basename(f))
model = [os.path.basename(f) for f in files if f.endswith('.onnx')][0]
from piper import PiperVoice
try:
    from piper import SynthesisConfig; cfg = SynthesisConfig(length_scale=1.08)
except Exception:
    cfg = None
pv = PiperVoice.load(model)
def maak(txt, out):
    txt = txt.replace('...', ', puntje puntje puntje, ').replace('€', ' euro ')
    with wave.open('tmp.wav', 'wb') as w:
        try: pv.synthesize_wav(txt, w, syn_config=cfg) if cfg else pv.synthesize_wav(txt, w)
        except AttributeError: pv.synthesize(txt, w)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', 'tmp.wav', '-ac', '1', '-b:a', '40k', out], check=True)
    return open(out, 'rb').read()
up('proef.mp3', maak('Goed gedaan! Je hebt het vijf keer achter elkaar goed.', 'p.mp3'), 'audio/mpeg')
pool = ThreadPoolExecutor(8); pend = []
def flush():
    up('index.json', json.dumps(sorted(have)).encode(), 'application/json')
for i, (h, t) in enumerate(todo):
    if time.time() > STOP: print('tijd op, hervat bij volgende run'); break
    data = maak(t, 'o.mp3')
    pend.append((h, pool.submit(up, h + '.mp3', data, 'audio/mpeg')))
    if len(pend) >= 40 or i == len(todo) - 1:
        for hh, fu in pend:
            if fu.result(): have.add(hh)
        pend = []
    if i % 500 == 499: flush(); print(i + 1, '/', len(todo))
for hh, fu in pend:
    if fu.result(): have.add(hh)
flush(); print('klaar:', len(have))
