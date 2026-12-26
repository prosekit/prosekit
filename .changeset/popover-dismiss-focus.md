---
"@prosekit/web": minor
"prosekit": minor
---

**Breaking:** a popover now closes when the user presses Escape, presses outside the popup and the trigger, or moves focus outside them. A popover that opens from a press moves focus into the popup, and returns focus when it closes. To keep a popover open, cancel its `openChange` event.
