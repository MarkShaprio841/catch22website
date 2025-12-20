## 2024-05-23 - Custom Interactive Lists
**Learning:** This app constructs interactive lists (roster) dynamically but lacks native keyboard accessibility (tab index, roles, key handlers).
**Action:** When working with dynamic lists in this app, always ensure `role="button"`, `tabindex="0"`, and `keydown` handlers (Enter/Space) are added manually. Also check for visual focus states (`:focus-visible`).
