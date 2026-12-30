# every address: status, one heading, title, description, canonical, structured data, and that all inside links work
import re,json,sys,urllib.request as U,urllib.error
B=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:4350'
class N(U.HTTPRedirectHandler):
    def redirect_request(s,*a):return None
O=U.build_opener(N)
def get(p,d=None):
    try:r=O.open(U.Request(B+p,data=d,headers={'content-type':'application/json'} if d else {}));return r.status,dict(r.headers),r.read().decode('utf8','replace')
    except urllib.error.HTTPError as e:return e.code,dict(e.headers),e.read().decode('utf8','replace')
_,_,sm=get('/sitemap.xml');P=[u.replace('https://ruhviongroups.com','') or '/' for u in re.findall('<loc>(.*?)</loc>',sm)]+['/work','/people'];bad=[];T={};D={};L=set()
for p in P:
    s,h,t=get(p);m=t[t.index('<main id="page">'):t.index('</main>',t.index('<main id="page">'))] if '<main id="page">' in t else ''
    ti=re.search('<title>(.*?)</title>',t)[1];de=re.search('name="description" content="(.*?)"',t);ca=re.search('rel="canonical" href="(.*?)"',t);ld=re.findall('ld\\+json">(.*?)</script>',t);words=len(re.sub('<[^>]+>',' ',m).split())
    if s!=200 or m.count('<h1')!=1 or not de or not ca or not ca[1].endswith('' if p=='/' else p) or not ld or words<25:bad.append((p,s,m.count('<h1'),bool(de),ca and ca[1],len(ld),words))
    [json.loads(x) for x in ld];T.setdefault(ti,[]).append(p);D.setdefault(de and de[1],[]).append(p);L|=set(re.findall('href="(/[^"#]*)"',m))
    print(f'{p:48}{words:5} {ti}')
print('same title/description:',[v for v in [*T.values(),*D.values()] if len(v)>1]);print('broken links:',[(l,get(l)[0]) for l in L if get(l)[0]!=200])
print('404:',get('/nothing')[0],get('/systems/nothing')[0],'old project page:',get('/work/x')[:1],get('/work/x')[1].get('location'))
print('security.txt',get('/.well-known/security.txt')[0],'robots',get('/robots.txt')[0]);print({k:v[:70] for k,v in get('/')[1].items() if 'olicy' in k or 'rame' in k.lower()})
for d in({'name':'Test Person','email':'test@example.com','services':['tech2']},{'name':'T','email':'x'},{'name':'Test','email':'test@example.com','companyWebsite':'x'}):print('enquiry',get('/api/enquiry',json.dumps(d).encode())[::2])
print('BAD',bad)
