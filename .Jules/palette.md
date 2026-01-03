## 2026-01-03 - [Roster Listbox Pattern]
**Learning:** Custom interactive lists (rosters) built with `li` elements need explicit ARIA roles (`listbox`/`option`) and keyboard event handling (`keydown`) to be accessible. Simply adding `tabindex` is insufficient for semantic context.
**Action:** When creating selection lists, always implement the ARIA Listbox pattern or use native `<button>` or `<select>` elements if the design permits.
