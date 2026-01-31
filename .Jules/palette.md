## 2026-01-31 - Simplified Listbox Pattern
**Learning:** For short static lists (< 5 items), adding `tabindex='0'` to all items plus Arrow key support (or even just Tab) is a more maintainable pattern than full roving tabindex for micro-enhancements. It reduces code weight while preserving core accessibility.
**Action:** Prefer this pattern for small lists in legacy vanilla JS codebases.
