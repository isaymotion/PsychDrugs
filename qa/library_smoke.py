# Library walk: every page at 4 sizes, every internal link, the drawings, print. Serve on :8765. python3 qa/library_smoke.py <outdir>
import sys,os
from playwright.sync_api import sync_playwright
OUT=sys.argv[1] if len(sys.argv)>1 else '/tmp/libqa'; os.makedirs(OUT,exist_ok=True); U='http://localhost:8765/'; errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':390,'height':844},color_scheme='dark'); pg.on('pageerror',lambda e:errs.append(str(e))); pg.goto(U); pg.wait_for_timeout(300)
    seen=set(); todo=['#/library']
    while todo:
        h=todo.pop(0)
        if h in seen: continue
        seen.add(h); pg.evaluate("h=>location.hash=h",h); pg.wait_for_timeout(35)
        t=pg.inner_text('main')
        if 'Not here yet' in t or 'undefined' in t or 'NaN' in t or '**' in t: errs.append('bad page '+h)
        if h.startswith('#/library'):
            for x in pg.eval_on_selector_all('main a[href^="#/"]','a=>a.map(x=>x.getAttribute("href"))'):
                if x.startswith('#/library') or x.startswith('#/drugs/d/'): todo.append(x)
    lib=sorted(x for x in seen if x.startswith('#/library')); print(len(seen),'pages,',len(lib),'in the library'); pg.close()
    for w,s in [(320,'light'),(390,'light'),(820,'dark'),(1280,'light')]:
        pg=b.new_page(viewport={'width':w,'height':844},color_scheme=s); pg.on('pageerror',lambda e:errs.append(str(e))); pg.goto(U)
        for h in lib:
            pg.evaluate("h=>location.hash=h",h); pg.wait_for_timeout(35)
            if pg.evaluate("document.documentElement.scrollWidth>innerWidth+1"): errs.append(f'overflow {w} {h}')
            if w==390: pg.wait_for_timeout(120); pg.screenshot(path=OUT+'/'+(h[10:].replace('/','_') or 'hub')+'.png',full_page=True)
        pg.close()
    pg=b.new_page(viewport={'width':390,'height':844}); pg.on('pageerror',lambda e:errs.append(str(e)))
    def go(h): pg.goto(U+h); pg.wait_for_timeout(200)
    go('#/library/diagrams/spectrum'); pg.click('[data-dia-set="v:-1"]'); assert 'Inverse agonist' in pg.inner_text('.dia__big'); pg.locator('input[type=range]').fill('0'); assert 'Neutral antagonist' in pg.inner_text('.dia__big')
    go('#/library/diagrams/occupancy'); pg.locator('input[type=range]').fill('80'); assert 'EPS' in pg.inner_text('.dia__big'); pg.click('[data-dia-set="target:sert"]'); assert 'Usual minimum dose' in pg.inner_text('.dia__big')
    go('#/library/diagrams/pathways'); pg.click('[data-dia-set="state:block"]'); pg.locator('.dia__pathbtn').nth(3).click(); assert 'Prolactin rises' in pg.inner_text('.dia__read'); pg.screenshot(path=OUT+'/dia_path.png',full_page=True)
    go('#/library/diagrams/ring'); pg.select_option('[data-dia-sel=vs]','ziprasidone'); assert 'QTc' in pg.inner_text('.dia__read') and '#/library/diagrams/ring/antipsychotics,olanzapine,ziprasidone' in pg.url; pg.screenshot(path=OUT+'/dia_ring.png',full_page=True); pg.select_option('[data-dia-sel=cls]','antidepressants'); pg.reload(); pg.wait_for_timeout(200); assert pg.locator('.dia-cell').count()>=24
    go('#/library/cheat/antipsychotics'); pg.pdf(path=OUT+'/cheat.pdf',format='A4'); go('#/library/monitoring/lithium'); pg.pdf(path=OUT+'/mon.pdf',format='A4')
    go('#/search/orexin'); assert 'Orexin receptors' in pg.inner_text('main')
    b.close()
print('PROBLEMS',errs)
