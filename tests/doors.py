# every way in and out of the rooms: pictures along each trip, plus the longest pause between two drawn frames
import sys
from playwright.sync_api import sync_playwright as P
from PIL import Image
import io
m=sys.argv[1];ph=m=='ph';B=sys.argv[2] if len(sys.argv)>2 else 'http://127.0.0.1:4350'
W,H=(390,844) if ph else (1600,900);tw,th=(156,338) if ph else (400,225)
with P() as p:
    b=p.chromium.launch(channel='msedge',args=['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu'])
    c=b.new_context(viewport={'width':W,'height':H},**(dict(has_touch=True,is_mobile=True) if ph else {}));c.add_init_script("localStorage.been='1'")
    g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('requestfailed',lambda r:er.append(r.url+' '+str(r.failure)))
    g.goto(B+'/');g.wait_for_function("window.J&&J.arr&&J.arr.on",timeout=60000);g.evaluate("J.skip()");g.wait_for_function("window.J&&J.ru&&!J.s.busy",timeout=60000);g.wait_for_timeout(1500);rows=[]
    for k in ['tech','hall','holdings','hall','media','hall','security','hall','tech','media','holdings','hall']:
        g.evaluate("k=>{J.go(k)}",k);S=[]
        for i in range(60):
            g.wait_for_timeout(250);S.append(g.screenshot(type='jpeg',quality=70))
            if i>4 and g.evaluate("k=>!J.s.busy&&J.s.place===k",k):break
        g.wait_for_timeout(900);S.append(g.screenshot(type='jpeg',quality=70));print(k,len(S),g.evaluate("[J.s.place,J.s.stop,J.s.busy]"));rows.append(S)
    n=12 if ph else 6;I=Image.new('RGB',(n*tw*(1 if ph else 1),len(rows)*(1 if ph else 2)*th));t=n if ph else 12
    for r,S in enumerate(rows):
        for i in range(t):I.paste(Image.open(io.BytesIO(S[round(i*(len(S)-1)/(t-1))])).resize((tw,th)),(i%n*tw,(r*(1 if ph else 2)+i//n)*th))
    h=I.height//3
    for j in range(3):I.crop((0,j*h,I.width,(j+1)*h)).save(f'tests/out/d-{m}{j}.jpg',quality=82)
    print(er);b.close()
