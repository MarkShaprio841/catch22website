## 2026-01-26 - Keyboard Navigation for Custom Listboxes
**Learning:** Custom list components (`<ul>` / `<li>`) require explicit keyboard handling (`ArrowUp`/`ArrowDown`) and ARIA roles (`listbox`/`option`) to be accessible. Simply adding `tabindex` is not enough for a true listbox experience.
**Action:** When building custom selection lists, always implement the full ARIA Listbox pattern including `aria-selected` state management and keyboard event listeners.
