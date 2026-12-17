# Phone screenshot scrolled to the boxed-warning box (server on :8765): python3 boxed_shot.py <drug-id> out.png
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':400,'height':860})
    pg.goto('http://localhost:8765/#/drugs/d/'+sys.argv[1]); pg.wait_for_timeout(800)
    el=pg.locator('.dbox').first; el.scroll_into_view_if_needed(); pg.wait_for_timeout(300)
    print(el.evaluate("e=>JSON.stringify([e.getBoundingClientRect().width, getComputedStyle(e).display, e.outerHTML.slice(0,300)])"))
    pg.screenshot(path=sys.argv[2]); b.close()
