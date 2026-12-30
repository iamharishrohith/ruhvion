# scrolling into the building: python tests/scroll.py [base]. The sky and the building must move together, and every way of scrolling must lead inside
import sys
from playwright.sync_api import sync_playwright as P
B=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:4350';bad=0
WAYS=dict(wheel=[(100,120)]*14,one=[(100,50)],pad=[(4,16)]*40+[(1,30)]*8+[(-1,16),(-3,16)],early=[(100,150)]*3,turn=[(100,120)]*3+[(0,900)]+[(-100,120)]*3)
RUNS=[('msedge',s,'wheel',0) for s in('auto','day','morning','evening','night')]+[('msedge','auto',w,0) for w in('one','pad','early','turn')]+[('chrome','auto','wheel',0),('chrome','auto','pad',0),('msedge','day','wheel',1),('msedge','night','one',1)]
with P() as p:
    br={}
    for ch,sky,how,slow in RUNS:
        b=br.get(ch) or br.setdefault(ch,p.chromium.launch(channel=ch,args=['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu']));c=b.new_context(viewport={'width':1600,'height':900});g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
        if how!='early':c.add_init_script("localStorage.been='1'")
        if slow:
            s=c.new_cdp_session(g);s.send('Network.enable');s.send('Network.emulateNetworkConditions',dict(offline=False,latency=60,downloadThroughput=1.2e6,uploadThroughput=1e6))
        g.goto(B+('/' if sky=='auto' else '/?sky='+sky));g.wait_for_function("window.J&&J.arr.on",timeout=60000)
        if how=='early':g.wait_for_timeout(1200)
        else:g.wait_for_function("document.querySelector('#open').classList.contains('ready')",timeout=60000);g.wait_for_timeout(300)
        g.mouse.move(700,450);g.evaluate("()=>{window.G=[];window.T=performance.now();const a=J.arr;(function f(){if(!a.on){window.TT=performance.now()-T;return}G.push([a.pose().x,a.film]);requestAnimationFrame(f)})()}")
        for d,w in WAYS[how]:
            if d:g.mouse.wheel(0,d)
            g.wait_for_timeout(w)
        if how=='turn':g.wait_for_timeout(3500);r=g.evaluate("[J.arr.on,J.arr.p,document.querySelector('#open').classList.contains('ready')]");ok=r==[True,0,True];t='back outside';top=g.evaluate("Math.max(...G.map(x=>x[1]))");t+=f', had reached picture {top:.0f}'
        else:
            try:g.wait_for_function("!J.arr.on",timeout=25000);ok=True
            except Exception:ok=False
            t='inside after %.1f s'%(g.evaluate("window.TT||0")/1000)
        gap=g.evaluate("Math.max(0,...G.filter(x=>x[0]>0).map(x=>Math.abs(x[0]-x[1])))");last=g.evaluate("G.at(-1)[1]");ok=ok and gap<1.1 and not er and (how=='turn' or last>120);bad+=not ok
        print('ok ' if ok else 'BAD',ch,sky,how,'slow' if slow else '',t,'| sky to building gap %.1f pictures'%gap,'| film reached %.0f'%last,er,flush=True);c.close()
print('BAD',bad)
