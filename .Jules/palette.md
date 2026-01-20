## 2026-01-20 - [Keyboard Navigation for Roster List]
**Learning:** For small, static lists in vanilla JS, explicitly adding `tabindex="0"` to all items and handling Arrow keys provides a robust keyboard experience without the complexity of a roving tabindex state manager.
**Action:** When implementing listboxes in this project, ensure `role="listbox"`, `role="option"`, and explicit `keydown` handling for Arrows/Enter are added, along with visible focus styles using the standard `--accent-color` outline.
