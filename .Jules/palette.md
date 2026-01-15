## 2026-01-15 - Interactive List Items
**Learning:** The application uses `li` elements for the main navigation/selection (roster) without `button` roles or `tabindex`, making them inaccessible to keyboard users.
**Action:** When seeing `li` elements with `click` handlers, always check for `tabindex` and keyboard event listeners (`Enter`/`Space`). Add `role="option"` or `role="button"` as appropriate.
