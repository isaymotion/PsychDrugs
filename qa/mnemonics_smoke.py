# Mnemonics walk. Serve on :8765. python3 qa/mnemonics_smoke.py <outdir>
import sys,os
from playwright.sync_api import sync_playwright
OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True); U='http://localhost:8765/'; M=U+'#/learn/mnemonics'; errs=[]
def ok(c,m):
    print('ok  ' if c else 'FAIL',m)
    if not c: errs.append(m)
def clean(pg,tag):
    t=pg.inner_text('main')
    for x in ['undefined','NaN','[object','[[','{{','\u2014']: ok(x not in t,f'{tag} no {x!r}')
    ok(not pg.evaluate("document.documentElement.scrollWidth>innerWidth+1"),f'{tag} no sideways scroll')
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h,s in [(320,700,'light'),(390,844,'light'),(390,844,'dark'),(820,1180,'light'),(1280,800,'light')]:
        pg=b.new_page(viewport={'width':w,'height':h},color_scheme=s); pg.on('pageerror',lambda e:errs.append(str(e)))
        for r in ['','/topic','/drug','/class/antipsychotics','/class/across','/topic/emergency','/drug/clozapine','/starred','/mine']:
            pg.goto(M+r); pg.wait_for_timeout(250); clean(pg,f'{w}{s[0]} {r or "/"}')
            if w in (390,1280) and r in ('','/class/antipsychotics','/drug/clozapine'): pg.screenshot(path=f'{OUT}/mn_{w}_{s}_{(r or "home").strip("/").replace("/","_")}.png',full_page=(r!=''))
        pg.close()
    pg=b.new_page(viewport={'width':390,'height':844}); pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('dialog',lambda d:d.accept())
    pg.goto(M); pg.wait_for_timeout(300)
    n=pg.evaluate("PDLearn.mnCount()"); ok(n>=60,f'{n} mnemonics'); ok(str(n) in pg.inner_text('.page__head'),'count in the heading')
    ids=pg.evaluate("(()=>{const a=[];Object.values(PD_LEARN.classes).forEach(c=>c.mnemonics.items.forEach(m=>a.push(m.id)));PD_MNEM.items.forEach(m=>a.push(m.id));return a})()")
    ok(len(ids)==len(set(ids)),'ids unique')
    rows=pg.locator('#mn-browse a.lrrow').count(); n_les=pg.evaluate("Object.values(PD_LEARN.classes).filter(c=>c.mnemonics&&c.status==='reviewed').length"); ok(rows==n_les+1,f'by class: {rows} rows ({n_les} lessons + across)')
    # search
    pg.fill('#mn-q','clozapine'); pg.wait_for_timeout(150); vis=pg.locator('#mn-hits .mn:not([hidden])').count(); ok(vis>=3,f'search clozapine: {vis}'); ok(pg.locator('#mn-browse').is_hidden(),'rows hidden while searching'); pg.screenshot(path=OUT+'/mn_search.png')
    pg.fill('#mn-q','zzzz'); pg.wait_for_timeout(100); ok('Nothing found' in pg.inner_text('#mn-n'),'empty search says so')
    pg.fill('#mn-q',''); pg.wait_for_timeout(100); ok(pg.locator('#mn-browse').is_visible(),'rows back')
    # every single page opens
    bad=[i for i in ids if not pg.evaluate("(i)=>{location.hash='#/learn/mnemonics/one/'+i;return 1}",i) or pg.wait_for_timeout(15) or pg.locator('main .mn').count()!=1]
    ok(not bad,f'every mnemonic has its page ({bad[:3]})')
    # card: blanks, show all, star, fact
    pg.goto(M+'/class/antipsychotics'); pg.wait_for_timeout(300); c=pg.locator('main .mn').first
    ok(c.locator('.lrhide.is-open').count()==0,'blanks start hidden'); c.locator('.lrhide').first.click(); ok(c.locator('.lrhide.is-open').count()==1,'one blank opens at a time')
    c.locator('[data-act=reveal-all]').click(); ok(c.locator('.lrhide:not(.is-open)').count()==0,'show all')
    ok(c.locator('.lrk').inner_text().lower().startswith(('written for psychdrugs','classic')),'origin tag'); c.locator('summary').click(); ok(c.locator('details a[href^="#/drugs/d/"]').count()>=1,'fact box links drug pages')
    c.locator('.mnstar').click(); ok(c.locator('.mnstar').get_attribute('aria-pressed')=='true','star on'); pg.goto(M+'/starred'); pg.wait_for_timeout(200); ok(pg.locator('main .mn').count()==1,'starred list has it'); pg.reload(); pg.wait_for_timeout(300); ok(pg.locator('main .mn').count()==1,'star survives reload')
    # classic shows its source
    pg.goto(M+'/topic/symptoms'); pg.wait_for_timeout(200); c=pg.locator('main .mn').first; ok('classic' in c.locator('.lrk').inner_text().lower(),'classic tag'); c.locator('summary').click(); ok(c.locator('details a[target=_blank]').count()>=1,'classic links its source')
    # own mnemonic on a drug
    pg.goto(M+'/drug/lithium'); pg.wait_for_timeout(200); pg.fill('#lr-mt','My lithium hook'); pg.fill('#lr-mx','Test words'); pg.click('[data-act=mine-add]'); pg.wait_for_timeout(200); ok('My lithium hook' in pg.inner_text('main'),'own mnemonic saved on the drug'); pg.goto(M+'/mine'); pg.wait_for_timeout(200); ok('My lithium hook' in pg.inner_text('main') and 'lithium' in pg.inner_text('main .lrlabel').lower(),'listed under Mine'); pg.screenshot(path=OUT+'/mn_mine.png',full_page=True)
    pg.click('[data-act=mine-del]'); pg.wait_for_timeout(200); ok('My lithium hook' not in pg.inner_text('main'),'deleted')
    # practice both ways
    for d in ['a','b']:
        pg.goto(M+'/class/mood-stabilizers'); pg.wait_for_timeout(200); pg.click(f'[data-act=mn-run][data-dir={d}]'); pg.wait_for_timeout(300); ok('/learn/run' in pg.url,f'practice {d} starts'); k=0
        for i in range(12):
            if '/learn/results' in pg.url: break
            clean(pg,f'practice {d} front') if i==0 else None
            if i==0:
                ok(pg.locator('.mn .lrhide').count()>=2,'front has blanks'); pg.locator('.mn .lrhide').first.click(); ok(pg.locator('.mn .lrhide.is-open').count()==1,'one part at a time'); pg.screenshot(path=f'{OUT}/mn_run_{d}_front.png')
            pg.click('[data-act=flip]'); pg.wait_for_timeout(80)
            if i==0: ok(pg.locator('a[href^="#/learn/mnemonics/one/"]').count()==1,'answer links the mnemonic'); pg.screenshot(path=f'{OUT}/mn_run_{d}_back.png')
            pg.locator('[data-act=rate][data-g="1"]' if i==0 else '[data-act=rate][data-g="3"]').click(); pg.wait_for_timeout(120); k+=1
        ok(k==10 and '/learn/results' in pg.url,f'practice {d}: 10 cards then results ({k})')
    w=pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('pd:v1:learnWeak')||'{}')).filter(k=>k.indexOf('mn:')===0).length"); ok(w==2,f'missed ones are weak spots ({w})')
    pg.goto(U+'#/learn'); pg.wait_for_timeout(300); ok(pg.locator('main a[href="#/learn/mnemonics"]').count()==1,'Learn links Mnemonics'); ok(pg.locator('[data-act=mixed]').count()>=1,'Mixed 10 offered'); pg.locator('[data-act=mixed]').first.click(); pg.wait_for_timeout(300); ok('/learn/run' in pg.url,'Mixed 10 runs with mnemonic cards')
    # hooks elsewhere
    pg.goto(U+'#/drugs/d/clozapine'); pg.wait_for_timeout(300); ok(pg.locator('.dhook a[href^="#/learn/mnemonics/one/"]').count()>=1,'drug page memory hook'); ok(pg.locator('.dacts a[href="#/learn/mnemonics/drug/clozapine"]').count()==1,'drug page Mnemonics button'); clean(pg,'drug page'); pg.screenshot(path=OUT+'/mn_drug_hook.png')
    lib=pg.evaluate("(PD_MNEM.items.find(m=>m.lib)||{}).lib"); 
    if lib:
        kind,i=lib[0].split(':'); pg.goto(U+'#/library/'+('nt' if kind=='nt' else 'targets')+'/'+i); pg.wait_for_timeout(300); ok(pg.locator('main a[href^="#/learn/mnemonics/one/"]').count()>=1,'Library page memory hook'); clean(pg,'library page')
    pg.goto(U+'#/learn/class/tca-maoi'); pg.wait_for_timeout(300); ok(pg.locator('a.lrtile[href$="/mnemonics"]').count()==1,'class tile'); pg.locator('a.lrtile[href$="/mnemonics"]').click(); pg.wait_for_timeout(300); ok(pg.locator('main .mn').count()>=10,'class tile lists old and new'); ok(pg.locator('#lr-mt').count()==1,'add my own on the class list')
    pg.goto(U+'#/learn/class/tca-maoi/guide/mnemonics'); pg.wait_for_timeout(500); ok(pg.locator('main a[href="#/learn/mnemonics/class/tca-maoi"]').count()>=1,'guide section links practice'); clean(pg,'guide section')
    ok(pg.locator('#sidenav a[href="#/learn/mnemonics"]').count()==1,'menu entry')
    hits=pg.evaluate("(()=>{try{return PDLearn.index().filter(x=>x.kind==='Mnemonic').length}catch(e){return -1}})()"); ok(hits==n,f'search index has every mnemonic ({hits})')
    pg.goto(M+'/one/nope'); pg.wait_for_timeout(150); ok('Not here yet' in pg.inner_text('main'),'unknown id handled')
    b.close()
print('\nFAILED: '+str(len(errs)) if errs else '\nall ok')
for e in errs: print(' -',e)
sys.exit(1 if errs else 0)
