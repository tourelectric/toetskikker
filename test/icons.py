import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    svg=open('icon.svg').read().replace('rx="112"','rx="0"')
    for s in (192,512):
      pg=await b.new_page(viewport={'width':s,'height':s})
      tag='<svg width="%d" height="%d" '%(s,s)
      await pg.set_content('<html><body style="margin:0">'+svg.replace('<svg ',tag,1)+'</body></html>')
      await pg.screenshot(path='icon-%d.png'%s)
    await b.close()
asyncio.run(m())
