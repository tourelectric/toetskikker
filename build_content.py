import json,sys
sys.path.insert(0,'/home/claude/build')
from content_data import UITLEG,TAAL_EXTRA,LEZEN_EXTRA,ENGELS,PLANNEN
from teksten import T as NIEUW
from teksten2 import T2 as _A
from teksten3 import T3 as _B
from teksten4 import T4 as _C
T2=_A+_B+_C
assert len({l['t'] for l in LEZEN_EXTRA})==len(LEZEN_EXTRA)
from themas import THEMAS
from teksten5 import T5
for l in T5:
    assert 250<=len(l['p'].split())<=360,(l['t'],len(l['p'].split()))
    assert len(l['q'])==6 and l['lang'],l['t']
LEZEN_EXTRA=LEZEN_EXTRA+NIEUW+T2+T5
for l in T2:
    assert 40<=len(l['p'].split())<=95,(l['t'],len(l['p'].split()))
    assert len(l['q'])==3,l['t']
# Foute antwoorden op lengte brengen, zodat het goede antwoord niet aan de lengte te herkennen is.
_P=json.load(open('/home/claude/build/lees_patch.json',encoding='utf-8'));_n=0
for l in LEZEN_EXTRA:
    for q in l["q"]:
        v=_P.get(l["t"]+'||'+q[1])
        if v:
            for i,t in v.items(): q[2][int(i)]=t
            _n+=1
assert _n==len(_P),('patch niet overal toegepast',_n,len(_P))
from lees_meer_vragen import MEER
_m=0
for l in LEZEN_EXTRA:
    if l['t'] in MEER and len(l['q'])==3: l['q']=l['q']+MEER[l['t']];_m+=1
assert _m==len(MEER),('extra vragen niet overal geplaatst',_m)
_alle=[q for l in LEZEN_EXTRA for q in l["q"]]
_lang=sum(1 for q in _alle if len(q[2][0])>max(len(o) for o in q[2][1:]))
assert _lang/len(_alle)<=0.35,f'Goede antwoord is te vaak het langste: {_lang} van {len(_alle)}. Maak foute antwoorden langer.'
print('langste-is-goed',round(_lang*100/len(_alle)),'%')
_top2=sum(1 for q in _alle if sorted(range(4),key=lambda i:-len(q[2][i])).index(0)<=1)
assert _top2/len(_alle)<=0.65,f'Goede antwoord hoort te vaak bij de twee langste: {_top2} van {len(_alle)}.'
data={"uitleg":UITLEG,"taal":TAAL_EXTRA,"lezen":LEZEN_EXTRA,"engels":ENGELS,"plannen":PLANNEN,"themas":THEMAS}
for th in THEMAS.values():
    for l in th["teksten"]:
        for q in l["q"]: assert len(set(q[2]))==4, q
for t in TAAL_EXTRA+PLANNEN:
    assert len(set(t[2]))==4 and t[2][0] in t[2], t
for l in LEZEN_EXTRA:
    for q in l["q"]: assert len(set(q[2]))==4, q
for k,u in UITLEG.items():
    v=u["voorbeeld"]; assert v["a"] in v["o"] and len(set(v["o"]))==4, k
open('/home/claude/sprong-web/app/content.js','w').write('/* Toetskikker oefenstof en uitleg. Eigen teksten. */\nwindow.TK_CONTENT='+json.dumps(data,ensure_ascii=False)+';\n')
print('ok',len(UITLEG),len(TAAL_EXTRA),len(LEZEN_EXTRA),sum(len(l["q"]) for l in LEZEN_EXTRA),len(ENGELS),len(PLANNEN))
