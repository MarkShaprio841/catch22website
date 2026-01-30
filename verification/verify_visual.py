import time
import sys
from playwright.sync_api import sync_playwright

def run_verification():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Start a simple HTTP server to serve the content
        import http.server
        import socketserver
        import threading

        PORT = 8002
        Handler = http.server.SimpleHTTPRequestHandler

        httpd = socketserver.TCPServer(("", PORT), Handler)
        print(f"Serving at port {PORT}")

        server_thread = threading.Thread(target=httpd.serve_forever)
        server_thread.daemon = True
        server_thread.start()

        try:
            page.goto(f"http://localhost:{PORT}")

            # Focus the first item
            first_item = page.locator("#roster-list li[tabindex='0']").first
            first_item.focus()

            # Take screenshot of the sidebar to verify focus style
            sidebar = page.locator(".sidebar")
            sidebar.screenshot(path="verification/focus_style.png")

            print("Screenshot saved to verification/focus_style.png")

        finally:
            httpd.shutdown()
            browser.close()

if __name__ == "__main__":
    run_verification()
