## 2025-10-27 - [Roster Keyboard Navigation]
**Learning:** The roster list was completely inaccessible to keyboard users as it lacked `tabindex` and `role` attributes, relying solely on `click` events.
**Action:** Implemented the ARIA Listbox pattern (`role="listbox"`, `role="option"`, `aria-selected`) and added `keydown` handlers for Enter/Space to ensure full keyboard operability for future list-based components.
