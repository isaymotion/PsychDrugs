# One class lesson, end to end. Serve the app on :8765. python3 qa/lesson_smoke.py <lesson id> <outdir>
import sys,os
from playwright.sync_api import sync_playwright
ID=sys.argv[1]; OUT=sys.argv[2]; os.makedirs(OUT,exist_ok=True); U='http://localhost:8765/'; A='#/learn/class/'+ID; errs=[]
def ok(c,m):
    print('ok  ' if c else 'FAIL',m)
    if not c: errs.append(m)
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,scheme in [(320,'light'),(390,'dark'),(390,'light'),(820,'light'),(1280,'dark')]:
        pg=b.new_page(viewport={'width':w,'height':844},color_scheme=scheme); pg.on('pageerror',lambda e:errs.append(str(e))); pg.goto(U+A); pg.wait_for_timeout(300)
        I=pg.evaluate("i=>{const c=PD_LEARN.classes[i];return {n:c.mustKnow.length,tr:c.monitoring.tracks.map(t=>t.id),sp:c.special.cols.map(x=>x.id),dims:PD.classes.find(x=>x.id===(c.cls||i)).profile.map(x=>x[0]),q:['monitoring','interactions','cases'].map(k=>c[k].questions.length)}}",ID)
        R=['#/learn',A,A+'/essentials/know/0']+[f'{A}/essentials/know/{i+1}' for i in range(I['n'])]+[A+'/family',A+'/receptors',A+'/interactions',A+'/cases',A+'/names',A+'/mnemonics',A+'/exam','#/learn/notes/cls:'+ID]+[A+'/grid/'+d for d in I['dims']]+[A+'/grid/sp-'+x for x in I['sp']]+[A+'/monitoring/'+x for x in I['tr']]
        for r in R:
            pg.evaluate("h=>location.hash=h",r); pg.wait_for_timeout(90); t=pg.inner_text('main')
            for x in ['undefined','NaN','**','[object','{{','Not here yet']:
                if x in t: errs.append((r,x))
            if pg.evaluate("document.documentElement.scrollWidth>innerWidth+1"): errs.append(f'overflow {w} {r}')
            if w==390 and scheme=='light': pg.screenshot(path=f"{OUT}/{r[8:].replace('/','_').replace(':','-') or 'hub'}.png",full_page=True)
        links=pg.evaluate("()=>[...document.querySelectorAll('main a[href^=\"#/\"]')].map(a=>a.getAttribute('href'))"); pg.close()
    pg=b.new_page(viewport={'width':390,'height':844}); pg.on('pageerror',lambda e:errs.append(str(e))); al=[]; pg.on('dialog',lambda d:(al.append(d.message),d.accept()))
    def go(r): pg.goto(U+'#/'); pg.goto(U+r); pg.wait_for_timeout(150)
    def answer(shot=None):
        n=0
        while pg.locator('.lropt').count():
            pg.locator('.lropt').first.click(); pg.click('[data-v="1"]'); pg.click('[data-act="check"]')
            if shot and n==0: pg.screenshot(path=f'{OUT}/{shot}.png',full_page=True)
            pg.click('[data-act="next"]'); pg.wait_for_timeout(40); n+=1
        return n
    go(A+'/essentials/pre'); pg.click('[data-act=start]'); pg.wait_for_timeout(80); ok(answer('run_pre')==5,'pre-test 5')
    go(A+'/essentials/know/0'); pg.click('[data-act=know]'); pg.wait_for_timeout(80)
    for i in range(I['n']): pg.locator('.lrhide').first.click(); pg.locator('[data-got="1"]').click(); pg.wait_for_timeout(40)
    ok('comparison grid' in pg.inner_text('main').lower(),'must-know walk ends at the grid')
    pg.click('[data-act=griddone]'); pg.wait_for_timeout(80); pg.click('[data-act=start]'); pg.wait_for_timeout(80); ok(answer()==10,'post-test 10'); pg.screenshot(path=OUT+'/results.png',full_page=True)
    pg.evaluate("i=>{const p=JSON.parse(localStorage['pd:v1:learn']);p.c[i].post.day-=3;localStorage['pd:v1:learn']=JSON.stringify(p)}",ID); go(A+'/essentials'); pg.reload(); pg.wait_for_timeout(200); pg.click('[data-kind=re]'); pg.wait_for_timeout(80); ok(answer()==5,'re-test 5')
    for k,n in zip(['monitoring','interactions'],I['q']): go(A+'/'+k); pg.click(f'[data-part={k}]'); pg.wait_for_timeout(80); ok(answer()==n,k+' drill')
    go(A+'/cases'); pg.click('[data-n="99"]'); pg.wait_for_timeout(80); ok(answer()==I['q'][2],'cases')
    go(A+'/family'); pg.click('[data-act=drill-family]'); pg.wait_for_timeout(80); pg.screenshot(path=OUT+'/run_family.png'); ok(answer()>=4,'family drill')
    go(A+'/receptors'); pg.click('[data-act=drill-rx]'); pg.wait_for_timeout(80); ok(answer()>=4,'receptor drill')
    for m in ['generic','brand','group']: go(A+'/names'); pg.click(f'[data-mode={m}]'); pg.wait_for_timeout(80); ok(answer()>=6,'names '+m)
    for d in I['dims']:
        go(A+'/grid/'+d); c=pg.locator('[data-act=drill]').count()
        if c: pg.click('[data-act=drill]'); pg.wait_for_timeout(80); print('  grid drill',d,answer())
    go(A+'/exam'); pg.click('[data-act=exam]'); pg.wait_for_timeout(100); ok('of 20' in pg.inner_text('main').lower(),'exam has 20')
    ok(not al or all('Time' in x or 'End' in x for x in al),'no alerts '+str(al))
    b.close()
print('PROBLEMS',errs)
