# Phone-size screenshot of one drug page with all sections open, scrolled to the LAI block.
# Usage (server on :8765): python3 ../pd-dev/qa/shot.py <drug-id> out.png
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':400,'height':860})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/#/drugs/d/'+sys.argv[1]); pg.wait_for_timeout(600)
    pg.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
    el=pg.locator('text=Long-acting injection').first
    if el.count(): el.scroll_into_view_if_needed()
    pg.wait_for_timeout(200); pg.screenshot(path=sys.argv[2]); print(errs)
    b.close()
