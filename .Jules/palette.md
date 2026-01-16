## 2026-01-16 - [Keyboard Accessibility for Lists]
**Learning:** For a `role="listbox"`, it is critical to implement "roving tabindex" or `aria-activedescendant`. Users expect to navigate items with Arrow Keys, not Tab. Only the active item should have `tabindex="0"`, while others have `tabindex="-1"`.
**Action:** When implementing custom listboxes, always add Arrow Key support and manage `tabindex` dynamically.
