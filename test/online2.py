import asyncio,json,base64,time,sys
from playwright.async_api import async_playwright
ROLE=sys.argv[1]
def jwt():
    h=base64.urlsafe_b64encode(b'{"alg":"HS256","typ":"JWT"}').rstrip(b'=').decode()
    p=base64.urlsafe_b64encode(json.dumps({"sub":"u1","exp":int(time.time())+3600,"role":"authenticated","email":"test@toetskikker.nl"}).encode()).rstrip(b'=').decode()
    return h+'.'+p+'.sig'
USER={"id":"u1","email":"test@toetskikker.nl","aud":"authenticated","role":"authenticated","app_metadata":{},"user_metadata":{}}
now=int(time.time()*1000)
import random
random.seed(3)
skills=[('rekenen','procenten'),('rekenen','breuken'),('taal','werkwoorden'),('lezen','verwijswoord'),('rekenen','tijd'),('taal','spelling')]
ANS=[]
for i in range(140):
    sub,sk=random.choice(skills);kid=random.choice(['k1','k2','k3'])
    ANS.append({"kid_id":kid,"t":time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime(time.time()-random.random()*10*86400)),"sub":sub,"skill":sk,"ok":random.random()<(0.4 if sk=='procenten' else 0.75),"ms":random.randint(3000,20000),"fast":False,"q":"Voorbeeldvraag "+sk,"given":"a","correct":"b"})
ANS.sort(key=lambda a:a['t'])
calls=[]
async def handle(route):
    u=route.request.url;m=route.request.method;calls.append(m+' '+u.split('supabase.co')[1][:70])
    J=lambda d,s=200: route.fulfill(status=s,content_type='application/json',body=json.dumps(d),headers={'access-control-allow-origin':'*'})
    if m=='OPTIONS': return await route.fulfill(status=200,headers={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'})
    if '/auth/v1/token' in u: return await J({"access_token":jwt(),"token_type":"bearer","expires_in":3600,"expires_at":int(time.time())+3600,"refresh_token":"r","user":USER})
    if '/auth/v1/user' in u: return await J(USER)
    if 'rpc/sprong_ensure_account' in u: return await J({"role":ROLE,"name":"Test","paid":True,"owned":["toetspas","uitleg","print","tafels","brugklas","zomer"],"ref_code":"KIKABCDE","weekly_mail":True,"sub":{"status":"active","since":"2026-11-02T10:00:00Z","paid_until":"2027-01-05T10:00:00Z","months":2,"price":4.95}})
    if 'rpc/sprong_my_kids' in u: return await J([{"id":"k1","nickname":"Raketje","color":"#2E9E5B","groep":8,"class_name":"Groep 8B","created_at":"2026-11-20T10:00:00Z"},{"id":"k2","nickname":"Bo","color":"#F2613F","groep":8,"class_name":None,"created_at":"2026-11-25T10:00:00Z"}])
    if 'rpc/sprong_make_pair_code' in u: return await J("AB12CD34")
    if 'sprong_classes' in u: return await J([{"id":"c1","name":"Groep 8B","code":"RAHUZD","created_at":"2026-11-01T10:00:00Z"}])
    if 'sprong_kids' in u: return await J([{"id":"k1","nickname":"Raketje","color":"#2E9E5B","groep":8,"created_at":"2026-11-20T10:00:00Z"},{"id":"k2","nickname":"Bo","color":"#F2613F","groep":8,"created_at":"2026-11-20T10:00:00Z"},{"id":"k3","nickname":"Sam","color":"#2B7DE9","groep":8,"created_at":"2026-11-20T10:00:00Z"}])
    if 'sprong_answers' in u: return await J(ANS)
    if 'sprong_rounds' in u: return await J([])
    if 'rpc/sprong_pair' in u: return await J({"id":"k1","device_key":"dk1","meta":{"nickname":"Raketje","color":"#2E9E5B","groep":8,"class_name":"Groep 8B","paid":False,"created_at":"2026-11-20T10:00:00Z"},"answers":[{"t":now-86400000,"sub":"rekenen","skill":"breuken","ok":True,"ms":5000,"fast":False,"q":"x","g":"1","a":"1"}],"rounds":[]})
    if 'rpc/sprong_kid_sync' in u: return await J({"nickname":"Raketje","color":"#2E9E5B","groep":8,"class_name":"Groep 8B","paid":False,"created_at":"2026-11-20T10:00:00Z"})
    return await J({"message":"unmocked"},404)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.route('**/*supabase.co/**',handle)
    await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
    await pg.goto('http://localhost:8765/app/');await pg.wait_for_timeout(600)
    if ROLE=='ouder':
      await pg.click('#pairOpen');await pg.fill('#pairIn','ab12 cd34');await pg.screenshot(path='/home/claude/test/o1.png')
      await pg.click('#pairGo');await pg.wait_for_timeout(700);await pg.screenshot(path='/home/claude/test/o2.png')
      await pg.click('#v-home [data-go=welkom]');await pg.wait_for_timeout(300)
    await pg.click('[data-go=gate]')
    for _ in range(2):
      for k in '1234': await pg.click(f'#pad [data-k="{k}"]')
      await pg.wait_for_timeout(400)
    await pg.wait_for_timeout(600)
    await pg.click('#aTabs [data-t=account]');await pg.wait_for_timeout(300)
    await pg.screenshot(path=f'/home/claude/test/{ROLE}_acc.png')
    await pg.fill('#fMail','test@toetskikker.nl');await pg.fill('#fPass','geheim123');await pg.click('#authBtn');await pg.wait_for_timeout(1500)
    if ROLE=='ouder':
      await pg.click('#pairBtn');await pg.wait_for_timeout(400)
    else:
      await pg.click('tr[data-s]');await pg.wait_for_timeout(400)
    await pg.screenshot(path=f'/home/claude/test/{ROLE}_lid.png',full_page=True)
    print('ERR',errs);print('\n'.join(calls[:30]))
    await b.close()
asyncio.run(main())
