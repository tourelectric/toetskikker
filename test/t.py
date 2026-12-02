import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.on('console',lambda m: errs.append('console:'+m.text) if m.type=='error' else None)
        await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(800)
        await pg.screenshot(path='/home/claude/test/1.png')
        await pg.click('#addProf');await pg.fill('#nName','Raketje');await pg.wait_for_timeout(300)
        await pg.screenshot(path='/home/claude/test/2.png')
        await pg.click('#nSave');await pg.wait_for_timeout(500)
        await pg.screenshot(path='/home/claude/test/3.png',full_page=True)
        for r in range(2):
          await pg.click('#dailyBtn' if r==0 else '.subj[data-sub=rekenen]');await pg.wait_for_timeout(300)
          for i in range(10):
            if i==2 and r==0: await pg.screenshot(path='/home/claude/test/4.png',full_page=True)
            await pg.wait_for_timeout(2700 if i%3 else 400)
            await pg.click('.opt >> nth=%d'%(i%4))
            await pg.wait_for_timeout(250)
            if i==3 and r==0: await pg.screenshot(path='/home/claude/test/5.png',full_page=True)
            if await pg.is_visible('#nextBtn'):
                try: await pg.click('#nextBtn',timeout=1500)
                except Exception: pass
            await pg.wait_for_timeout(1200)
          await pg.screenshot(path='/home/claude/test/6.png')
          await pg.click('#v-res [data-go=home]');await pg.wait_for_timeout(400)
        await pg.screenshot(path='/home/claude/test/7.png',full_page=True)
        await pg.click('#v-home [data-go=welkom]');await pg.wait_for_timeout(300)
        await pg.click('[data-go=gate]')
        for _ in range(2):
          for k in '1234': await pg.click(f'#pad [data-k="{k}"]')
          await pg.wait_for_timeout(400)
        await pg.wait_for_timeout(500)
        await pg.screenshot(path='/home/claude/test/8.png',full_page=True)
        await pg.click('#aTabs [data-t=leraar]');await pg.wait_for_timeout(300)
        await pg.screenshot(path='/home/claude/test/9.png',full_page=True)
        await pg.set_viewport_size({'width':1280,'height':900});await pg.click('#aTabs [data-t=ouder]');await pg.wait_for_timeout(300)
        await pg.screenshot(path='/home/claude/test/10.png',full_page=True)
        print('ERR',errs)
        await b.close()
asyncio.run(main())
