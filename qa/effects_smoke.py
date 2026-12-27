import sys, os
OUT = sys.argv[1] if len(sys.argv) > 1 else '_qa'; os.makedirs(OUT, exist_ok=True)
# Emergency and side-effect pages: serve the app on :8765, then python3 qa/effects_smoke.py <outdir>
from playwright.sync_api import sync_playwright
U='http://localhost:8765/'; bad=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h,cs in [(390,844,'dark'),(320,700,'light'),(1280,800,'light')]:
        pg=b.new_page(viewport={'width':w,'height':h},color_scheme=cs); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and errs.append(m.text))
        pg.goto(U+'#/learn/emergencies'); pg.wait_for_timeout(400)
        ids=pg.eval_on_selector_all('a.lrem','a=>a.map(x=>x.getAttribute("href"))'); soon=pg.locator('.lrem--soon').count()
        if w==390: print('emergency links',ids,'coming',soon); pg.screenshot(path=OUT+'/emerg-list.png',full_page=True)
        ids=ids+['#/learn/effect/'+k for k in pg.evaluate('Object.keys(PD_LEARN.effects)') if '#/learn/effect/'+k not in ids]  # side-effect pages too
        for href in ids:
            pg.goto(U+href); pg.wait_for_timeout(400)
            ov=pg.evaluate('document.documentElement.scrollWidth-document.documentElement.clientWidth')
            n=pg.locator('.lrcard').count(); links=pg.locator('#lr-drugs a').count(); tb=pg.locator('#lr-contrast table').count()
            if ov>1: bad.append('overflow %s at %d: %d'%(href,w,ov))
            if n<7: bad.append('few cards '+href)
            if w==390:
                print(href,pg.title(),'cards',n,'drug links',links,'contrast',tb,len(pg.inner_text('main')))
                pg.screenshot(path=OUT+'/eff-'+href.split('/')[-1]+'.png',full_page=True)
                pg.click('[data-act="start-eff"]'); pg.wait_for_timeout(300)
                if '#/learn/run' not in pg.url: bad.append('test did not start '+href)
        if w==390:
            pg.goto(U+'#/learn/emergencies'); pg.wait_for_timeout(300); pg.click('[data-act="drill-red"]'); pg.wait_for_timeout(300)
            if '#/learn/run' not in pg.url: bad.append('red set did not start')
            pg.goto(U+'#/learn'); pg.wait_for_timeout(300)
        if errs: bad.append(str(errs[:3]))
        pg.close()
print('PROBLEMS',bad)
