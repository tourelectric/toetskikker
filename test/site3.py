import asyncio
from playwright.async_api import async_playwright
from PIL import Image
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']);errs=[]
    pg=await b.new_page(viewport={'width':390,'height':844});pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.route('**/supabase.co/**',lambda r:r.abort())
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(3000)
    for y in range(0,12000,600):
      await pg.evaluate(f'window.scrollTo(0,{y})');await pg.wait_for_timeout(120)
    await pg.wait_for_timeout(1500);await pg.evaluate('window.scrollTo(0,0)');await pg.wait_for_timeout(500)
    await pg.screenshot(path='/home/claude/test/m_full.png',full_page=True)
    await pg.click('#menuBtn');await pg.wait_for_timeout(900);await pg.click('.msub summary >> nth=0');await pg.wait_for_timeout(500)
    await pg.screenshot(path='/home/claude/test/m_menu2.png')
    g=await b.new_page(viewport={'width':390,'height':844});g.on('pageerror',lambda e:errs.append(str(e)))
    await g.route('**/supabase.co/**',lambda r:r.abort())
    await g.goto('http://localhost:8765/groep-8/');await g.wait_for_timeout(1200)
    for y in range(0,8000,600):
      await g.evaluate(f'window.scrollTo(0,{y})');await g.wait_for_timeout(100)
    await g.screenshot(path='/home/claude/test/g8.png',full_page=True)
    print('ERR',errs[:4]);await b.close()
asyncio.run(m())
