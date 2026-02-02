## 2024-05-21 - Interactive Lists Lack Keyboard Support
**Learning:** The application uses `<ul>` and `<li>` with click handlers for interactive lists but fails to implement keyboard accessibility (tabindex, keydown handlers, ARIA roles).
**Action:** When spotting interactive lists in this codebase, immediately check for `tabindex="0"`, `role="listbox"`, and keydown support.
