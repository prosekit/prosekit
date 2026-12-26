---
"@prosekit/web": minor
"@prosekit/lit": minor
"@prosekit/react": minor
"@prosekit/vue": minor
"@prosekit/preact": minor
"@prosekit/solid": minor
"@prosekit/svelte": minor
"prosekit": minor
---

`AutocompleteItem` has a new `textValue` prop: the text that the typed query is matched against. Use it when `value` is an id, for example `<AutocompleteItem value={user.id} textValue={user.name}>`.
