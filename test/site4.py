import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl']);errs=[]
    pg=await b.new_page(viewport={'width':390,'height':844});pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.route('**/supabase.co/**',lambda r:r.abort())
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1500)
    y=await pg.evaluate("document.querySelector('.hopline').getBoundingClientRect().top+scrollY-420")
    for k in range(0,8):
      await pg.evaluate(f'window.scrollTo(0,{y}+{k*40})');await pg.wait_for_timeout(250)
      if k in (3,5): await pg.screenshot(path=f'/home/claude/test/hop{k}.png')
    y=await pg.evaluate("document.querySelector('.sc-school').getBoundingClientRect().top+scrollY-150")
    await pg.evaluate(f'window.scrollTo(0,{y})');await pg.wait_for_timeout(3500);await pg.screenshot(path='/home/claude/test/school.png')
    y=await pg.evaluate("document.querySelector('.sc-fout').getBoundingClientRect().top+scrollY-150")
    await pg.evaluate(f'window.scrollTo(0,{y})');await pg.wait_for_timeout(2600);await pg.screenshot(path='/home/claude/test/fout.png')
    await pg.evaluate('window.scrollTo(0,0)');await pg.click('#menuBtn');await pg.wait_for_timeout(1200);await pg.screenshot(path='/home/claude/test/menu3.png')
    print('ERR',errs[:4]);await b.close()
asyncio.run(m())
