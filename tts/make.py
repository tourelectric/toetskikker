"""Maakt de voorleesbestanden met Piper (open source, gratis). Draait in GitHub Actions."""
import json, os, subprocess, urllib.request, wave
MAN = json.load(open('tts/manifest.json', encoding='utf-8'))
os.makedirs('audio', exist_ok=True)
have = {f[:-4] for f in os.listdir('audio') if f.endswith('.mp3')}
todo = {h: t for h, t in MAN.items() if h not in have}
print('nieuw:', len(todo), 'al klaar:', len(have))
VOICES = ['nl/nl_NL/pim/medium/nl_NL-pim-medium', 'nl/nl_NL/ronnie/medium/nl_NL-ronnie-medium', 'nl/nl_NL/mls/medium/nl_NL-mls-medium']
BASE = 'https://huggingface.co/rhasspy/piper-voices/resolve/main/'
model = None
if todo:
    for v in VOICES:
        try:
            name = v.split('/')[-1]
            urllib.request.urlretrieve(BASE + v + '.onnx', name + '.onnx')
            urllib.request.urlretrieve(BASE + v + '.onnx.json', name + '.onnx.json')
            model = name + '.onnx'; print('stem:', name); break
        except Exception as e:
            print('niet gevonden:', v, e)
    from piper import PiperVoice
    voice = PiperVoice.load(model)
    try:
        from piper import SynthesisConfig
        cfg = SynthesisConfig(length_scale=1.08)
    except Exception:
        cfg = None
    for i, (h, t) in enumerate(todo.items()):
        txt = t.replace('...', ', puntje puntje puntje, ').replace('€', ' euro ')
        with wave.open('tmp.wav', 'wb') as w:
            try:
                voice.synthesize_wav(txt, w, syn_config=cfg) if cfg else voice.synthesize_wav(txt, w)
            except AttributeError:
                voice.synthesize(txt, w)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', 'tmp.wav', '-ac', '1', '-b:a', '48k', f'audio/{h}.mp3'], check=True)
        if i % 100 == 0: print(i, '/', len(todo))
done = sorted(f[:-4] for f in os.listdir('audio') if f.endswith('.mp3') and f[:-4] in MAN)
json.dump(done, open('audio/index.json', 'w'))
print('klaar:', len(done))
