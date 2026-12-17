import sys, os
OUT = sys.argv[1] if len(sys.argv) > 1 else '_qa'
os.makedirs(OUT, exist_ok=True)
# Smoke test: serve the app on :8765 first (cd PsychDrugs && python3 -m http.server 8765 &), then: python3 qa/smoke.py _qa
from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':390,'height':844})
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and errs.append(m.text))
    for h in ['#/','#/drugs','#/drugs/d/clozapine','#/drugs/d/lithium','#/drugs/compare/olanzapine,aripiprazole,lurasidone','#/drugs/deck','#/drugs/monitor','#/sources','#/search/sertraline','#/ph']:
        pg.goto('http://localhost:8765/'+h); pg.wait_for_timeout(400)
        print(h, pg.title(), len(pg.inner_text('main')))
    pg.goto('http://localhost:8765/#/drugs/deck'); pg.wait_for_timeout(300); pg.click('#deck-show'); pg.click('[data-g="3"]'); print('deck ok', pg.inner_text('.dq__n'))
    pg.goto('http://localhost:8765/#/drugs/d/clozapine'); pg.wait_for_timeout(300); pg.screenshot(path=os.path.join(OUT,'s_drug.png'),full_page=False)
    pg.goto('http://localhost:8765/#/'); pg.wait_for_timeout(300); pg.screenshot(path=os.path.join(OUT,'s_home.png'))
    pg.goto('http://localhost:8765/#/drugs'); pg.wait_for_timeout(300); pg.screenshot(path=os.path.join(OUT,'s_list.png'))
    pg.goto('http://localhost:8765/#/ph'); pg.wait_for_timeout(300); pg.screenshot(path=os.path.join(OUT,'s_ph.png'))
    pg.click('[data-ph="mapmh"]'); pg.wait_for_timeout(200); print('ph mapmh rows', pg.locator('.phtab tbody tr').count())
    pg.goto('http://localhost:8765/#/drugs'); pg.wait_for_timeout(300); pg.click('[data-ph="pnf"]'); pg.wait_for_timeout(200); print('pnf chip rows', pg.locator('.drows li').count()); pg.click('#dclear'); pg.wait_for_timeout(200)
    b.close()
print('errors',errs)
