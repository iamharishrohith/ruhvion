# the welcome page: python tests/arrive.py pc|ph sky [base]  (pictures tests/out/a-*.jpg)
import sys,time
from playwright.sync_api import sync_playwright as P
T=25000;n,sky=sys.argv[1:3];B=sys.argv[3] if len(sys.argv)>3 else 'http://127.0.0.1:4350';o=dict(pc=dict(viewport={'width':1600,'height':900}),ph=dict(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=2))[n]
with P() as p:
    b=p.chromium.launch(channel='msedge',args=['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu']);c=b.new_context(**o);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:400]));g.on('console',lambda m:er.append(m.text[:400]) if m.type in('error','warning') else None)
    first='first' in sys.argv
    if not first:c.add_init_script("localStorage.been='1'")
    sh=lambda k:g.screenshot(path=f'tests/out/a-{n}-{sky}-{k}.jpg',type='jpeg',quality=88)
    g.goto(f'{B}/?sky={sky}');g.wait_for_function("document.querySelector('#open').classList.contains('on')&&document.querySelector('#load').classList.contains('off')",timeout=T)
    if first:
        for i in range(12):g.wait_for_function('v=>J.arr.plan>=v',arg=i*.083+.03);sh(f'draw{i}')
    g.wait_for_function("document.querySelector('#open').classList.contains('ready')");g.wait_for_timeout(1400);sh('land');g.wait_for_timeout(2500);sh('land2')
    fps=g.evaluate("new Promise(r=>{let n=0,t=performance.now();(function f(){n++;performance.now()-t>1500?r(Math.round(n/1.5)):requestAnimationFrame(f)})()})")
    if 'still' not in sys.argv:
        g.mouse.move(800 if n=='pc' else 200,500)
        for i in range(9):
            for _ in range(3):g.mouse.wheel(0,110);g.wait_for_timeout(110)
            sh(f'w{i}')
            if g.evaluate("!J.arr.on"):break
        g.wait_for_function("!J.s.busy",timeout=20000);g.wait_for_timeout(1500);sh('in');print('inside',g.evaluate("[J.s.place,J.s.stop]"),'header hidden',g.evaluate("document.querySelector('#world header').classList.contains('hid')"))
        g.evaluate("J.wel(false)");g.wait_for_timeout(300);g.mouse.wheel(0,-200);g.wait_for_timeout(1200);sh('back');g.wait_for_function("J.arr.on&&J.arr.p===0",timeout=20000);g.wait_for_timeout(700);sh('back2');g.wait_for_function("document.querySelector('#open').classList.contains('ready')");g.click('#gi');g.wait_for_function("!J.s.busy",timeout=25000);print('button',g.evaluate("J.s.place"))
    print(n,sky,'fps',fps,er);b.close()
