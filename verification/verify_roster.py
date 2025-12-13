from playwright.sync_api import sync_playwright, expect
import os
import re

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Load the local index.html file
        cwd = os.getcwd()
        page.goto(f"file://{cwd}/index.html")

        # Verify roster items are present
        roster_items = page.locator("#roster-list li")
        expect(roster_items).to_have_count(3)

        # Get the first item
        first_item = roster_items.first

        # 1. Verify accessibility attributes
        print("Checking accessibility attributes...")
        expect(first_item).to_have_attribute("tabindex", "0")
        expect(first_item).to_have_attribute("role", "button")
        expect(first_item).to_have_attribute("aria-pressed", "false")

        # 2. Verify keyboard navigation (Tab)
        print("Checking keyboard navigation...")
        # Force focus to check styles
        first_item.focus()
        expect(first_item).to_be_focused()

        # Take a screenshot of the focused state
        page.screenshot(path="verification/focus_state.png")

        # 3. Verify selection via keyboard (Enter)
        print("Checking selection via Enter...")
        page.keyboard.press("Enter")

        # Check active class and aria-pressed
        # to_have_class can take a regex
        expect(first_item).to_have_class(re.compile(r"active"))
        expect(first_item).to_have_attribute("aria-pressed", "true")

        # Take a screenshot of the selected state
        page.screenshot(path="verification/selected_state.png")

        print("Verification successful!")
        browser.close()

if __name__ == "__main__":
    run()
