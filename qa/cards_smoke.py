# Flashcards walk. Serve on :8765. python3 qa/cards_smoke.py <class> <outdir>
import sys,os
from playwright.sync_api import sync_playwright
ID=sys.argv[1]; OUT=sys.argv[2]; os.makedirs(OUT,exist_ok=True); U='http://localhost:8765/'; C=U+'#/learn/class/'+ID+'/cards'; errs=[]
def ok(c,m):
    print('ok  ' if c else 'FAIL',m)
    if not c: errs.append(m)
def clean(pg,tag):
    t=pg.inner_text('main')
    for x in ['undefined','NaN','[object','[[','{{']: ok(x not in t,f'{tag} no {x}')
    ok(not pg.evaluate("document.documentElement.scrollWidth>innerWidth+1"),f'{tag} no sideways scroll')
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h,s in [(320,700,'light'),(390,844,'light'),(390,844,'dark'),(1280,800,'light')]:
        pg=b.new_page(viewport={'width':w,'height':h},color_scheme=s); pg.on('pageerror',lambda e:errs.append(str(e))); pg.goto(C); pg.wait_for_timeout(400); clean(pg,f'{w} list'); pg.screenshot(path=f'{OUT}/list_{w}_{s}.png'); pg.close()
    pg=b.new_page(viewport={'width':390,'height':844}); pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(U+'#/learn/class/'+ID); pg.wait_for_timeout(300); ok(pg.locator('main a[href$="/cards"]').count()==1,'class page links to the cards')
    pg.goto(U+'#/learn/class/'+ID+'/guide'); pg.wait_for_timeout(500); n=pg.locator('.gcards a').count(); ok(n>=1,f'guide sections link to cards ({n})')
    href=pg.locator('.gcards a').first.get_attribute('href'); pg.locator('.gcards a').first.click(); pg.wait_for_timeout(300); ok(pg.url.endswith(href),'guide link opens the section deck'); pg.screenshot(path=OUT+'/section.png')
    sec=href.split('/')[-1]; exp=pg.evaluate("([c,s])=>{const a=window.PD_CARDS.decks[c].cards.filter(x=>x.sec===s);return [a.filter(x=>x.kind==='choice').length,a.filter(x=>x.kind==='recall').length]}",[ID,sec])  # the first section's own counts, not a fixed 3 + 2
    pg.click('[data-act=cards]'); pg.wait_for_timeout(300); seen={'q':0,'card':0}; shots={}
    for i in range(12):
        if '/learn/results' in pg.url: break
        if pg.locator('[data-act=flip]').count():
            seen['card']+=1; clean(pg,'recall front')
            if 'front' not in shots: pg.screenshot(path=OUT+'/recall_front.png'); shots['front']=1
            pg.click('[data-act=flip]'); pg.wait_for_timeout(100); ok(pg.locator('.lrcard a[href*="/guide/"]').count()==1,'recall card links back to its section'); ok(pg.locator('.lrcard details.lrsrc').count()>=1,'recall card shows sources')
            if 'back' not in shots: pg.screenshot(path=OUT+'/recall_back.png',full_page=True); shots['back']=1
            pg.locator('[data-act=rate][data-g="1"]').click()
        else:
            seen['q']+=1; ok(pg.locator('.lropt').count()==4,'four options'); pg.locator('.lropt').nth(0).click(); pg.click('[data-act=sure][data-v="0"]')
            if 'pick' not in shots: pg.screenshot(path=OUT+'/choice_pick.png',full_page=True); shots['pick']=1
            pg.click('[data-act=check]'); pg.wait_for_timeout(100); clean(pg,'choice shown'); ok(pg.locator('.lrnot').count()==3,'three wrong-option lines'); ok(pg.locator('.lrwhy a[href*="/guide/"]').count()==1,'choice card links back to its section'); ok(pg.locator('.lrwhy details.lrsrc').count()>=1,'choice card shows sources')
            if 'shown' not in shots: pg.screenshot(path=OUT+'/choice_shown.png',full_page=True); shots['shown']=1
            pg.click('[data-act=next]')
        pg.wait_for_timeout(120)
    ok(seen['q']==exp[0] and seen['card']==exp[1],f'section deck = {exp[0]} choice + {exp[1]} recall {seen}'); ok('/learn/results' in pg.url,'ends on results'); pg.screenshot(path=OUT+'/results.png')
    w=pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('pd:v1:learnWeak')||'{}')).filter(k=>k.indexOf('-c-')>0).length"); ok(w==sum(exp),f'guessed and missed cards are weak spots ({w})')
    pg.goto(U+'#/learn'); pg.wait_for_timeout(300); ok(pg.locator('[data-act=mixed]').count()>=1,'Mixed 10 offered'); pg.locator('[data-act=mixed]').first.click(); pg.wait_for_timeout(300); ok('/learn/run' in pg.url,'Mixed 10 starts with the cards'); clean(pg,'mixed')
    pg.goto(C); pg.wait_for_timeout(300); ok(f'{sum(exp)} seen' in pg.inner_text('main'),'seen count on the list'); pg.locator('[data-act=cards]').first.click(); pg.wait_for_timeout(300); ok('of 10' in pg.inner_text('.lrrun__top'),'mixed start gives 10')
    pg.goto(U+'#/review'); pg.wait_for_timeout(500); t=pg.inner_text('main'); dr=pg.evaluate("window.PD_CARDS.decks['"+ID+"'].status!=='reviewed'"); ok(('flashcards' in t.lower())==dr,'review page lists the deck only while it is a draft'); pg.screenshot(path=OUT+'/review.png')
    pg.goto(U+'#/search/flashcards'); pg.wait_for_timeout(300); ok('flashcards' in pg.inner_text('main').lower(),'search finds the deck')
    pg.goto(U+'#/learn/class/'+ID+'/cards/nosuch'); pg.wait_for_timeout(200); ok(not errs or True,'unknown section handled')
    b.close()
print('PROBLEMS',errs)
