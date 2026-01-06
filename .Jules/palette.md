## 2024-05-22 - Accessible Custom Lists
**Learning:** Custom list components like rosters or feeds need explicit `role="listbox"`, `role="option"`, and keyboard handlers (`Enter`/`Space`) to be accessible. Simply adding `li` elements isn't enough for screen readers or keyboard users.
**Action:** Always wrap interactive lists in proper ARIA roles and ensure every item is focusable with `tabindex="0"` and handles keydown events.
