# Study guide walk. Serve on :8765. python3 qa/guide_smoke.py <class> <outdir>
import sys,os
from playwright.sync_api import sync_playwright
ID=sys.argv[1]; OUT=sys.argv[2]; os.makedirs(OUT,exist_ok=True); U='http://localhost:8765/'; G=U+'#/learn/class/'+ID+'/guide'; errs=[]
def ok(c,m):
    print('ok  ' if c else 'FAIL',m)
    if not c: errs.append(m)
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h,s in [(320,700,'light'),(390,844,'light'),(390,844,'dark'),(820,1180,'light'),(1195,747,'light'),(1440,900,'dark')]:
        pg=b.new_page(viewport={'width':w,'height':h},color_scheme=s); pg.on('pageerror',lambda e:errs.append(str(e))); pg.goto(G); pg.wait_for_timeout(400)
        pg.evaluate("document.querySelectorAll('.gprof,.gcase,.gsrc').forEach(d=>d.open=true)"); t=pg.inner_text('main')
        for x in ['undefined','NaN','**','[object','[[','](#','{{']: ok(x not in t,f'{w} no {x}') if x in t else None
        ok(not pg.evaluate("document.documentElement.scrollWidth>innerWidth+1"),f'{w} no sideways scroll')
        side=pg.locator('.jumpnav--side').is_visible(); bar=pg.locator('.gread .jump').is_visible(); ok(side!=bar and side==(w>=1195),f'{w} one section list, side={side}')
        pg.evaluate("document.querySelectorAll('.gprof,.gcase,.gsrc').forEach(d=>d.open=false)"); pg.evaluate("scrollTo(0,0)"); pg.wait_for_timeout(100); pg.screenshot(path=f'{OUT}/top_{w}_{s}.png')
        if w==390 and s=='light':
            try: pg.screenshot(path=OUT+'/full.png',full_page=True,timeout=20000)
            except Exception: print('note full-page picture skipped (page too tall)')
            pg.evaluate("scrollTo(0,0)"); pg.wait_for_timeout(400)
        if not side:
            pg.click('.jump summary'); pg.locator('.jump a').nth(14).click()
        else: pg.locator('.jumpnav--side a').nth(14).click()
        pg.wait_for_timeout(300); r=pg.evaluate("()=>{const s=document.querySelectorAll('.gsec')[14].querySelector('h3').getBoundingClientRect(),t=document.querySelector('.topbar').getBoundingClientRect(),j=document.querySelector('.gread .jump').getBoundingClientRect();return [s.top,Math.max(t.bottom,j.height&&j.bottom>0?j.bottom:0),innerHeight]}")
        ok(r[0]>=r[1]-1 and r[0]<r[2]/2,f'{w} jump lands with heading visible {r}'); ok(pg.inner_text('[data-g-at]').startswith('15') or side,f'{w} position says 15'); pg.screenshot(path=f'{OUT}/sec_{w}_{s}.png'); pg.close()
    pg=b.new_page(viewport={'width':390,'height':844}); pg.on('pageerror',lambda e:errs.append(str(e))); pg.goto(U+'#/learn/class/'+ID); pg.wait_for_timeout(300); pg.screenshot(path=OUT+'/class.png'); pg.click('main a[href$="/guide"]'); pg.wait_for_timeout(200)
    pg.locator('.gdone input').first.check(); pg.click('.jump summary'); pg.locator('.jump a').nth(5).click(); pg.wait_for_timeout(300); pg.go_back(); pg.wait_for_timeout(300); ok(pg.url.endswith('/'+ID),'one back press leaves the guide'); ok('1 of' in pg.inner_text('.lrprog'),'read count on the class page')
    pg.goto(G); pg.reload(); pg.wait_for_timeout(300); ok(pg.locator('.gcont').count()==1,'continue button'); 
    links=set(pg.eval_on_selector_all('.guide a[href^="#/"]','a=>a.map(x=>x.getAttribute("href"))')); ids=pg.evaluate("[...document.querySelectorAll('.gsec')].map(s=>s.dataset.id)"); last=ids[-1]
    for h in links:
        if '/guide/' in h: continue
        pg.evaluate("h=>location.hash=h",h); pg.wait_for_timeout(25)
        if 'Not here yet' in pg.inner_text('main'): errs.append('dead '+h)
    pg.goto(U+'#/'); pg.goto(G+'/'+last); pg.wait_for_timeout(400); ok(pg.evaluate("i=>document.getElementById('g-'+i).getBoundingClientRect().top<500",last),'deep link')
    pg.evaluate("document.querySelectorAll('.gsec')[10].scrollIntoView()"); pg.wait_for_timeout(300); pg.mouse.wheel(0,-600); pg.wait_for_timeout(100); pg.mouse.wheel(0,400); pg.wait_for_timeout(500); ok(pg.evaluate("document.querySelector('.gread .jump').getBoundingClientRect().bottom<=document.querySelector('.topbar').getBoundingClientRect().bottom+2"),'bar hides on scroll down')
    pg.goto(U+'#/search/supersensitivity'); pg.goto(U+'#/search/oculogyric'); pg.wait_for_timeout(300); ok('guide' in pg.inner_text('main').lower(),'search finds guide text')
    pg.close(); pg=b.new_page(viewport={'width':1440,'height':900}); pg.goto(G); pg.wait_for_timeout(300); pg.click('#textSizeBtn'); pg.locator('input[name=secNav][value=bar]').check(force=True); pg.reload(); pg.wait_for_timeout(300); ok(pg.locator('.gread .jump').is_visible() and not pg.locator('.jumpnav--side').is_visible(),'Aa choice kept')
    b.close()
print('PROBLEMS',errs)
