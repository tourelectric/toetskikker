from playwright.sync_api import sync_playwright
B='http://localhost:8765'
with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('sprong.v1',JSON.stringify({profiles:[{id:'a',name:'Raff',c:'#2B7DE9',groep:8,log:[],rounds:[],instapDone:true}],settings:{sound:false,maxRounds:3,pin:null}}))")
    pg.goto(B+'/app/');pg.wait_for_timeout(1500);pg.click('.prof[data-id=a]');pg.wait_for_timeout(800)
    pg.click('.tile[data-act=spellen]');pg.wait_for_timeout(900);pg.screenshot(path='g_pick.png')
    pg.click('.gpick [data-g=tafel]');pg.wait_for_timeout(700)
    for _ in range(3):
        q=pg.inner_text('#tq');a,b2=[int(x) for x in q.split('×')];pg.click(f'.gpad[data-v="{a*b2}"]');pg.wait_for_timeout(400)
    pg.screenshot(path='g_tafel.png');print('tafel score',pg.inner_text('#gScore'))
    pg.click('#gX');pg.click('.tile[data-act=spellen]');pg.wait_for_timeout(600);pg.click('.gpick [data-g=pizza]');pg.wait_for_timeout(700)
    pg.click('.pizza path[data-i="0"]');pg.click('#pzok');pg.wait_for_timeout(700);pg.screenshot(path='g_pizza.png');print('pizza score',pg.inner_text('#gScore'))
    pg.click('#gX');pg.click('.tile[data-act=spellen]');pg.wait_for_timeout(600);pg.click('.gpick [data-g=regen]');pg.wait_for_timeout(2000);pg.screenshot(path='g_regen.png')
    pg.click('#dk [data-k=d]');pg.wait_for_timeout(500);print('regen score',pg.inner_text('#gScore'),pg.inner_text('#gLife'))
    print('ERR',errs);b.close()
from PIL import Image
ims=[Image.open(f).resize((300,650)) for f in ['g_pick.png','g_tafel.png','g_pizza.png','g_regen.png']]
o=Image.new('RGB',(1230,650),'#999')
for i,im in enumerate(ims):o.paste(im,(i*310,0))
o.save('/tmp/games.png')
