import asyncio
from playwright.async_api import async_playwright
from PIL import Image
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());await pg.route('**/supabase.co/**',lambda r:r.abort())
    await pg.goto('http://localhost:8765/app/#selftest');await pg.wait_for_timeout(500)
    await pg.evaluate("localStorage.setItem('sprong.v1',JSON.stringify({profiles:[{id:'k1',name:'Sem',c:'#F2613F',groep:8,created:Date.now(),log:[],rounds:[]}],settings:{sound:false,maxRounds:3}}))")
    await pg.reload();await pg.wait_for_timeout(600);await pg.click('.prof >> nth=0');await pg.wait_for_timeout(400)
    shots=[]
    for k in ['klok','grafiek','spiegel','blokken','vooraanzicht','kaart','getallenlijn','pizza','ordenen','grammatica']:
      await pg.evaluate(f"window.__go('skill:{k}')");await pg.wait_for_timeout(500)
      if k=='grammatica':
        for _ in range(8):
          if await pg.query_selector('.tw'): break
          await pg.evaluate("window.__go('skill:grammatica')");await pg.wait_for_timeout(300)
      f=f'/home/claude/test/t_{k}.png';await pg.screenshot(path=f);shots.append(f)
      await pg.evaluate("document.querySelector('#qClose')&&document.querySelector('#qClose').click()");await pg.wait_for_timeout(200)
    ims=[Image.open(f) for f in shots];W=390*5;im=Image.new('RGB',(W,844*2),'white')
    for i,x in enumerate(ims):im.paste(x,((i%5)*390,(i//5)*844))
    im.thumbnail((1900,1700));im.save('/home/claude/test/types.png');print('ERR',errs[:5])
    await b.close()
asyncio.run(m())
