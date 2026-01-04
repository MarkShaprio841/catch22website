## 2024-05-22 - [Roster List Accessibility]
**Learning:** The roster list pattern (sidebar selection) is common in this app but often lacks keyboard accessibility. Users expecting standard list behavior (Arrow keys, Enter/Space) are blocked.
**Action:** When implementing selectable lists, always use the `listbox` role pattern with `tabindex` management and explicit keyboard handling (Arrow keys for focus, Enter/Space for selection). Ensure `aria-selected` is updated to communicate state to screen readers.
