import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    errs=[]
    def hook(pg):
      pg.on('pageerror',lambda e:errs.append(str(e)))
    pg=await b.new_page(viewport={'width':1366,'height':800});hook(pg)
    await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());await pg.route('**/supabase.co/**',lambda r:r.abort())
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(4500)
    await pg.screenshot(path='/home/claude/test/d_hero.png')
    for y in range(0,9000,500):
      await pg.evaluate(f'window.scrollTo(0,{y})');await pg.wait_for_timeout(150)
    await pg.wait_for_timeout(2500)
    await pg.screenshot(path='/home/claude/test/d_foot.png')
    await pg.evaluate("document.querySelector('#prijzen').scrollIntoView()");await pg.wait_for_timeout(1200)
    await pg.screenshot(path='/home/claude/test/d_price.png')
    m=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=1);hook(m)
    await m.route('**/fonts.googleapis.com/**',lambda r:r.abort());await m.route('**/supabase.co/**',lambda r:r.abort())
    await m.goto('http://localhost:8765/');await m.wait_for_timeout(3000)
    await m.screenshot(path='/home/claude/test/m_hero.png')
    await m.click('#menuBtn');await m.wait_for_timeout(2500)
    await m.screenshot(path='/home/claude/test/m_menu.png')
    await m.click('.mclose');await m.wait_for_timeout(600)
    a=await b.new_page(viewport={'width':390,'height':844});hook(a)
    await a.route('**/fonts.googleapis.com/**',lambda r:r.abort());await a.route('**/supabase.co/**',lambda r:r.abort())
    await a.goto('http://localhost:8765/app/');await a.wait_for_timeout(1500)
    await a.evaluate("localStorage.setItem('sprong.v1',JSON.stringify({profiles:[{id:'k1',name:'Sem',c:'#F2613F',groep:8,created:Date.now(),log:[],rounds:[]}],settings:{sound:false,maxRounds:3}}))")
    await a.reload();await a.wait_for_timeout(1200)
    await a.click('.prof >> nth=0');await a.wait_for_timeout(2500)
    await a.screenshot(path='/home/claude/test/a_home.png',full_page=True)
    blinkok=await a.evaluate("!!window.Kikker && document.querySelectorAll('.fk').length")
    print('fk in app',blinkok)
    print('ERR',errs[:6])
    await b.close()
asyncio.run(m())
