---
"@prosekit/core": patch
"@prosekit/svelte": patch
"prosekit": patch
---

Render the document only once when mounting a Svelte editor that uses Svelte node views. Extensions added with `editor.use()` before the editor is mounted are now applied right away, so the view is created with them instead of being reconfigured (and redrawn) right after mounting. Their commands are also available before mounting.
