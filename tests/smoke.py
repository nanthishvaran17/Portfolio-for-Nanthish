"""Run against a local production build. No message leaves the browser."""
import os
from urllib.parse import urlsplit
from xml.etree import ElementTree

from playwright.sync_api import expect, sync_playwright

ROOT = os.environ.get("PORTFOLIO_URL", "http://127.0.0.1:3000").rstrip("/")
assert urlsplit(ROOT).hostname in ("localhost", "127.0.0.1")


def check(browser):
    context = browser.new_context(
        reduced_motion="reduce", viewport={"width": 390, "height": 844},
        permissions=["clipboard-read", "clipboard-write"], service_workers="block"
    )
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(25000)
    expect.set_options(timeout=12000)

    def button(name):
        return page.get_by_role("button", name=name, exact=True)

    def visit(path):
        response = page.goto(ROOT + path)
        assert response and response.ok, path
        expect(page.get_by_role("button", name="Search portfolio", exact=True, include_hidden=True)).to_be_enabled(timeout=25000)

    def copy(label):
        button(label).click()
        expect(page.locator(".shareFeedback")).to_contain_text("copied")
        return page.evaluate("navigator.clipboard.readText()")

    # The route list comes from the actual build.
    sitemap = context.request.get(ROOT + "/sitemap.xml")
    assert sitemap.ok
    routes = [urlsplit(e.text).path for e in ElementTree.fromstring(sitemap.body()).iterfind(".//{*}loc")]
    assert len(set(routes)) == len(routes) >= 16
    for resource in ["/notices.txt", "/type/OFL.txt", "/icon.svg", "/portfolio-preview.jpg", "/robots.txt", "/resume.pdf"]:
        response = context.request.get(ROOT + resource)
        assert response.ok, resource
        if resource.endswith("pdf"):
            assert response.body().startswith(b"%PDF")
    print("Sitemap, icon, preview, robots and PDF passed")
    visit("/")
    expect(page.locator('meta[property="og:image"]')).to_have_attribute(
        "content", "https://www.nanthishvaran.me/portfolio-preview.jpg")
    button("Toggle story language").click()
    page.reload()
    expect(page.locator(".welcome")).to_have_attribute("lang", "ta")
    button("Toggle story language").click()
    cards = page.locator("#postcards")
    for i, link in enumerate(["/projects/mestri-ledger#projects", "/projects/contest-tracker", "/credentials#smc"]):
        cards.locator("button").nth(i).click()
        expect(cards.locator("a")).to_have_attribute("href", link)
    page.locator("#credits summary").click()
    expect(page.locator("#credits")).to_contain_text("FormSubmit")
    page.locator("#credits summary").click()
    print("Postcard destinations and credits passed")
    # The illustrated trip starts paused when reduced motion is requested.
    story = page.locator("#ride")
    story.scroll_into_view_if_needed()
    expect(story.locator(".rExpress")).to_have_count(1)
    expect(story.locator(".rControls button")).to_have_count(1)
    expect(story.locator("option")).to_have_count(10)
    for i in range(10):
        story.locator("select").select_option(str(i))
        expect(story.locator(".odometer")).to_contain_text(f"{i * 50:03} km")
    button("Play journey").click()
    expect(story.locator(".odometer")).not_to_have_text("450 km")
    button("Pause journey").click()
    expect(story).to_have_attribute("data-moving", "false")
    page.evaluate("window.scrollTo(0,0)")
    print("Journey chapters and play/pause passed")

    button("Menu").click()
    expect(page.locator("#mainNav")).to_be_visible()
    page.keyboard.press("Escape")
    expect(button("Menu")).to_be_focused()
    button("Menu").click()
    page.mouse.click(12, 680)
    expect(page.locator("#mainNav")).to_be_hidden()
    page.keyboard.press("Control+k")
    search = page.locator(".finder input")
    search.fill("Career & Education Advisor")
    expect(page.locator(".found a")).to_have_count(1)
    search.fill("Coding profiles")
    search.press("Enter")
    expect(page.locator("#github")).to_have_attribute("open", "")
    print("Menu, keyboard search, saved language and coding profile link passed")

    visit("/projects")
    modal = page.locator(".demoWindow")
    launch = page.locator(".demoGrid a").first
    launch.click()
    expect(modal).to_be_visible()
    button("0 solves").click()
    expect(modal).to_contain_text("25 present")
    modal.get_by_text("Ledger", exact=True).click()
    button("Add one shift").click()
    expect(modal).to_contain_text("₹3,700")
    button("Reset example").click()
    expect(modal).to_contain_text("₹2,500")
    modal.get_by_text("Nexus", exact=True).click()
    button("Assigned mentor").click()
    expect(modal).to_contain_text("Discuss time management")
    modal.get_by_text("Careers", exact=True).click()
    button("Finding patterns").click()
    expect(modal).to_contain_text("Data analyst")
    button("Copy demo link").click()
    expect(modal.locator("[role=status]")).to_have_text("Demo link copied")
    url = page.evaluate("navigator.clipboard.readText()")
    assert url == ROOT + "/projects#try-career"
    page.keyboard.press("Escape")
    expect(modal).to_be_hidden()
    expect(launch).to_be_focused()
    page.goto(url)
    expect(modal).to_be_visible()
    modal.get_by_text("Ask me").click()
    expect(page.locator("[name=subject]")).to_have_value("About Career & Education Advisor")
    expect(button("Build")).to_have_attribute("aria-pressed", "true")
    print("Four live demos, shared link, keyboard return and contact context passed")
    visit("/projects")
    button("Save Nandha LeetCode Tracker").click()
    button("Save Mestri Ledger").click()
    page.reload()
    button("Compare saved").click()
    expect(page.locator(".comparison tbody tr")).to_have_count(2)
    shortlist = copy("Copy shortlist")
    assert "pick=" in shortlist
    page.evaluate("localStorage.removeItem('portfolio-favorites')")
    page.goto(shortlist)
    expect(page.locator(".sharedView")).to_be_visible()
    expect(page.locator(".cards article")).to_have_count(2)
    expect(page.locator(".comparison tbody tr")).to_have_count(2)
    assert page.evaluate("localStorage.getItem('portfolio-favorites')") is None
    button("Browse all projects").click()
    button("IoT").click()
    page.get_by_label("Search projects", exact=True).fill("robotic")
    filtered = copy("Copy results link")
    assert "category=IoT" in filtered and "find=robotic" in filtered
    page.goto(filtered)
    expect(page.locator(".cards article")).to_have_count(1)
    button("Reset filters").click()
    button("Show all 22 projects").click()
    expect(page.locator(".cards article")).to_have_count(22)
    button("Save PUMS").click()
    button("Save Robits Automatic Car").click()
    button("Compare saved").click()
    expect(page.locator(".comparison a").first).to_have_attribute("href", "/credentials#robotics")
    print("Bookmarks, comparison, shared links, reset and workshop links passed")

    # Block all off-site requests before exercising the contact form.
    requests = []

    def intercept(route):
        if route.request.url.startswith(ROOT + "/"):
            route.continue_()
        elif route.request.url.startswith("https://formsubmit.co/ajax/"):
            requests.append(route.request.method)
            route.fulfill(status=503 if len(requests) == 1 else 200,
                          headers={"access-control-allow-origin": "*"},
                          json={"success": len(requests) > 1})
        else:
            route.abort()

    page.route("**/*", intercept)
    visit("/contact")
    button("Hiring").click()
    form = page.locator(".composer")
    form.locator("[name=name]").fill("Example Visitor")
    form.locator("[name=email]").fill("test@example.com")
    message = form.locator("textarea")
    message.fill("  ")
    button("Send message").click()
    assert not requests
    message.fill("Local portfolio smoke test")
    button("Send message").click()
    expect(form.locator("[role=alert]")).to_be_visible()
    expect(message).to_have_value("Local portfolio smoke test")
    button("Send message").click()
    expect(form.locator(".receipt")).to_be_visible()
    assert requests == ["POST", "POST"]
    print("Contact validation, simulated failure, draft retention and retry passed")

    visit("/projects/mestri-ledger#projects")
    for field, value in zip(page.locator(".wages input").all(), ["0.5", "501", "0", "0", "0"]):
        field.fill(value)
    expect(page.locator(".balance b")).to_have_text("₹250.50")
    expect(page.locator(".demo [lang=ta]")).to_contain_text("250 ரூபாய் 50 பைசா")
    page.locator(".wages input").last.fill("500")
    expect(page.locator(".balance b")).to_have_text("₹249.50")
    expect(page.locator(".demo [lang=ta]")).to_contain_text("கூடுதலாக")
    print("Half shifts, credit and Tamil balance passed")
    visit("/")
    dock = page.locator(".quickNav")
    expect(dock.locator("a")).to_have_count(5)
    expect(dock.locator("[aria-current]")).to_have_text("Home")
    button("Menu").click()
    drawer = page.locator("#mainNav")
    expect(drawer).to_be_visible()
    expect(drawer.locator("nav a")).to_have_count(10)
    drawer.get_by_text("Studio", exact=True).click()
    page.wait_for_url(ROOT + "/studio")
    expect(drawer).not_to_be_visible()
    button("Commands").click()
    command = page.get_by_label("Find a command")
    command.fill("no such action")
    command.press("Enter")
    expect(page.locator(".studioCommands")).to_contain_text("No matches")
    command.fill("skills")
    command.press("Enter")
    page.wait_for_url(ROOT + "/studio#skills")
    button("Explore terminal").click()
    prompt = page.get_by_label("Terminal command", exact=True)
    prompt.fill("projects")
    prompt.press("Enter")
    expect(page.locator(".deskTerminal")).to_contain_text("CyberTrack Nexus")
    prompt.fill("matrix")
    prompt.press("Enter")
    expect(page.locator(".rainView")).to_be_visible()
    page.keyboard.press("Escape")
    expect(page.locator(".rainView")).to_be_hidden()
    dock.get_by_text("Contact", exact=True).click()
    page.wait_for_url(ROOT + "/contact")
    button("Ask about my work").click()
    page.locator(".faqTopics").get_by_text("Tracker", exact=True).click()
    page.locator(".localFAQ section a").click()
    expect(page.locator(".demoWindow")).to_be_visible()
    page.keyboard.press("Escape")
    expect(page.locator(".demoWindow")).not_to_be_visible()
    page.locator(".footerMap").get_by_text("Writing", exact=True).click()
    expect(page.locator(".writingPage article")).to_have_count(2)
    page.get_by_label("Search articles").fill("unmatchedkeyword")
    button("Show all articles").click()
    page.locator(".writingPage article h2 a").first.click()
    button("Larger text").click()
    expect(page.locator(".readingLarge")).to_be_visible()
    page.locator(".footerMap .toTop").click()
    page.wait_for_function("scrollY < 2")
    print("Drawer, dock, commands, terminal, FAQ, writing and footer passed")

    visit("/projects#collection")
    reel = page.locator("#collection")
    expect(reel.locator("select")).to_have_count(0)
    rows = reel.locator(".indexRow")
    expect(rows).to_have_count(24)
    page.locator(".cards .viewCard").nth(2).click()
    expect(reel.locator("h3")).to_have_text("Mestri Ledger")
    launcher = reel.locator(".indexToggle")
    launcher.click()
    search = reel.get_by_label("Search collection")
    search.fill("கூலி")
    expect(rows).to_have_count(1)
    expect(rows.first).to_contain_text("Mestri Ledger")
    search.fill("unmatched-12345")
    expect(reel.locator(".noWork")).to_be_visible()
    search.fill("")
    reel.get_by_text("Writing",exact=True).first.click()
    expect(rows).to_have_count(2)
    reel.get_by_text("Demos",exact=True).click()
    expect(rows).to_have_count(4)
    rows.first.click()
    expect(launcher).to_have_attribute("aria-expanded","false")
    reel.get_by_label("Next item").click()
    expect(reel.locator("h3")).to_have_text("CyberTrack Nexus")
    launcher.click()
    reel.get_by_text("All", exact=True).click()
    reel.get_by_label("More categories").click()
    reel.get_by_text("IoT",exact=True).first.click()
    expect(rows).to_have_count(2)
    reel.get_by_text("All",exact=True).click()
    page.set_viewport_size({"width":1280,"height":900})
    keys = set()
    for i in range(24):
        rows.nth(i).click()
        expect(rows.nth(i)).to_have_attribute("aria-current","true")
        title = reel.locator("h3").inner_text()
        assert title in rows.nth(i).inner_text()
        keys.add(title)
    assert len(keys) == 24
    reel.get_by_label("Next item").click()
    expect(rows.first).to_have_attribute("aria-current","true")
    page.keyboard.press("ArrowLeft")
    expect(rows.last).to_have_attribute("aria-current","true")
    rows.nth(4).click()
    page.set_viewport_size({"width":390,"height":844})
    reel.get_by_text("Copy link").click()
    expect(reel.get_by_text("Link copied")).to_be_visible()
    shared = page.evaluate("navigator.clipboard.readText()")
    assert "#work-" in shared
    visit("/")
    page.goto(shared)
    expect(reel.locator("h3")).to_have_text("Career & Education Advisor")
    reel.get_by_text("Try demo").click()
    expect(page.locator(".demoWindow")).to_contain_text("Career & Education Advisor")
    page.keyboard.press("Escape")
    expect(page.locator(".demoWindow")).to_be_hidden()
    expect(reel.locator("h3")).to_have_text("Career & Education Advisor")
    visit("/profile#meeting")
    meeting = page.locator("#meeting")
    expect(meeting.locator(".flightCard")).to_be_visible()
    meeting.locator('input[type=date]').fill("2031-01-15")
    meeting.locator('input[type=time]').fill("19:00")
    for i, time in enumerate(["5:30 PM","8:30 AM","7:30 AM","6:30 AM","5:30 AM"]):
        meeting.locator("select").select_option(str(i))
        expect(meeting.locator(".flightCard")).to_contain_text(time)
    meeting.locator('input[type=date]').fill("2031-07-15")
    expect(meeting.locator(".flightCard")).to_contain_text("6:30 AM")
    meeting.locator('input[type=time]').fill("00:30")
    expect(meeting.locator(".flightCard")).to_contain_text("Jul 14")
    assert "San%20Francisco" in meeting.locator("a").get_attribute("href")
    meeting.locator('input[type=date]').fill("")
    expect(meeting.locator("a")).to_have_count(0)
    print("22 projects, two articles, demo return, five time zones and date rollover passed")

    visit("/")
    page.locator('.briefEntry[href="/profile#impact"]').click()
    brief = page.locator("#impact")
    for role, option, outcome, slug, fragment in [
        ("Full-stack", "Verified entry", "Attended", "contest-tracker", "tracker"),
        ("Security", "Other student", "Export blocked", "cybertrack-nexus", "nexus"),
        ("Mobile", "₹4,000", "₹1,500 due", "mestri-ledger", "ledger"),
    ]:
        button(role).click()
        button(option).click()
        expect(brief.locator("output")).to_contain_text(outcome)
        expect(brief.locator('a[href^="/projects/"]')).to_have_attribute("href", "/projects/" + slug)
        assert page.url.endswith("#impact-" + fragment)
        page.reload()
        expect(button(role)).to_have_attribute("aria-pressed", "true")
    page.emulate_media(media="print")
    expect(brief).to_be_hidden()
    page.emulate_media(media="screen")
    print("Recruiter role selection, example outcomes, shareable links and print passed")

    titles = set()
    for path in routes:
        visit(path)
        expect(page.locator("main h1")).to_have_count(1)
        assert page.title() not in titles, path
        titles.add(page.title())
        expect(page.locator(".endNotes span")).to_contain_text("Nanthish S")
        for width in (320, 390, 1280):
            page.set_viewport_size({"width": width, "height": 844})
            page.evaluate("document.fonts.ready")
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), (path, width)
        print("Layout OK", path)
    assert not errors, errors
    context.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
        check(browser)
        browser.close()
