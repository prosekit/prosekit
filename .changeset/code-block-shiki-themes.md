---
"@prosekit/extensions": minor
"prosekit": minor
---

`defineCodeBlockShiki` now accepts a map of themes, e.g. `{ light: 'github-light', dark: 'github-dark' }`, to render multiple themes as Shiki's dual themes do: the code gets the colors of the `defaultColor` theme, and the colors of the other themes in CSS variables such as `--shiki-dark`. The new `defaultColor` and `cssVariablePrefix` options are passed to Shiki.
