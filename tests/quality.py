"""Local production checks for portfolio-specific paths and motion."""
import os
from urllib.parse import urlsplit
from xml.etree import ElementTree
from playwright.sync_api import expect, sync_playwright

root = os.getenv("PORTFOLIO_URL", "http://localhost:3000").rstrip("/")
assert urlsplit(root).hostname in ("localhost","127.0.0.1")
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width":390,"height":844})
    page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(root+"/") else route.abort())
    page.goto(root)
    hero = page.locator(".valleyHero")
    expect(hero).to_have_attribute("data-signing","false")
    page.get_by_label("Pause landscape").click()
    page.get_by_label("Play landscape").click()
    expect(hero).to_have_attribute("data-signing","false")
    expect(page.locator(".nameReveal")).to_have_css("opacity","1")
    page.locator(".watch").click()
    movie = page.locator(".filmBody")
    page.get_by_label("Pause intro", exact=True).click()
    for shot in [1,2,3,0]:
        page.keyboard.press("ArrowRight")
        expect(movie).to_have_attribute("data-shot",str(shot))
    page.get_by_label("Play intro", exact=True).click()
    page.keyboard.press("Escape")
    expect(movie).not_to_be_visible()
    page.locator("footer").scroll_into_view_if_needed()
    expect(hero).to_have_attribute("data-away","")
    page.goto(root+"/security")
    for i, decision in enumerate(["Attended","Allow export","₹3,000 due"]):
        page.locator(".switches").first.locator("button").nth(i).click()
        page.locator("fieldset button").last.click()
        expect(page.locator(".ruleFlow li").last).to_contain_text(decision)
    page.goto(root+"/releases")
    expect(page.locator(".buildGrid article")).to_have_count(6)
    page.locator(".buildGrid article").nth(5).get_by_text("Project →").click()
    expect(page.locator(".reelCopy h3")).to_have_text("ShardDrive")
    page.goto(root+"/credentials")
    page.locator(".proofFilter input").check()
    expect(page.locator(".badgeCard")).to_have_count(3)
    page.goto(root+"/profile")
    page.locator(".qr summary").click()
    expect(page.locator(".qr img")).to_be_visible()
    assert page.locator(".qr img").evaluate("el=>el.complete && el.naturalWidth>0")
    for slug in ["contest-tracker","cybertrack-nexus","mestri-ledger","career-advisory"]:
        card = page.request.get(root+"/share/"+slug)
        assert card.ok and card.body().startswith(b"\x89PNG"),slug
    feed = ElementTree.fromstring(page.request.get(root+"/feed.xml").body())
    assert len(feed.findall("channel/item")) == 4
    assert page.goto(root+"/absent-route").status == 404
    print("Motion, decisions, release links, certificates, sharing, feed and 404 passed")
