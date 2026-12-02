import asyncio,os
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    px=os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
    b=await p.chromium.launch(proxy={'server':px} if px else None, args=['--ignore-certificate-errors'])
    pg=await b.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console',lambda m: errs.append('c:'+m.text) if m.type=='error' else None)
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(3000)
    print('sb?',await pg.evaluate('typeof window.supabase'))
    print(await pg.evaluate("fetch('https://kkigybjlqkebbcwziqae.supabase.co/rest/v1/',{headers:{apikey:'sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM'}}).then(r=>r.status).catch(e=>'ERR '+e)"))
    print(errs[:5])
    await b.close()
asyncio.run(m())
