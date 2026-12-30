# without scripts, and the first visit with the opening film
import sys
from playwright.sync_api import sync_playwright as P
B=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:4350'
with P() as p:
    b=p.chromium.launch(channel='msedge',args=['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu']);g=b.new_context(java_script_enabled=False,viewport={'width':1200,'height':900}).new_page()
    for u in('/','/systems','/systems/tech-engineering','/contact'):g.goto(B+u);print(u,g.is_visible('#page h1'),g.is_visible('#world'));g.screenshot(path='tests/out/nojs'+u.replace('/','-')+'.jpg',type='jpeg',quality=80,full_page=True)
    g=b.new_context(viewport={'width':1600,'height':900}).new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(B+'/');g.wait_for_function("document.querySelector('#open').classList.contains('ready')",timeout=40000);g.wait_for_timeout(900);g.screenshot(path='tests/out/opening.jpg',type='jpeg',quality=80);g.click('#gi');g.wait_for_function("document.querySelector('#wel').classList.contains('on')",timeout=60000);g.wait_for_timeout(800);g.screenshot(path='tests/out/welcome.jpg',type='jpeg',quality=80);print('first visit ok',er)
    g=b.new_page();r=g.goto(B+'/nothing');g.wait_for_timeout(1500);print('404 page',r.status,g.is_visible('#page h1'),g.inner_text('#page h1'));b.close()
