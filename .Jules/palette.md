## 2024-05-23 - [Keyboard Accessibility for Lists]
**Learning:** Simple `ul`/`li` lists used as interactive menus are often overlooked for keyboard accessibility. Users cannot tab to them or select items without mouse interaction.
**Action:** When using `li` as interactive elements, always add `role="option"`, `tabindex="0"`, and handle `keydown` events (Enter/Space) to mimic button behavior. Ensure a visual `:focus-visible` state matches the design system.
