import time,json
from playwright.sync_api import sync_playwright
now=int(time.time()*1000);D=864e5
log=[{'t':now-i*3600e3,'ok':i%3!=0,'sub':['rekenen','taal','lezen'][i%3],'ms':20000,'sk':'x'} for i in range(80)]
rounds=[{'sub':'rekenen','t':now-i*D} for i in range(1,5)]
st={'profiles':[{'id':'a','name':'Mila','c':'#2B7DE9','groep':8,'log':log,'rounds':rounds,'instapDone':True,'games':{'tafel':12},'badges':['eerste','reeks3','alles']}],'settings':{'sound':False,'maxRounds':5,'pin':None}}
with sync_playwright() as p:
    b=p.chromium.launch()
    c=b.new_context(viewport={'width':390,'height':760},device_scale_factor=2,is_mobile=True,has_touch=True,record_video_dir='/tmp/vid',record_video_size={'width':390,'height':760})
    c.add_init_script(f"localStorage.setItem('sprong.v1',{json.dumps(json.dumps(st))})")
    pg=c.new_page();pg.goto('http://localhost:8765/app/');pg.wait_for_timeout(1700)
    pg.tap('.prof[data-id=a]');pg.wait_for_timeout(1800)
    pg.tap('#dailyBtn');pg.wait_for_timeout(1300)
    for i in range(3):
        if pg.is_visible('#vdGo'): pg.tap('#vdGo');pg.wait_for_timeout(600)
        o=pg.query_selector_all('.opt:not([disabled])')
        if o: o[min(i,len(o)-1)].tap()
        pg.wait_for_timeout(1500)
        if pg.is_visible('#nextBtn'): pg.tap('#nextBtn')
        pg.wait_for_timeout(700)
    c.close();b.close()
