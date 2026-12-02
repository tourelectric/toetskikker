import re,os,urllib.request,urllib.parse
R='/home/claude/sprong-web';B='http://localhost:8765'
pages=[]
for d,ds,fs in os.walk(R):
    ds[:]=[x for x in ds if not (d==R and x in('app','vendor','audio','tts','fonts','splash','img','.git','.github'))]
    pages+= [os.path.join(d,f) for f in fs if f.endswith('.html') and not f.startswith('google')]
bad=[];seen={}
def ok(u):
    if u in seen: return seen[u]
    try: r=urllib.request.urlopen(u); seen[u]=r.status==200
    except Exception: seen[u]=False
    return seen[u]
for p in pages:
    s=open(p).read(); rel='/'+os.path.relpath(p,R).replace('index.html','')
    h1=len(re.findall(r'<h1[\s>]',s)); t=re.search(r'<title>(.*?)</title>',s).group(1); d=re.search(r'name="description" content="([^"]*)"',s)
    if h1!=1: bad.append((rel,'h1',h1))
    if len(t)>70: bad.append((rel,'title lang',len(t)))
    if not d or not 70<=len(d.group(1))<=170: bad.append((rel,'desc',len(d.group(1)) if d else 0))
    for im in re.findall(r'<img [^>]*>',s):
        if 'alt=' not in im: bad.append((rel,'img zonder alt',im[:60]))
    for h in re.findall(r'(?:href|src)="([^"#]+)',s):
        if h.startswith(('http','mailto:','data:','tel:')): continue
        u=urllib.parse.urljoin(B+rel,h)
        if not ok(u): bad.append((rel,'kapot',h))
print(len(pages),'paginas'); [print(b) for b in bad[:40]]; print('fouten',len(bad))
