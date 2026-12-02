import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();a=await b.new_page(viewport={'width':390,'height':844})
    await a.route('**/fonts.googleapis.com/**',lambda r:r.abort());await a.route('**/supabase.co/**',lambda r:r.abort())
    await a.goto('http://localhost:8765/app/');await a.wait_for_timeout(800)
    await a.evaluate("localStorage.setItem('sprong.v1',JSON.stringify({profiles:[{id:'k1',name:'Sem',c:'#F2613F',groep:8,created:Date.now(),log:[],rounds:[]}],settings:{sound:false,maxRounds:3}}))")
    await a.reload();await a.wait_for_timeout(800);await a.click('.prof >> nth=0');await a.wait_for_timeout(3000)
    print(await a.evaluate("(()=>{const h=document.querySelector('#homePeek');const f=h.querySelector('svg');const r=h.getBoundingClientRect();return [h.innerHTML.length,h.dataset.shown,f&&f.style.transform,r.top,r.height,innerHeight]})()"))
    await b.close()
asyncio.run(m())
