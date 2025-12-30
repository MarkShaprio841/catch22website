## 2024-05-23 - [ARIA Listbox Implementation]
**Learning:** Adding `role="listbox"` without arrow key navigation is a partial implementation but significantly improves accessibility over a plain list when combined with `tabindex="0"`.
**Action:** For simple lists, `tabindex="0"` on items plus Enter/Space handlers is a high-impact, low-effort accessibility win, even without full roving tabindex logic.
