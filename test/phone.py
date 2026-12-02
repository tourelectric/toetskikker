"""Telefoontest: opent ouderschermen, spellen en Kikkerhuis op telefoonmaat,
maakt screenshots en meet overloop, afgeknipte tekst en kleine tikvlakken."""
import asyncio, json, os, sys
from playwright.async_api import async_playwright

OUT = '/home/claude/shots'
os.makedirs(OUT, exist_ok=True)
SIZES = [(360, 740), (390, 844)]
ONLY = sys.argv[1] if len(sys.argv) > 1 else ''

SEED = """localStorage.setItem('sprong.v1',JSON.stringify({profiles:[{id:'k1',name:'Noor',c:'#3DBB70',groep:8,created:Date.now()-20*864e5,instapDone:true,outfit:'pet',bonus:400,
 log:Array.from({length:120},(_,i)=>({t:Date.now()-i*36e5,sub:['rekenen','taal','lezen'][i%3],skill:['breuken','werkwoorden','hoofdgedachte'][i%3],ok:i%4!==0,ms:12000,fast:false})),
 rounds:Array.from({length:20},(_,i)=>({t:Date.now()-i*864e5,sub:'mix',n:8,tot:10,stars:2}))}],settings:{sound:false,maxRounds:3,pin:'1234'}}))"""

CHECK = r"""(sel)=>{
 const W=innerWidth,root=sel?document.querySelector(sel):document.body,out={over:[],clip:[],small:[]};
 if(!root)return {err:'geen '+sel};
 const vis=e=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return false;const s=getComputedStyle(e);return s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>0.05};
 const name=e=>(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).join('.'):'')+' "'+(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,30).replace(/\s+/g,' ')+'"');
 for(const e of root.querySelectorAll('*')){
  if(!vis(e))continue;const r=e.getBoundingClientRect();
  // buiten beeld rechts of links (niet in een horizontaal scrollende rij)
  let sc=false;for(let p=e.parentElement;p;p=p.parentElement){const o=getComputedStyle(p).overflowX;if(o==='auto'||o==='scroll'||o==='hidden'){if(p.scrollWidth>p.clientWidth+1||o==='hidden'){sc=true;break}}}
  if(!sc&&(r.right>W+1||r.left<-1))out.over.push(name(e)+' ['+Math.round(r.left)+'..'+Math.round(r.right)+']');
  // tekst afgeknipt
  const s=getComputedStyle(e);
  if(e.children.length===0&&(e.innerText||'').trim()&&(s.overflow==='hidden'||s.textOverflow==='ellipsis'||s.overflowX==='hidden')&&e.scrollWidth>e.clientWidth+2)out.clip.push(name(e));
  // kleine tikvlakken
  if(e.matches('button,a,[role=button],input,select,label.chk,[data-go],[data-help]')&&!e.disabled){
   if((r.width<40||r.height<40)&&!(e.tagName==='A'&&s.display==='inline'))out.small.push(name(e)+' '+Math.round(r.width)+'x'+Math.round(r.height));
  }
 }
 out.docW=document.documentElement.scrollWidth;out.W=W;
 return out}"""

async def run():
    res = {}
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for (w, h) in SIZES:
            ctx = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2, is_mobile=True, has_touch=True)
            pg = await ctx.new_page()
            errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.route('**/supabase.co/**', lambda r: r.abort())
            await pg.goto('http://localhost:8765/app/#selftest'); await pg.wait_for_timeout(500)
            await pg.evaluate(SEED); await pg.reload(); await pg.wait_for_timeout(900)
            await pg.click('.prof >> nth=0'); await pg.wait_for_timeout(1500)
            await pg.evaluate("document.querySelectorAll('.tip,.coach,#tipBox').forEach(e=>e.remove())")

            async def shot(key, sel=None, full=True):
                if ONLY and ONLY not in key: return
                await pg.wait_for_timeout(450)
                r = await pg.evaluate(CHECK, sel)
                fn = f'{OUT}/{w}-{key}.png'
                await pg.screenshot(path=fn, full_page=full)
                res[f'{w}-{key}'] = r

            # Kikkerhuis: per tabblad, en de dialoog in delen doorscrollen
            await pg.evaluate("kastView='album';kastTheme=null;openKast()"); await pg.wait_for_timeout(300)
            async def kparts(key):
                if ONLY and ONLY not in key: return
                await pg.evaluate("document.querySelector('#kast .box').scrollTop=0")
                await shot(key, '#kast', False)
                for i in range(1,4):
                    more = await pg.evaluate(f"(()=>{{const b=document.querySelector('#kast .box');const t={i}*(b.clientHeight-80);if(t>=b.scrollHeight-b.clientHeight+80)return false;b.scrollTop=t;return true}})()")
                    if not more: break
                    await pg.wait_for_timeout(200); await pg.screenshot(path=f'{OUT}/{w}-{key}-{i}.png')
            await kparts('kast-album')
            await pg.evaluate("document.querySelector('#kast [data-th=winter]').click()"); await kparts('kast-thema-winter')
            for v in ['aan','shirt','kleur']:
                await pg.evaluate(f"document.querySelector('#kast [data-view={v}]').click()"); await kparts(f'kast-{v}')
            await pg.evaluate("document.querySelector('#kast').classList.remove('on')")

            # Spellen
            await pg.evaluate("TKGames.open()"); await shot('spellen-menu', '.gm.on')
            ids = await pg.evaluate("[...document.querySelectorAll('.gm.on [data-g],.gm.on .gcard,.gm.on button.gpick')].map((e,i)=>e.dataset.g||String(i))")
            res[f'{w}-spellen-ids'] = ids
            for gid in ids:
                await pg.evaluate("TKGames.open()"); await pg.wait_for_timeout(200)
                sel = f'.gm.on [data-g="{gid}"]' if not gid.isdigit() else f'.gm.on .gcard >> nth={gid}'
                try:
                    await pg.click(sel, timeout=1500)
                except Exception as e:
                    res[f'{w}-spel-{gid}'] = {'err': str(e)[:120]}; continue
                await shot(f'spel-{gid}-start', '.gm.on')
                # eerste knop met start/begin indrukken
                st = await pg.evaluate("(()=>{const b=[...document.querySelectorAll('.gm.on button')].find(b=>/start|begin|speel|ga /i.test(b.innerText));if(b){b.click();return true}return false})()")
                if st: await pg.wait_for_timeout(900); await shot(f'spel-{gid}-bezig', '.gm.on')
                await pg.evaluate("(()=>{const x=document.querySelector('.gm.on .gx');x&&x.click()})()"); await pg.wait_for_timeout(300)
                await pg.evaluate("document.querySelectorAll('.gm,#mini').forEach(g=>g.classList.remove('on'));try{clearInterval(miniT)}catch(e){}")

            # Ouderdeel: pincode, dan tabbladen (niet ingelogd, en met nep-ouder en nep-leraar)
            await pg.evaluate("openGate()"); await shot('pin', '#gate', False)
            await pg.evaluate("document.querySelector('#gate').classList.remove('on');show('admin')")
            for t in ['ouder', 'leraar', 'account', 'inst']:
                await pg.evaluate(f"document.querySelector('#aTabs [data-t={t}]').click()"); await pg.wait_for_timeout(900)
                await shot(f'ouder-uit-{t}', '#v-admin')
            # auth-modus registreren
            await pg.evaluate("(()=>{const b=[...document.querySelectorAll('#v-admin button,#v-admin a')].find(b=>/account maken|registreer|nieuw account/i.test(b.innerText));b&&b.click()})()"); await pg.wait_for_timeout(600)
            await shot('ouder-uit-signup', '#v-admin')
            res[f'{w}-errors'] = errs
            await ctx.close()
        await b.close()
    json.dump(res, open(f'{OUT}/res.json', 'w'), indent=1, ensure_ascii=False)
    for k, v in res.items():
        if isinstance(v, dict) and ('over' in v):
            n = len(v['over']) + len(v['clip']) + len(v['small'])
            print(f"{k:32} docW={v['docW']} over={len(v['over'])} clip={len(v['clip'])} small={len(v['small'])}")
        else:
            print(k, v)

asyncio.run(run())
