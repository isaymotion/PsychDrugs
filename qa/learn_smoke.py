# Learn walk: every pass 1 and 2 screen and flow. Serve the app on :8765 first. python3 qa/learn_smoke.py <outdir>
import sys,os
from playwright.sync_api import sync_playwright
OUT=sys.argv[1] if len(sys.argv)>1 else '/tmp/learnqa'; os.makedirs(OUT,exist_ok=True)
U='http://localhost:8765/'; A='#/learn/class/antipsychotics'; errs=[]
R=['#/learn',A,A+'/essentials',A+'/family',A+'/receptors',A+'/depots',A+'/grid/weight']+[A+'/grid/sp-'+x for x in 'kidney liver older children pregnancy'.split()]+[A+'/monitoring/'+x for x in 'metabolic clozapine heart movement prolactin blood'.split()]+[A+'/interactions',A+'/cases',A+'/names',A+'/mnemonics',A+'/mnemonics/mine',A+'/exam','#/learn/notes','#/learn/notes/cls:antipsychotics','#/learn/notes/drug:clozapine','#/learn/effect/qt','#/learn/emergencies']
def ok(c,m):
    print('ok  ' if c else 'FAIL',m)
    if not c: errs.append(m)
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,scheme in [(320,'light'),(390,'dark'),(820,'light'),(1280,'dark')]:
        pg=b.new_page(viewport={'width':w,'height':844},color_scheme=scheme); pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto(U)
        for r in R:
            pg.evaluate("h=>location.hash=h",r); pg.wait_for_timeout(120)
            if pg.evaluate("document.documentElement.scrollWidth>innerWidth+1"): errs.append(f'overflow {w} {r}')
            if 'Not here yet' in pg.inner_text('main'): errs.append('missing '+r)
            if w==390: pg.screenshot(path=f"{OUT}/{r[8:].replace('/','_').replace(':','-') or 'hub'}.png",full_page=True)
        pg.close()
    pg=b.new_page(viewport={'width':390,'height':844}); pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('dialog',lambda d:d.accept())
    def go(r): pg.goto(U+r); pg.wait_for_timeout(200)
    def answer():
        n=0
        while pg.locator('.lropt').count():
            pg.locator('.lropt').first.click(); pg.click('[data-v="1"]'); pg.click('[data-act="check"]'); pg.click('[data-act="next"]'); pg.wait_for_timeout(60); n+=1
        return n
    go(A+'/monitoring/clozapine'); pg.click('[data-part=monitoring]'); pg.wait_for_timeout(100); ok(answer()==8,'monitoring drill'); ok('results' in pg.inner_text('h1'),'results')
    go(A+'/interactions'); pg.click('[data-part=interactions]'); pg.wait_for_timeout(100); ok(answer()==8,'interactions drill')
    go(A+'/cases'); pg.click('[data-n="99"]'); pg.wait_for_timeout(100); pg.screenshot(path=OUT+'/run_case.png'); ok(answer()==12,'12 cases')
    for m in ['generic','brand','group']:
        go(A+'/names'); pg.click(f'[data-mode={m}]'); pg.wait_for_timeout(100); print('  ',pg.inner_text('.lrstem')); ok(answer()>=6,'names '+m)
    go(A+'/mnemonics'); pg.locator('[data-act=reveal-all]').first.click(); ok(pg.locator('.lrhide.is-open').count()==5,'show all')
    pg.fill('#lr-mt','<b>x</b>'); pg.fill('#lr-mx','my line'); pg.click('[data-act=mine-add]'); ok('my line' in pg.inner_text('main') and '<b>x</b>' in pg.inner_text('main'),'own mnemonic, escaped')
    go('#/learn/notes/cls:antipsychotics'); pg.fill('#lr-note','ANC weekly </textarea><img src=x onerror=alert(1)>'); pg.click('[data-act=note-save]'); pg.reload(); pg.wait_for_timeout(200); ok(pg.input_value('#lr-note').startswith('ANC weekly </textarea>'),'note saved and escaped')
    pg.fill('#lr-cq','Fever cut-off?'); pg.fill('#lr-ca','38.5'); pg.click('[data-act=card-add]'); ok('Fever cut-off?' in pg.inner_text('main'),'card added')
    go('#/learn'); print('  ',pg.inner_text('.lrtoday').replace('\n',' | ')); pg.click('[data-act=mixed]'); pg.wait_for_timeout(100); seen=False
    while '#/learn/run' in pg.url:
        if pg.locator('[data-act=flip]').count():
            seen|='Fever cut-off?' in pg.inner_text('main'); pg.click('[data-act=flip]'); pg.click('[data-g="3"]')
        elif pg.locator('.lropt').count(): pg.locator('.lropt').first.click(); pg.click('[data-v="0"]'); pg.click('[data-act="check"]'); pg.click('[data-act="next"]')
        pg.wait_for_timeout(80)
    ok(seen,'own card in Mixed 10')
    go(A+'/exam'); pg.click('[data-act=exam]'); pg.wait_for_timeout(100); ok('of 20' in pg.inner_text('main').lower(),'exam has 20')
    for i in range(19):
        pg.locator('.lropt').nth(i%4).click()
        if i==2: pg.click('[data-act=ex-flag]')
        if i==4: pg.screenshot(path=OUT+'/exam_run.png')
        pg.locator('[data-act=ex-go]').last.click(); pg.wait_for_timeout(30)
    pg.locator('.btn[data-act=ex-review]').click(); t=pg.inner_text('main'); ok('19 of 20 answered, 1 flagged' in t,'review counts'); pg.screenshot(path=OUT+'/exam_review.png')
    pg.click('[data-act=ex-end]'); pg.wait_for_timeout(200); pg.screenshot(path=OUT+'/exam_results.png',full_page=True); ok(pg.locator('.lrans').count()==20,'20 answers'); ok('Blank' in pg.inner_text('main'),'blank shown')
    go(A+'/exam'); pg.click('[data-act=exam]'); pg.wait_for_timeout(100); pg.evaluate("()=>{const n=Date.now;Date.now=()=>n()+21*60000}"); pg.wait_for_timeout(900); ok('Time ran out' in pg.inner_text('main'),'timer ends exam')
    go('#/drugs/d/clozapine'); ok(pg.locator('a[href="#/learn/notes/drug:clozapine"]').count()==1,'note link on drug page')
    b.close()
print('PROBLEMS',errs)
