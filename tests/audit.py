"""Check all sitemap routes, internal links and WCAG rules against the local build."""
import os
from xml.etree import ElementTree
from urllib.parse import urlsplit
from pathlib import Path
from playwright.sync_api import sync_playwright,expect

base = os.getenv("PORTFOLIO_URL", "http://127.0.0.1:3000").rstrip("/")
assert urlsplit(base).hostname in ("127.0.0.1", "localhost")
expect.set_options(timeout=15000)
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    p = b.new_page(viewport={"width":390,"height":844}, reduced_motion="reduce")
    p.route("**/*",lambda r:r.continue_() if r.request.url.startswith(base+"/") else r.abort())
    routes = {urlsplit(node.text).path for node in ElementTree.fromstring(p.request.get(base+"/sitemap.xml").body()).iterfind(".//{*}loc")}
    links, issues = set(), []
    assert len(routes)>=21
    for route in sorted(routes):
        res = p.goto(base+route)
        assert res.ok, route
        canonical = p.locator("link[rel=canonical]").get_attribute("href")
        assert (urlsplit(canonical).path or "/")==route, (route, canonical)
        p.evaluate("document.fonts.ready")
        links.update(p.locator('a[href^="/"]').evaluate_all("els=>els.map(e=>e.pathname)"))
        p.add_script_tag(path=str(Path("node_modules/axe-core/axe.min.js")))
        result = p.evaluate("""async()=> (await axe.run({runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa']})).violations.map(v=>[v.id,v.nodes.length,v.nodes[0].target,v.nodes[0].failureSummary])""")
        print(route, result or "OK",flush=True)
        if result:
            issues.append((route,result))
    for link in sorted(links-routes):
        assert p.request.get(base+link).ok,link
    print("Internal targets checked",len(links))
    assert not issues,issues
    b.close()
