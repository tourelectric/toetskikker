import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':820,'height':1080},device_scale_factor=1)
    await pg.route('**/supabase.co/**',lambda r:r.abort())
    await pg.goto('http://localhost:8765/app/#selftest');await pg.wait_for_timeout(600)
    log=[{"t":0,"sub":"rekenen","skill":"breuken","ok":True,"ms":9000,"fast":False}]*0
    await pg.evaluate("""localStorage.setItem('sprong.v1',JSON.stringify({profiles:[{id:'k1',name:'Noor',c:'#3DBB70',groep:8,created:Date.now()-3*864e5,instapDone:true,outfit:'pet',
      log:Array.from({length:60},(_,i)=>({t:Date.now()-i*36e5,sub:['rekenen','taal','lezen'][i%3],skill:['breuken','werkwoorden','hoofdgedachte'][i%3],ok:i%4!==0,ms:12000,fast:false})),rounds:Array.from({length:14},(_,i)=>({t:Date.now()-i*864e5,sub:'mix',n:8,tot:10,stars:2}))}],settings:{sound:false,maxRounds:3}}))""")
    await pg.reload();await pg.wait_for_timeout(800);await pg.click('.prof >> nth=0');await pg.wait_for_timeout(2500)
    await pg.screenshot(path='/home/claude/sprong-web/img/app-home.png')
    await pg.evaluate("window.__go('skill:breuken')");await pg.wait_for_timeout(700)
    await pg.screenshot(path='/home/claude/sprong-web/img/app-vraag.png')
    await pg.evaluate("document.querySelector('#qClose').click()");await pg.wait_for_timeout(300)
    await pg.evaluate("window.__go('skill:spiegel')");await pg.wait_for_timeout(700)
    await pg.screenshot(path='/home/claude/sprong-web/img/app-spiegel.png')
    await b.close()
asyncio.run(m())
