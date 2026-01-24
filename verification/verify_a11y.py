from playwright.sync_api import sync_playwright, expect
import time
import http.server
import socketserver
import threading
import os
import sys

PORT = 8002

def run_server():
    # Serve the root directory
    os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    Handler = http.server.SimpleHTTPRequestHandler
    # Allow reuse address to avoid "Address already in use"
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"serving at port {PORT}")
        httpd.serve_forever()

def run_test():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto(f"http://localhost:{PORT}")

        # Check initial state
        roster_items = page.locator("#roster-list li")
        count = roster_items.count()
        print(f"Found {count} roster items.")

        if count == 0:
            print("No roster items found!")
            sys.exit(1)

        # Verify accessibility attributes on first item
        first_item = roster_items.nth(0)

        print("Checking attributes...")
        try:
            expect(first_item).to_have_attribute("tabindex", "0")
            print("PASS: tabindex is 0")
        except Exception as e:
            print(f"FAIL: tabindex check failed: {e}")

        try:
            expect(first_item).to_have_attribute("role", "option")
            print("PASS: role is option")
        except:
            print("FAIL: role check failed")

        # Test Keyboard Navigation and Screenshot
        print("Testing Keyboard Navigation and taking Screenshot...")
        try:
            # Focus the first item to show the visual focus indicator
            first_item.focus()

            # Take screenshot of the focused state
            screenshot_path = "verification/focused_state.png"
            page.screenshot(path=screenshot_path)
            print(f"Screenshot saved to {screenshot_path}")

            page.keyboard.press("ArrowDown")

            # Check if second item is focused
            second_item = roster_items.nth(1)
            if second_item.evaluate("el => document.activeElement === el"):
                print("PASS: ArrowDown moved focus to second item")
            else:
                print("FAIL: ArrowDown did not move focus to second item")

            page.keyboard.press("ArrowUp")
            if first_item.evaluate("el => document.activeElement === el"):
                 print("PASS: ArrowUp moved focus back to first item")
            else:
                 print("FAIL: ArrowUp did not move focus back")

            # Test Selection
            page.keyboard.press("Enter")
            expect(first_item).to_have_attribute("aria-selected", "true")
            print("PASS: Enter selected the item (aria-selected=true)")

        except Exception as e:
            print(f"FAIL: Keyboard navigation error: {e}")

        browser.close()

if __name__ == "__main__":
    # Start server in background
    server_thread = threading.Thread(target=run_server)
    server_thread.daemon = True
    server_thread.start()

    # Give server a moment to start
    time.sleep(1)

    try:
        run_test()
    except Exception as e:
        print(f"Test execution failed: {e}")
