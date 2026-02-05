## 2026-02-05 - [Simple Listbox Pattern]
**Learning:** For small, static selection lists (< 5 items), implementing full roving tabindex can be overkill. Simply adding `tabindex="0"` to all items + Arrow key support provides excellent accessibility without complex state management.
**Action:** Use this simplified pattern for short, static menus to quickly enable keyboard accessibility.
