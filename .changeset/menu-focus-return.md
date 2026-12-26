---
"@prosekit/web": patch
"prosekit": patch
---

After a menu closes, keyboard focus returns to where it was before the menu opened. For a table handle menu, that is the editor. Before, focus was lost and the next key press did nothing. Typing a letter in an open menu now moves to the next item whose visible text starts with that letter.
