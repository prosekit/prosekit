---
"@prosekit/web": minor
"@prosekit/lit": minor
"prosekit": minor
---

**Breaking:** `PopoverPopup` now closes when the user presses Escape, clicks outside it, or tabs out of it. Before, it stayed open until the user clicked the trigger again. When it opens from a click, focus moves to the first input or button inside it. When it closes, focus returns to where it was before the popover opened. To keep a popover open, call `event.preventDefault()` on its `openChange` event.
