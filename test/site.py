import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    errs=[]
    for w,h,name in [(1366,800,'desk'),(390,844,'mob')]:
      pg=await b.new_page(viewport={'width':w,'height':h},device_scale_factor=1)
      pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append('c:'+m.text) if m.type=='error' else None)
      await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
      await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(2500)
      await pg.screenshot(path=f'/home/claude/test/site_{name}.png')
      await pg.evaluate('window.scrollTo(0,document.body.scrollHeight)');await pg.wait_for_timeout(800)
      for y in range(0,9000,700):
        await pg.evaluate(f'window.scrollTo(0,{y})');await pg.wait_for_timeout(120)
      await pg.screenshot(path=f'/home/claude/test/site_{name}_full.png',full_page=True)
    pg=await b.new_page(viewport={'width':390,'height':844})
    await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
    await pg.goto('http://localhost:8765/oefenen/procenten-uitleg-groep-8/');await pg.wait_for_timeout(500)
    await pg.click('.opts button >> nth=0');await pg.screenshot(path='/home/claude/test/seo.png',full_page=True)
    print('ERR',[e for e in errs if 'fonts' not in e][:6])
    await b.close()
asyncio.run(m())
