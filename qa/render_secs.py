import sys,os
from playwright.sync_api import sync_playwright
ID=sys.argv[1]; OUT='/tmp/secs-'+ID; os.makedirs(OUT,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1000,'height':900}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/#/learn/class/'+ID+'/guide'); pg.wait_for_timeout(1200)
    pg.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)"); pg.wait_for_timeout(300)
    secs=pg.evaluate("[...document.querySelectorAll('.gsec')].map(s=>[s.id||s.dataset.sec||'',s.innerText])")
    for i,(sid,t) in enumerate(secs):
        sid=sid.replace('gs-','') or f'sec{i}'
        open(f'{OUT}/{sid}.txt','w').write(t)
    print(len(secs),[s[0] for s in secs][:6],errs)
