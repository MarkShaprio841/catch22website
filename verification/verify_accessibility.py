
from playwright.sync_api import sync_playwright, expect

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page()

    # Load the local file
    page.goto("file:///app/index.html")

    # Wait for the roster to be populated
    page.wait_for_selector("#roster-list li")

    # Get the first item
    first_item = page.locator("#roster-list li").first

    print(f"Checking item: {first_item.text_content()}")

    # Check attributes - EXPECTING FAILURE INITIALLY
    try:
        expect(first_item).to_have_attribute("role", "button")
        print("PASS: role='button' found")
    except AssertionError:
        print("FAIL: role='button' missing")

    try:
        expect(first_item).to_have_attribute("tabindex", "0")
        print("PASS: tabindex='0' found")
    except AssertionError:
        print("FAIL: tabindex='0' missing")

    # Screenshot for visual check
    page.screenshot(path="verification/initial_state.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
