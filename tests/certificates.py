"""Check course discovery, direct links, and search on a local production build."""
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

root = os.getenv("PORTFOLIO_URL", "http://127.0.0.1:3000").rstrip("/")
assert urlsplit(root).hostname in ("127.0.0.1", "localhost")
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for width in (320, 1280):
        page = browser.new_page(viewport={"width": width, "height": 800}, reduced_motion="reduce")
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(root + "/credentials#learning")
        cards = page.locator(".badgeCard")
        expect(cards).to_have_count(27, timeout=15000)
        search = page.get_by_label("Search milestones")
        for term, count in [("HP LIFE", 2), ("MongoDB", 7), ("Azure", 2), ("OZIHK3QPF48C", 1)]:
            search.fill(term)
            expect(cards).to_have_count(count)
        cards.first.click()
        modal = page.get_by_role("dialog")
        expect(modal).to_contain_text("Coursera Project Network")
        expect(modal.locator('a[href$="/verify/OZIHK3QPF48C"]')).to_be_visible()
        page.keyboard.press("Escape")
        page.wait_for_function("location.hash === '#learning'")
        search.fill("NPTEL")
        cards.filter(has_text="Renewable Energy").click()
        expect(modal).to_contain_text("Biomass Energy Systems")
        assert modal.evaluate("el => el.scrollWidth <= el.clientWidth + 1")
        page.keyboard.press("Escape")
        page.get_by_text("Clear filters", exact=True).click()
        expect(cards).to_have_count(39)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        search.fill("unmatched-course-123")
        expect(page.locator(".countLine")).to_contain_text("No matches")
        page.get_by_text("Clear filters", exact=True).click()
        for group in ("Awards", "Leadership", "Events"):
            page.locator(".honorTabs button").filter(has_text=group).click()
            page.wait_for_function("hash => location.hash === hash", arg="#" + group.lower())
            cards.first.click()
            expect(modal).to_be_visible()
            page.keyboard.press("Escape")
            page.wait_for_function("hash => location.hash === hash", arg="#" + group.lower())
            expect(page.locator(".honorTabs [aria-pressed=true]")).to_contain_text(group)
        page.reload()
        expect(page.locator(".honorTabs [aria-pressed=true]")).to_contain_text("Events", timeout=15000)
        page.locator("footer a[href='/credentials#learning']").click()
        expect(cards).to_have_count(27)
        page.goto(root + "/desk#awards")
        expect(page.locator('.certWall a[href^="https"]')).to_have_count(3, timeout=15000)
        assert not errors, errors
        page.close()
        print(width, "course filters, dialog, issuer links and layout passed")
    browser.close()
