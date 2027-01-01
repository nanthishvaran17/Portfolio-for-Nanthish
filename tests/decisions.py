"""Regression tests for the timeline, credential gallery, recruiter paths and privacy controls."""
from playwright.sync_api import sync_playwright,expect
import os
from urllib.parse import urlsplit
root=os.getenv("PORTFOLIO_URL","http://127.0.0.1:3000").rstrip("/")
assert urlsplit(root).hostname in ("localhost","127.0.0.1")
expect.set_options(timeout=15000)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page=browser.new_page(viewport={"width":320,"height":750},reduced_motion="reduce")
    events=[]
    page.on("request",lambda r:events.append(r.post_data) if r.url.endswith("/api/visit") else None)
    page.goto(root)
    page.locator(".stopList summary").click()
    page.locator(".stopList button").nth(7).click()
    expect(page.locator("#ride")).to_have_attribute("data-stop","8")
    page.goto(root+"/credentials")
    page.locator(".records summary").click()
    expect(page.locator(".records button")).to_have_count(27)
    page.locator(".records button").first.click()
    expect(page.locator(".honors dialog")).to_be_visible()
    page.keyboard.press("Escape")
    page.goto(root+"/profile")
    for role,answer,expected in [("Backend","Entry · 0 solves","Record attendance"),("AI & data","Study costs","Scholarship search")]:
        page.get_by_role("button",name=role,exact=True).click()
        page.get_by_role("button",name=answer,exact=True).click()
        expect(page.locator("#impact output")).to_contain_text(expected)
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    for slug in ["contest-tracker","mestri-ledger","cybertrack-nexus","career-advisory"]:
        page.goto(root+"/projects/"+slug)
        diagram=page.locator(".blueprint")
        if slug=="contest-tracker":
            diagram.locator("figcaption button").click()
        expect(diagram).to_have_attribute("lang","ta")
        diagram.locator("li button").last.click()
        expect(diagram).to_contain_text("03 / 03")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),slug
    assert not events
    page.goto(root+"/profile?find=private#impact")
    page.locator("#credits summary").click()
    consent=page.locator(".insights input")
    expect(consent).not_to_be_checked()
    with page.expect_response("**/api/visit",timeout=10000) as response:
        consent.check()
    assert response.value.status==204 and events==["profile"]
    consent.uncheck()
    assert page.request.post(root+"/api/visit",data="sensitive-data",headers={"sec-fetch-site":"same-origin"}).status==400
    assert page.request.post(root+"/api/visit",data="home",headers={"sec-fetch-site":"same-origin","dnt":"1"}).status==403
    print("Chapters, 27 learning records, role examples, Tamil diagrams and analytics consent passed")
