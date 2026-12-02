import asyncio,json
from playwright.async_api import async_playwright
async def answer_all(pg,n,wrong_first=False):
    for i in range(n+25):
        if not getattr(pg,'_kp',0) and await pg.query_selector('.kpauze'):
            await pg.wait_for_timeout(500); await pg.screenshot(path='/tmp/w2.png'); pg._kp=1; await pg.click('#kpGo'); await pg.wait_for_timeout(300)
        if not getattr(pg,'_lg',0) and await pg.query_selector('.passage.long'):
            await pg.screenshot(path='/tmp/w1.png'); pg._lg=1
        await pg.wait_for_timeout(150)
        if await pg.is_visible('#vdGo'):
            await pg.screenshot(path='/home/claude/test/voordoen.png'); await pg.click('#vdGo'); await pg.wait_for_timeout(200)
        if await pg.is_visible('#typeIn'):
            await pg.fill('#typeIn','1'); await pg.press('#typeIn','Enter'); await pg.wait_for_timeout(150)
            if await pg.is_visible('#typeIn') and await pg.is_enabled('#typeIn'):
                await pg.fill('#typeIn','2'); await pg.press('#typeIn','Enter')
        elif await pg.query_selector('.doe'):
            for _ in range(2):
                if await pg.query_selector('.tw:not([disabled])'):
                    await pg.click('.tw:not([disabled]) >> nth=0')
                elif await pg.query_selector('#lijn'):
                    await pg.click('#lijn',timeout=3000); await pg.click('#doeOk',timeout=3000)
                elif await pg.query_selector('.pizza'):
                    await pg.click('.pizza [data-sl="0"]'); await pg.click('#doeOk')
                elif await pg.query_selector('.ochip'):
                    for c in await pg.query_selector_all('.ochip:not([disabled])'): await c.click()
                    await pg.click('#doeOk')
                await pg.wait_for_timeout(150)
                if await pg.is_visible('#nextBtn'): break
                if not await pg.is_visible('.fb.on'): break
                if await pg.query_selector('#doeReset'): await pg.click('#doeReset')
            await pg.screenshot(path='/home/claude/test/doe_%d.png'%i)
        else:
            opts=await pg.query_selector_all('.opt:not([disabled])')
            if not opts: break
            try: await opts[0].click(timeout=2000)
            except Exception: pass
            await pg.wait_for_timeout(120)
            more=await pg.query_selector_all('.opt:not([disabled]):not(.ok):not(.no):not(.dim)')
            if more and not await pg.is_visible('#nextBtn'):
                try: await more[0].click(timeout=2000)
                except Exception: pass
        await pg.wait_for_timeout(150)
        if await pg.is_visible('#nextBtn'):
            try: await pg.click('#nextBtn',timeout=800)
            except Exception: pass
            await pg.wait_for_timeout(200)
            if await pg.is_visible('#vdGo'):
                await pg.screenshot(path='/home/claude/test/voordoen.png'); await pg.click('#vdGo')
        await pg.wait_for_timeout(300)
        if await pg.is_visible('#v-res'): break
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
    await pg.route('**/*supabase.co/**',lambda r:r.abort())
    await pg.goto('http://localhost:8765/app/#selftest');await pg.wait_for_timeout(800)
    print(json.dumps(await pg.evaluate('window.__selftest()'),ensure_ascii=False)[:800])
    await pg.evaluate("setInterval(()=>{const b=document.querySelector('#kpGo');b&&b.click()},2500)")
    await pg.click('#addProf');await pg.fill('#nName','Raketje');await pg.click('#nSave');await pg.wait_for_timeout(400)
    await pg.screenshot(path='/home/claude/test/n1.png',full_page=True)
    assert not await pg.is_visible('#instapBtn') and not await pg.is_visible('#tiles'), 'nieuw kind hoort alleen de eerste sprong te zien'
    await pg.click('#dailyBtn');await pg.wait_for_timeout(300);await answer_all(pg,10)
    await pg.click('#v-res [data-go=home]');await pg.wait_for_timeout(1900)
    await pg.evaluate("document.querySelectorAll('.htip [data-t=next]').length&&[0,1,2,3,4,5].forEach(()=>{const b=document.querySelector('.htip [data-t=next]');b&&b.click()})")
    await pg.click('#instapBtn');await pg.wait_for_timeout(300);await answer_all(pg,12)
    await pg.screenshot(path='/home/claude/test/n2.png',full_page=True)
    await pg.click('#v-res [data-go=home]');await pg.wait_for_timeout(300)
    await pg.click('#dailyBtn');await pg.wait_for_timeout(300)
    # find a typing or MC question and do wrong first to see hint
    opts=await pg.query_selector_all('.opt')
    if opts:
        try: await opts[0].click(timeout=2000)
        except Exception: pass
        await pg.wait_for_timeout(300)
    elif await pg.is_visible('#typeIn'):
        await pg.fill('#typeIn','9999');await pg.press('#typeIn','Enter');await pg.wait_for_timeout(300)
    await pg.screenshot(path='/home/claude/test/n3.png',full_page=True)
    await answer_all(pg,10)
    await pg.click('#v-res [data-go=home]');await pg.wait_for_timeout(300)
    await pg.click('.tile[data-act=uitleg]');await pg.wait_for_timeout(300)
    await pg.click('.uxitem[data-k=procenten]');await pg.wait_for_timeout(300)
    await pg.screenshot(path='/home/claude/test/n4.png',full_page=True)
    await pg.click('#uxX')
    await pg.click('.tile[data-act=proef]');await pg.click('#proefGo');await pg.wait_for_timeout(300)
    await pg.screenshot(path='/home/claude/test/n5.png')
    await answer_all(pg,40)
    await pg.screenshot(path='/home/claude/test/n6.png',full_page=True)
    await pg.click('#v-res [data-go=home]');await pg.wait_for_timeout(300)
    await pg.screenshot(path='/home/claude/test/n7.png',full_page=True)
    print('ERR',errs[:5])
    await b.close()
asyncio.run(m())
