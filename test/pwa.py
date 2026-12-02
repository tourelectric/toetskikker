from playwright.sync_api import sync_playwright
B='http://localhost:8765'
with sync_playwright() as p:
    b=p.chromium.launch(); errs=[]
    iphone=p.devices['iPhone 13']
    # Android-achtig: nep beforeinstallprompt
    c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
    pg=c.new_page(); pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(B+'/app/'); pg.wait_for_timeout(120); pg.screenshot(path='pwa_boot.png')
    pg.wait_for_timeout(900)
    print('boot weg:', pg.evaluate("!document.getElementById('boot')"))
    pg.evaluate("const e=new Event('beforeinstallprompt');e.prompt=()=>{window.__p=1};e.userChoice=Promise.resolve({outcome:'accepted'});window.dispatchEvent(e)")
    pg.wait_for_timeout(200); pg.screenshot(path='pwa_card.png')
    print('kaart:', pg.locator('.tk-inst').count()); pg.click('.tk-inst .go'); pg.wait_for_timeout(200)
    print('prompt:', pg.evaluate('window.__p'), 'kaart na:', pg.locator('.tk-inst').count())
    # iPhone Safari
    c2=b.new_context(**iphone); pg2=c2.new_page(); pg2.on('pageerror',lambda e:errs.append(str(e)))
    pg2.goto(B+'/app/'); pg2.wait_for_timeout(800)
    print('ios kaart:', pg2.locator('.tk-inst').count()); pg2.click('.tk-inst .go'); pg2.wait_for_timeout(400); pg2.screenshot(path='pwa_ios.png')
    # site menu knop op iPhone
    pg2.goto(B+'/'); pg2.wait_for_timeout(600); print('site knop zichtbaar:', pg2.evaluate("[...document.querySelectorAll('[data-install]')].filter(e=>!e.hidden).length"))
    pg2.goto(B+'/bestaatniet'); 
    pg2.goto(B+'/404.html'); pg2.wait_for_timeout(500); pg2.screenshot(path='pwa_404.png')
    print('ERR',errs); b.close()
