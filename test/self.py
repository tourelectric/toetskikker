import asyncio,json
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
    await pg.goto('http://localhost:8765/#selftest');await pg.wait_for_timeout(800)
    print(json.dumps(await pg.evaluate('window.__selftest()'),ensure_ascii=False,indent=0)[:3000]);print('ERR',errs)
    await b.close()
asyncio.run(m())
