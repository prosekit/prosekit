---
"@prosekit/web": patch
"prosekit": patch
---

`AutocompleteItem` no longer keeps `aria-selected="true"` after the user picks it, and the `valueChange` event of `AutocompletePopup` has the picked value when the user picks the same item again.
