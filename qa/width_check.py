from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for W in (390,320):
        g=b.new_page(viewport={'width':W,'height':844});g.goto('http://localhost:8765/#/drugs');g.wait_for_timeout(500)
        ids=g.evaluate('PD.drugs.map(d=>d.id)');bad=[]
        for i in ids:
            g.evaluate("i=>{location.hash='#/drugs/d/'+i}",i);g.wait_for_timeout(50)
            w=g.evaluate('document.documentElement.scrollWidth')
            if w>W: bad.append((i,w,g.evaluate("""W=>{const o=[];const w=document.createTreeWalker(document.querySelector('main'),4);let n;while(n=w.nextNode()){const e=n.parentElement;if(e.closest('.dtoc'))continue;const r=document.createRange();r.selectNodeContents(n);if(r.getBoundingClientRect().right>W)o.push(e.tagName+'.'+e.className+':'+n.data.slice(0,70))}return o.slice(0,3)}""",W)))
        print(W,len(ids),bad)
        if W==390:
            g.goto('http://localhost:8765/#/drugs/d/lamotrigine');g.wait_for_timeout(400);g.locator('.dupd').last.scroll_into_view_if_needed();g.wait_for_timeout(200);g.screenshot(path='/tmp/w.png')
    b.close()
