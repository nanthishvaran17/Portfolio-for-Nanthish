"""Exercise the six-minute boundary without waiting in real time."""
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

root = os.getenv("PORTFOLIO_URL", "http://127.0.0.1:3000").rstrip("/")
assert urlsplit(root).hostname in ("localhost", "127.0.0.1")
expect.set_options(timeout=15000)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.add_init_script("""{
      const frame=window.requestAnimationFrame.bind(window);
      window.advanceTrip=0;
      window.requestAnimationFrame=fn=>frame(time=>fn(time+window.advanceTrip));
    }""")
    page.goto(root + "/?stop=10#ride")
    ride = page.locator("#ride")
    odometer = ride.locator(".odometer strong")
    expect(odometer).to_have_text("450 / 500 km")
    ride.locator(".rControls button").click()
    expect(ride).to_have_attribute("data-moving","true")
    page.evaluate("window.advanceTrip=37000")
    expect(ride).to_have_attribute("data-stop","1")
    ride.locator(".stopList summary").click()
    expect(ride).to_have_attribute("data-moving","false")
    assert int(ride.locator(".odometer b").inner_text()) < 50
    assert not errors, errors
    print("Last chapter rolls back to Home, chapter list pauses the scene")
    browser.close()
