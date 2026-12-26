---
"@prosekit/web": patch
"prosekit": patch
---

After a menu closes, keyboard focus returns to where it was before the menu opened, usually the trigger. Before, focus was lost. Typing a letter in an open menu now moves to the next item whose visible text starts with that letter.
