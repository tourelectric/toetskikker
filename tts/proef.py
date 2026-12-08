"""Maakt korte proefzinnen met alle Nederlandse Piper-stemmen, zodat je ze kunt beluisteren op /tts/proef/. Draait in GitHub Actions."""
import json, os, subprocess, urllib.request, wave, html
BASE = 'https://huggingface.co/rhasspy/piper-voices/resolve/main/'
ZINNEN = ['Goed gedaan! Je hebt het vijf keer achter elkaar goed.',
          'Lees de tekst rustig door en kies het juiste antwoord.',
          'Een kwart van de tachtig leerlingen gaat op kamp. Hoeveel leerlingen zijn dat?']
voices = json.load(urllib.request.urlopen(BASE + 'voices.json'))
os.makedirs('tts/proef', exist_ok=True)
from piper import PiperVoice
try:
    from piper import SynthesisConfig
except Exception:
    SynthesisConfig = None
rows = []
for key, v in sorted(voices.items()):
    if not key.startswith('nl_'): continue
    files = [f for f in v['files'] if f.endswith('.onnx') or f.endswith('.onnx.json')]
    for f in files:
        urllib.request.urlretrieve(BASE + f, os.path.basename(f))
    model = key + '.onnx'
    if not os.path.exists(model):
        model = [os.path.basename(f) for f in files if f.endswith('.onnx')][0]
    pv = PiperVoice.load(model)
    n = int(v.get('num_speakers', 1))
    for sp in range(min(n, 6)):
        naam = key if n == 1 else f'{key}-spreker{sp}'
        wavs = []
        for i, z in enumerate(ZINNEN):
            wf = f'tmp{i}.wav'
            with wave.open(wf, 'wb') as w:
                try:
                    cfg = SynthesisConfig(length_scale=1.08, speaker_id=sp if n > 1 else None) if SynthesisConfig else None
                    pv.synthesize_wav(z, w, syn_config=cfg) if cfg else pv.synthesize_wav(z, w)
                except Exception as e:
                    print('fout', naam, e); break
            wavs.append(wf)
        if len(wavs) < len(ZINNEN): continue
        with open('lijst.txt', 'w') as l:
            for wf in wavs: l.write(f"file '{wf}'\n")
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'lijst.txt', '-ac', '1', '-b:a', '48k', f'tts/proef/{naam}.mp3'], check=True)
        rows.append(naam); print('klaar', naam)
page = ['<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Stemmen proeven</title><body style="font-family:sans-serif;max-width:640px;margin:20px auto;padding:0 16px"><h1>Stemmen proeven</h1><p>Zo klinken de Nederlandse Piper-stemmen. Zeg welke naam je het zachtst vindt.</p>']
for r in rows:
    page.append(f'<h3>{html.escape(r)}</h3><audio controls preload="none" src="{html.escape(r)}.mp3" style="width:100%"></audio>')
open('tts/proef/index.html', 'w').write('\n'.join(page))
