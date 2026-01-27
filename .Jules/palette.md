## 2026-01-27 - [Roster List Accessibility]
**Learning:** The roster list (< 5 items) uses `role="listbox"` with `tabindex="0"` on all items plus Arrow key support. This deviates from standard "roving tabindex" but works well for short, simple lists in this context.
**Action:** When implementing similar short selection lists, verify if full roving tabindex is necessary or if this simpler pattern suffices for navigability.
