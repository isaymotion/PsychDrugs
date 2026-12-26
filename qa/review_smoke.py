# Draft review page walk. Serve on :8765. python3 qa/review_smoke.py <outdir>
import sys,os
from playwright.sync_api import sync_playwright
OUT=sys.argv[1] if len(sys.argv)>1 else '/tmp/rvqa'; os.makedirs(OUT,exist_ok=True); U='http://localhost:8765/'; errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,s in [(320,'light'),(390,'dark'),(390,'light'),(1280,'light')]:
        pg=b.new_page(viewport={'width':w,'height':844},color_scheme=s); pg.on('pageerror',lambda e:errs.append(str(e))); pg.goto(U+'#/review'); pg.wait_for_timeout(300)
        parts=pg.evaluate("PDReview.parts.map(p=>[p.id,p.items.length,p.see])")
        for i,n,see in [('',0,'')]+parts:
            pg.goto(U+'#/review'+('/'+i if i else '')); pg.wait_for_timeout(80)
            pg.evaluate("document.querySelectorAll('main details').forEach(d=>d.open=true)")
            t=pg.inner_text('main')
            for x in ['undefined','NaN','**','[object','{{']:
                if x in t: errs.append((i,x,t[max(0,t.find(x)-60):t.find(x)+30]))
            if i and pg.locator('.rv__c').count()!=n: errs.append((i,'count'))
            if pg.evaluate("document.documentElement.scrollWidth>innerWidth+1"): errs.append((w,i,'overflow'))
            if see and w==1280: pg.goto(U+see); pg.wait_for_timeout(80); errs+= [('dead',see)] if 'Not here yet' in pg.inner_text('main') else []
        if w==1280: print(sum(x[1] for x in parts),parts)
        pg.close()
    if not parts: # nothing in draft: the page says so and search does not offer it
        pg=b.new_page(); pg.goto(U+'#/review'); pg.wait_for_timeout(300); assert 'Nothing is waiting for review' in pg.inner_text('main')
        pg.goto(U+'#/search/review'); pg.wait_for_timeout(200); assert 'Review drafts' not in pg.inner_text('main')
        b.close(); print('empty queue ok, PROBLEMS',errs); sys.exit(1 if errs else 0)
    c=b.new_context(viewport={'width':390,'height':844},permissions=['clipboard-read','clipboard-write']); pg=c.new_page(); pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('dialog',lambda d:d.accept())
    pg.goto(U+'#/review/'+([x[0] for x in parts if x[0].endswith('-monitoring')]+[parts[0][0]])[0]); pg.wait_for_timeout(300)
    k=pg.locator('.rv__c'); k.nth(0).locator('[data-rv=ok]').click(); k.nth(1).locator('[data-rv=fix]').click(); k.nth(1).locator('textarea').fill('Say monthly')
    pg.screenshot(path=OUT+'/part.png'); print(pg.inner_text('[data-rv-count]')); pg.reload(); pg.wait_for_timeout(300)
    assert k.nth(1).locator('textarea').input_value()=='Say monthly'
    pg.click('[data-rv=copy]'); pg.wait_for_timeout(100); r=pg.evaluate('navigator.clipboard.readText()'); assert '[CHANGE]' in r and 'Say monthly' in r; print(r)
    pg.click('[data-rv=rest]'); assert '1 to change' in pg.inner_text('[data-rv-count]'); 
    pg.goto(U+'#/review'); pg.wait_for_timeout(200); pg.screenshot(path=OUT+'/hub.png')
    sp=[x[0] for x in parts if x[0].endswith('-special')]
    if sp: pg.goto(U+'#/review/'+sp[0]); pg.wait_for_timeout(200); pg.screenshot(path=OUT+'/special.png')
    pg.goto(U+'#/search/review'); pg.wait_for_timeout(200); assert 'Review drafts' in pg.inner_text('main')
    b.close()
print('PROBLEMS',errs)
