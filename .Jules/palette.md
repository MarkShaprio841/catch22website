## 2024-05-22 - [Keyboard Accessibility for Custom Lists]
**Learning:** Custom interactive lists (using `li`) are invisible to keyboard users without `tabindex` and `keydown` handlers.
**Action:** Always add `tabindex="0"`, `role="button"` (or appropriate role), and handle 'Enter'/'Space' keys for custom list items to ensure they are accessible. Visually indicate focus using `:focus-visible`.
