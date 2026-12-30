# slow pictures of a door while it swings: python tests/glass.py in-tech pc
import sys,io
from playwright.sync_api import sync_playwright as P
from PIL import Image
k=sys.argv[1];d,r=k.split('-');W,H=(1600,900)
with P() as p:
    b=p.chromium.launch(channel='msedge',args=['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu']);g=b.new_context(viewport={'width':W,'height':H}).new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text[:900]) if m.type in('error','warning') and 'GPU stall' not in m.text else None)
    g.add_init_script("localStorage.been='1';const q=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,'playbackRate');Object.defineProperty(HTMLMediaElement.prototype,'playbackRate',{get(){return q.get.call(this)},set(v){q.set.call(this,/world\\/(in|out)-/.test(this.src)?.1:v)}})")
    A={'tech':'/systems','holdings':'/holdings','media':'/growth','security':'/security'}[r];g.goto('http://127.0.0.1:4350'+('/services' if d=='in' else A));g.wait_for_function("window.J&&J.ru&&!J.s.busy",timeout=50000);g.wait_for_timeout(500);g.evaluate("k=>{J.go(k)}",r if d=='in' else 'hall');g.wait_for_function("J.pass",timeout=30000,polling=20);S=[]
    while len(S)<70:
        i=g.evaluate("J.pass?[J.pass.i,J.pass.P.door]:null")
        if not i or i[0]>i[1]+1:break
        S.append((i[0],g.screenshot(type='jpeg',quality=85)))
    print(k,[s[0] for s in S],er);n=min(6,len(S));I=Image.new('RGB',(3*800,2*450))
    for j in range(n):I.paste(Image.open(io.BytesIO(S[round(j*(len(S)-1)/max(1,n-1))][1])).resize((800,450)),(j%3*800,j//3*450))
    I.save(f'tests/out/g-{k}.jpg',quality=88);b.close()
