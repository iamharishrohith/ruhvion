# the look-around view at every place: python tests/around.py out-name WxH [base]. Drags at each stop and saves one sheet
import sys,math
from playwright.sync_api import sync_playwright as P
from PIL import Image,ImageDraw
nm,wh=sys.argv[1:3];W,H=map(int,wh.split('x'));B=sys.argv[3] if len(sys.argv)>3 else 'http://127.0.0.1:4350'
K='board updates products people about enquire tech1 tech2 tech3 tech4 tech5 tech6 tech7 media1 media2 media3 media4 media5 holdings1 holdings2 holdings3 holdings4 security1 security2 security3'.split()
with P() as p:
    b=p.chromium.launch(channel='msedge',args=['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu']);c=b.new_context(viewport={'width':W,'height':H});g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));c.add_init_script("localStorage.been='1';localStorage.motion='still'")
    g.goto(B+'/services');g.wait_for_function("window.J&&document.querySelector('#load').classList.contains('off')&&!J.s.busy",timeout=30000);im=[]
    for k in K:
        g.evaluate(f"J.go('{k}')")
        try:g.wait_for_function(f"J.s.stop==='{k}'&&!J.s.busy",timeout=15000)
        except Exception:print('not reached',k,g.evaluate('JSON.stringify(J.s)'));continue
        g.wait_for_timeout(500);x,y=int(W*.45),int(H*.3);g.mouse.move(x,y);g.mouse.down();g.mouse.move(x+12,y);g.wait_for_timeout(100);g.mouse.up()
        try:g.wait_for_selector('#pk',timeout=6000)
        except Exception:print('no look-around',k);continue
        g.wait_for_timeout(700);r=g.evaluate("(()=>{const q=document.querySelector('#foot .bar').getBoundingClientRect(),h=document.querySelector('#world header').getBoundingClientRect();return[q.bottom<=innerHeight,h.top>=0]})()")
        if r!=[True,True]:print('cut off',k,r)
        f=f'tests/out/x.jpg';g.screenshot(path=f,type='jpeg',quality=85);i=Image.open(f).convert('RGB').resize((640,round(640*H/W)));ImageDraw.Draw(i).text((300,30),k,fill='red');im.append(i)
    h=im[0].height;n=math.ceil(len(im)/4);S=Image.new('RGB',(2560,h*n))
    for i,x in enumerate(im):S.paste(x,(i%4*640,i//4*h))
    S.save(f'tests/out/{nm}.jpg',quality=88);print(nm,len(im),'places',er);b.close()
