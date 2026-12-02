from playwright.sync_api import sync_playwright
B='http://localhost:8765'
with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    for w,h,n in [(1440,900,'d'),(390,844,'m')]:
        c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1)
        pg=c.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto(B+'/app/');pg.wait_for_timeout(2600);pg.screenshot(path=f'wk_{n}.png')
        pg.click('#heroScene .hf');pg.wait_for_timeout(250);pg.screenshot(path=f'wk_{n}_hop.png')
        # instellingen
        pg.evaluate("S.settings.pin='1234';save()") if False else None
        c.close()
    # instellingen + account via gate
    c=b.new_context(viewport={'width':1280,'height':900});pg=c.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(B+'/app/');pg.wait_for_timeout(1500)
    pg.click('[data-go=gate]')
    for _ in range(2):
        for k in '1234': pg.click(f'#pad [data-k="{k}"]')
        pg.wait_for_timeout(400)
    pg.wait_for_timeout(600)
    pg.click('#aTabs [data-t=inst]');pg.wait_for_timeout(500);pg.screenshot(path='wk_inst.png',full_page=True)
    pg.click('#sPlus');pg.click('#sSnd');pg.wait_for_timeout(300)
    print('max',pg.inner_text('#sMax'),'snd',pg.get_attribute('#sSnd','aria-checked'))
    pg.click('#aTabs [data-t=account]');pg.wait_for_timeout(300);pg.click('#modeSeg [data-m=register]');pg.wait_for_timeout(300);pg.screenshot(path='wk_acc.png')
    pg.click('#aTabs [data-t=ouder]');pg.wait_for_timeout(1500);pg.screenshot(path='wk_ouder.png')
    print('ERR',errs);b.close()
