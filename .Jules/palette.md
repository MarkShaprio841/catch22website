## 2026-01-19 - Keyboard Accessibility for List Items
**Learning:** Adding `tabindex="0"` to list items in a small list (< 5 items) provides a simple and effective way to make them keyboard accessible without complex roving tabindex logic. However, combining it with Arrow key support (`keydown` listener) significantly enhances the "delight" factor by mimicking native listbox behavior.
**Action:** For future static or small dynamic lists, prefer `tabindex="0"` on all items + optional Arrow key support over full ARIA listbox complexity unless the list is long.
