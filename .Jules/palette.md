## 2025-05-23 - [Keyboard Accessibility for Custom Lists]
**Learning:** Custom interactive lists (using `li`s) are invisible to keyboard users without explicit `tabindex` and `keydown` handlers. Standardizing on `Enter`/`Space` for selection significantly improves usability without disrupting visual design.
**Action:** Always add `tabindex="0"`, `role="button"` (or "option"), and `keydown` handlers for `Enter` and `Space` when creating custom clickable list items.
