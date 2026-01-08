## 2024-05-23 - Keyboard Interaction for ARIA Roles
**Learning:** Simply making items `tabindex="0"` in a listbox is functionally accessible but annoying for users. The expected pattern for a "listbox" role is roving tabindex or `aria-activedescendant` with Arrow Key navigation.
**Action:** When implementing custom interactive lists (`role="listbox"`), always implement Arrow Key navigation and manage `tabindex` so only the active item is in the tab order.
