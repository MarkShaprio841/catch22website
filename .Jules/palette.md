# Palette's Journal

## 2026-02-03 - [Catch-22 Accessibility Init]
**Learning:** This project lacked basic keyboard accessibility for the primary navigation (roster).
**Action:** Implementing standard ARIA listbox pattern to ensure screen reader and keyboard support. Used `tabindex="0"` on all items (preferred for short static lists) + Arrow key support.
