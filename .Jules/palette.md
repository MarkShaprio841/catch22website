# Palette's Journal

## 2024-05-22 - Keyboard Accessibility in Lists
**Learning:** Interactive lists implemented with `<li>` and `click` listeners are inaccessible to keyboard users and screen readers by default.
**Action:** Always add `tabindex="0"`, `role="button"` (or appropriate role), and `keydown` handlers for Enter/Space to make them accessible. Ensure `aria-pressed` or `aria-selected` reflects the state.
