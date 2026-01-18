## 2026-01-18 - [Keyboard Navigation in Static Lists]
**Learning:** For short static lists (< 5 items), adding `tabindex="0"` to all items + Arrow key support is a viable "micro-UX" alternative to full roving tabindex. It provides accessibility without the overhead of state management for `tabindex="-1"`.
**Action:** Use this pattern for simple widgets (like small rosters or tab bars) where code simplicity is prioritized over preventing tab-stops.
