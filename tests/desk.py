"""Exercise the workspace on a local production server with synthetic GitHub responses."""
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

root = os.getenv("PORTFOLIO_URL", "http://127.0.0.1:3000").rstrip("/")
assert urlsplit(root).hostname in ("127.0.0.1", "localhost")
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 390, "height": 844}, service_workers="block")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(20000)
    expect.set_options(timeout=14000)
    page.goto(root + "/desk")

    def click(label):
        page.get_by_role("button", name=label, exact=True).click()

    panel = page.locator(".deskPanel")
    click("Nexus")
    expect(panel).to_contain_text("Role check")
    click("Ledger")
    expect(panel).to_contain_text("Local ledger")
    click("Find a hidden note")
    expect(page.locator(".room aside")).to_be_visible()
    click("Find a hidden note")
    click("Passport")
    expect(page.locator(".stamps a")).to_have_count(8)
    click("Credentials")
    expect(page.locator(".certWall code").first).to_be_visible()
    click("Ask Nanthish")
    panel.locator("input").fill("What did your team win?")
    click("Ask")
    expect(panel).to_contain_text("first prize")
    panel.locator("input").fill("xyzzy123")
    click("Ask")
    expect(panel.locator('a[href="/contact"]')).to_be_visible()
    click("Recruiter kit")
    with page.expect_download() as info:
        panel.locator("a[download]").click()
    assert info.value.path().read_bytes().startswith(b"%PDF")
    print("Architecture, secret, passport, credentials, answers and PDF passed")
    page.route("**/api/activity", lambda route: route.fulfill(status=503, json={}))
    click("GitHub")
    expect(panel).to_contain_text("unavailable")
    page.unroute("**/api/activity")
    def sample(route):
        route.fulfill(json={"repos":[{"name":"Sample","date":"2026-01-15"}],
            "days":[{"date":"2026-01-15","count":2}], "languages":["TypeScript"],
            "updated":"2026-01-15T10:00:00Z"})
    page.route("**/api/activity", sample)
    click("Refresh")
    expect(panel).to_contain_text("TypeScript")
    expect(panel).to_contain_text("2 public pushes")
    click("Sound off")
    click("Sound on")
    click("Low power")
    click("தமிழ்")
    page.reload()
    expect(page.locator("html")).to_have_attribute("data-lite", "1")
    expect(page.locator(".atelier")).to_have_attribute("lang","ta")
    click("கேளுங்கள்")
    click("பரிசு")
    expect(panel).to_contain_text("முதல் பரிசை")
    for w in [320,390,768,1280]:
        page.set_viewport_size({"width":w,"height":844})
        for i in range(6):
            page.locator(".prop"+str(i)).click()
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),(w,i)
    page.goto(root + "/projects#library")
    page.locator(".catalogHead input").fill("கூலி")
    expect(page.locator(".cards")).to_contain_text("மீதிக் கூலி")
    click("தமிழில் படிக்க")
    expect(page.locator(".taReader")).to_contain_text("22 திட்ட")
    page.keyboard.press("Escape")
    expect(page.locator(".taReader")).to_be_hidden()
    assert not errors, errors
    print("GitHub fallback and fixture, settings, 24 Tamil layouts, Tamil search and reader passed")
    browser.close()
