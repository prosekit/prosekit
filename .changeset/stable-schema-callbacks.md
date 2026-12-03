---
"@prosekit/core": patch
"prosekit": patch
---

Make `editor.use()` much faster on large documents. Adding or removing an extension no longer parses the default content again, and plugin factories passed to `definePlugin()` are called once per schema instead of on every `editor.use()`. As a result, an extension without new plugins no longer reconfigures the editor state or recreates every plugin view, and plugins created by a factory keep their state when other extensions are added or removed.
