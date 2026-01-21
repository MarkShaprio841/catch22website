## 2026-01-21 - [Roster List Accessibility]
**Learning:** Dynamic lists used for navigation (like the roster) were implemented as plain `<ul>` without keyboard support, making them inaccessible to keyboard users.
**Action:** When creating or modifying selection lists, strictly implement the ARIA Listbox pattern (`role="listbox"`, `role="option"`, `tabindex`, `aria-selected`) and explicit keyboard handling (Arrow keys, Enter/Space).
