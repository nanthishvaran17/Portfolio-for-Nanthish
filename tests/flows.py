"""Check sharing, journey links, tool filters and the two-clock meeting planner."""
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

root = os.getenv("PORTFOLIO_URL", "http://127.0.0.1:3000").rstrip("/")
assert urlsplit(root).hostname in ("127.0.0.1", "localhost")
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 320, "height": 844},
        permissions=["clipboard-read", "clipboard-write"], timezone_id="Europe/London")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(40000)
    expect.set_options(timeout=18000)

    def click(label):
        page.get_by_role("button", name=label, exact=True).click()

    def fits():
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),page.url

    def screenshot(name, selector):
        if os.getenv("CHECK_IMAGES"):
            page.locator(selector).screenshot(path=os.environ["CHECK_IMAGES"]+"/"+name+".png")

    page.goto(root+"/?stop=8#ride")
    expect(page.locator("#ride select")).to_have_value("7")
    expect(page.locator("#ride")).to_have_attribute("data-moving","false")
    expect(page.locator("#ride h3")).to_contain_text("missing result")
    click("Next chapter")
    click("Copy chapter link")
    expect(page.locator(".railTicket")).to_contain_text("link copied")
    url = page.evaluate("navigator.clipboard.readText()")
    assert url.endswith("?stop=9#ride")
    page.goto(url)
    expect(page.locator("#ride select")).to_have_value("8")
    click("Previous chapter")
    expect(page.locator("#ride select")).to_have_value("7")
    fits()
    screenshot("chapter","#ride")
    page.keyboard.press("Control+k")
    page.locator(".finder input").fill("கூலி")
    expect(page.locator(".found a").first).to_have_attribute("href","/projects/mestri-ledger")
    page.keyboard.press("Escape")
    print("Train chapter restore, previous, next, copy and Tamil site search passed")

    page.goto(root+"/projects?skills=open#library")
    grid = page.locator(".skillGrid")
    expect(grid.locator("button")).to_have_count(12)
    expect(grid).to_be_visible()
    grid.get_by_text("Android").click()
    grid.get_by_text("React").click()
    click("All selected")
    cards = page.locator(".cards article")
    expect(cards).to_have_count(1)
    expect(cards).to_contain_text("CyberTrack Nexus")
    click("Copy results link")
    expect(page.locator(".shareFeedback")).to_contain_text("copied")
    url = page.evaluate("navigator.clipboard.readText()")
    assert "skill=Android" in url and "skill=React" in url and "match=all" in url
    page.goto(url)
    expect(cards).to_have_count(1)
    click("Any selected")
    expect(cards).to_have_count(6)
    fits()
    screenshot("skills","#skills-filter")
    click("Clear skills")
    expect(page.locator(".matchTotal")).to_contain_text("22")
    print("Skill combinations, clear and share passed")

    page.goto(root+"/profile#meeting")
    planner = page.locator("#meeting")
    date = planner.locator("input[type=date]")
    hour = planner.locator("input[type=time]")
    planner.locator("select").select_option("1")
    click("New York time")
    date.fill("2031-03-09")
    hour.fill("02:30")
    expect(planner).to_contain_text("clocks skip")
    expect(planner.locator("a")).to_have_count(0)
    date.fill("2031-11-02")
    hour.fill("01:30")
    folds = planner.locator('[aria-label="Repeated hour"] button')
    expect(folds).to_have_count(2)
    folds.first.click()
    expect(planner.locator(".flightCard")).to_contain_text("11:00 AM")
    folds.last.click()
    expect(planner.locator(".flightCard")).to_contain_text("12:00 PM")
    click("India time")
    expect(hour).to_have_value("12:00")
    click("New York time")
    expect(folds.last).to_have_attribute("aria-pressed","true")
    click("45 min")
    with page.expect_download() as info:
        click("Save calendar hold")
    content = info.value.path().read_bytes()
    for entry in [b"DTSTART:20311102T063000Z", b"DTEND:20311102T071500Z", b"STATUS:TENTATIVE"]:
        assert entry+b"\r\n" in content
    assert b"ATTENDEE:" not in content
    fits()
    planner.locator("select").select_option("0")
    hour.fill("23:30")
    expect(planner.locator(".flightCard")).to_contain_text("Nov 3")
    expect(planner.locator(".flightCard")).to_contain_text("1:00 AM")
    screenshot("planner","#meeting")
    print("US skipped and repeated hours, round trip, ICS times, Dubai date rollover passed")
    assert not errors,errors
    browser.close()
