import asyncio,json
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page()
    await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort());await pg.route('**/supabase.co/**',lambda r:r.abort())
    await pg.goto('http://localhost:8765/app/#selftest');await pg.wait_for_timeout(800)
    man=await pg.evaluate('window.__texts()')
    json.dump(man,open('/home/claude/sprong-web/tts/manifest.json','w'),ensure_ascii=False,indent=0,sort_keys=True)
    print(len(man), sum(len(v) for v in man.values()))
    await b.close()
asyncio.run(m())
