## 2024-05-23 - Accessibility of Custom Lists
**Learning:** Custom interactive lists (`<li>` with click handlers) are invisible to keyboard users and screen readers unless explicitly patched.
**Action:** When observing custom lists, always add `role="button"`, `tabindex="0"`, and `keydown` handlers for Space/Enter. Use `aria-pressed` or `aria-selected` to communicate state.
