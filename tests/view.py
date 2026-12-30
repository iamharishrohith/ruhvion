# the 3D view: direct addresses, menu, doors, Back, enquiry
import sys
from playwright.sync_api import sync_playwright as P
n=sys.argv[1];B=sys.argv[2] if len(sys.argv)>2 else 'http://127.0.0.1:4350';o=dict(pc=dict(viewport={'width':1600,'height':900}),ph=dict(viewport={'width':390,'height':844},has_touch=True,is_mobile=True))[n]
A={'/services':'board','/about':'about','/work':'updates','/people':'people','/products':'products','/holdings':'holdings','/systems/software-engineering':'tech2','/growth/designing':'media2','/legal/privacy':'security1','/security/report':'security3','/contact':'enquire'}
with P() as p:
    b=p.chromium.launch(channel='msedge',args=['--use-angle=d3d11','--ignore-gpu-blocklist','--enable-gpu']);c=b.new_context(**o);c.add_init_script("localStorage.been='1'");g=c.new_page();er=[];bad=[]
    g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' else None);g.on('response',lambda r:er.append(f'{r.status} {r.url}') if r.status>=400 else None)
    at=lambda k:g.wait_for_function("k=>window.J&&J.ru&&!J.s.busy&&(J.s.stop||J.s.place)===k",arg=k,timeout=25000)
    path=lambda:g.evaluate("location.pathname")
    for u,k in A.items():
        try:
            g.goto(B+u);at(k)
            if path()!=u:bad.append((u,path()))
        except Exception as e:bad.append((u,g.evaluate("window.J?J.s:document.documentElement.className"),str(e)[:80]))
        if k in('people','tech2'):g.wait_for_timeout(700);g.screenshot(path=f'tests/out/{n}-{k}.jpg',type='jpeg',quality=85)
    g.goto(B+'/');g.wait_for_function("window.J&&J.arr&&J.arr.on",timeout=60000);g.evaluate("J.skip()");at('hall');g.wait_for_timeout(3500);g.screenshot(path=f'tests/out/{n}-hall.jpg',type='jpeg',quality=85);print('title',g.title())
    for k,u in(('tech','/systems'),('media','/growth'),('holdings','/holdings'),('security','/security'),('enquire','/contact')):
        g.click('#bm');g.click(f'.mains [data-go={k}]');at(k);bad+=[] if path()==u else [(k,path())]
    # header: the drone flies there, and it is not part of the scrolling
    for k,u in(('about','/about'),('products','/products'),('security','/security')):g.click(f'header nav [data-go={k}]');at(k);g.wait_for_timeout(1000);g.screenshot(path=f'tests/out/{n}-h-{k}.jpg',type='jpeg',quality=85);bad+=[] if path()==u and g.get_attribute(f'header nav [data-go={k}]','aria-current')=='page' else [('header',k)]
    hid=lambda:g.evaluate("document.querySelector('#world header').classList.contains('hid')")
    g.click('header .brand');at('hall');g.mouse.move(300,500);a0=hid();g.mouse.wheel(0,300);g.wait_for_timeout(300);a1=hid();g.wait_for_function("!document.querySelector('#world header').classList.contains('hid')",timeout=19000);g.wait_for_function("!J.s.busy",timeout=20000);g.mouse.wheel(0,200);g.wait_for_timeout(300);a2=hid();g.mouse.move(300,30);g.wait_for_timeout(500);print('header hidden: start',a0,'scrolling',a1,'back after rest, then scrolling',a2,'pointer at top',hid());g.wait_for_function("!J.s.busy",timeout=20000);g.wait_for_timeout(2500);g.evaluate("J.go('hall')");g.wait_for_function("!J.s.busy&&!J.s.stop",timeout=20000);vis=[]
    for i in range(7):g.keyboard.press('ArrowDown');g.wait_for_timeout(60);g.wait_for_function("v=>!J.s.busy&&J.s.stop&&J.s.stop!==v",arg=vis[-1] if vis else '',timeout=30000);vis.append(g.evaluate("J.s.stop"))
    print('scroll order',vis);g.mouse.move(300,30);g.go_back();g.wait_for_timeout(300);g.wait_for_function("!J.s.busy");g.click('#bm');g.click('.mains [data-go=holdings]');at('holdings');g.click('#bm');g.click('.mains [data-go=security]');at('security');g.click('#bm');g.click('.mains [data-go=enquire]');at('enquire')
    print('title',g.title());g.go_back();at('security');g.go_back();at('holdings');g.go_forward();at('security');bad+=[] if path()=='/security' else [('back',path())];g.reload();at('security')
    # enquiry, end to end. nothing can be sent: the server part has no mail settings
    g.goto(B+'/contact');at('enquire');eq='#card'
    g.evaluate("document.querySelector('#card [data-k],#card .ch button,#card .pick button').click()");print('step',g.inner_text('#card')[:140].replace('\n',' / '))
    for i in range(3):
        q=g.query_selector('#card input[name=name]')
        if q:break
        x=g.query_selector('#card .pick button');x and g.evaluate("document.querySelector('#card .pick button').click()")
        g.wait_for_timeout(150)
        if not g.query_selector('#card input[name=name]') and g.query_selector('#card .b.p'):g.evaluate("[...document.querySelectorAll('#card .b.p')].at(-1).click()")
        g.wait_for_timeout(250)
    g.click('#card form .b.p');g.wait_for_timeout(200);print('empty form:',g.eval_on_selector_all('#card [aria-invalid=true]','e=>e.map(x=>x.name)'))
    g.fill('#card [name=name]','Test Person');g.fill('#card [name=email]','test@example.com');g.click('#card form .b.p');g.wait_for_timeout(300);n0=len(er);g.click('#card [data-send]');g.wait_for_selector('#card [data-again]',timeout=9000);g.wait_for_timeout(500);print('end:',g.inner_text('#card').replace('\n',' / '));g.screenshot(path=f'tests/out/{n}-sent.jpg',type='jpeg',quality=85)
    print('while sending (503 expected):',er[n0:]);er=er[:n0]
    # to the text pages and back
    g.evaluate("sessionStorage.clear()");g.goto(B+'/services');at('board');g.click('#bm');g.click('#ma');g.click('#pt');g.wait_for_selector('#page h1');g.wait_for_timeout(300);print('text page:',g.inner_text('#page h1'),'| 3D hidden:',not g.is_visible('#world'),'| overflow',g.evaluate("document.documentElement.scrollWidth-innerWidth"));g.screenshot(path=f'tests/out/{n}-plain.jpg',type='jpeg',quality=85)
    g.goto(B+'/contact?about=tech2');g.wait_for_selector('#page .eq h2');g.screenshot(path=f'tests/out/{n}-plain-enq.jpg',type='jpeg',quality=85);print('text enquiry:',g.inner_text('#page .eq')[:160].replace('\n',' / '));g.click('text=Show the 3D building');at('enquire')
    print(n,'WRONG',bad,'ERRORS',er);b.close()
