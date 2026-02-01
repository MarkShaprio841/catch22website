## 2026-02-01 - [Roster Navigation]
**Learning:** For small interactive lists in this project, combining `tabindex="0"` on all items with redundant arrow key navigation provides a robust "delightful" experience without the complexity of a strict roving tabindex state machine.
**Action:** Use simple `tabindex="0"` + `keydown` listeners for similar master-detail list implementations.
