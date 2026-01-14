## 2026-01-14 - Interactive List Accessibility
**Learning:** Custom list components (like the personnel roster) often lack basic accessibility semantics and keyboard support, making them unusable for keyboard and screen reader users. The "interactive div/li" pattern is a common anti-pattern.
**Action:** Always implement the ARIA `listbox` pattern (or at least `tabindex="0"` + `Enter/Space` handlers) for selectable lists. Ensure visual focus states match the design system (e.g., using inset box-shadows).
