"""Touch and keyboard regression checks for the inline work browser."""
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

root = os.getenv("PORTFOLIO_URL", "http://127.0.0.1:3000").rstrip("/")
assert urlsplit(root).hostname in ("localhost", "127.0.0.1")
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 390, "height": 844}, has_touch=True,
                            is_mobile=True, reduced_motion="reduce")
    page.set_default_timeout(30000)
    expect.set_options(timeout=14000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(root + "/projects")
    gallery = page.locator("#collection")
    title = gallery.locator("h3")
    button = gallery.locator(".indexToggle")
    field = gallery.locator(".indexSearch input")
    expect(title).to_have_text("Nandha LeetCode Tracker")
    page.evaluate("document.fonts.ready")
    button.tap()
    expect(field).to_be_visible()
    assert gallery.locator(".indexFilters").bounding_box()["height"] >= 40
    assert not field.evaluate("e=>document.activeElement===e")
    field.fill("Python OCR")
    field.press("Enter")
    expect(title).to_have_text("DocuMind AI")
    expect(button).to_have_attribute("aria-expanded", "false")
    button.tap()
    field.fill("")
    field.press("ArrowDown")
    expect(title).to_have_text("Career & Education Advisor")
    field.press("Escape")
    expect(button).to_be_focused()
    client = page.context.new_cdp_session(page)
    def swipe(start, stop):
        box = gallery.locator(".reelPrint").bounding_box()
        y = box["y"] + box["height"] / 2
        for kind, x in [("touchStart",start),("touchMove",stop),("touchEnd",stop)]:
            client.send("Input.dispatchTouchEvent", {"type":kind,
                "touchPoints": [] if kind=="touchEnd" else [{"x":x,"y":y}]})
    swipe(285,90)
    expect(title).to_have_text("Namma Seva Agent")
    swipe(90,285)
    expect(title).to_have_text("Career & Education Advisor")
    for width in (320,390,768,851,1024,1366):
        page.set_viewport_size({"width":width,"height":844})
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),width
    assert not errors, errors
    browser.close()
    print("Search, Enter, arrow keys, Escape, touch swipes and six viewport widths passed")
