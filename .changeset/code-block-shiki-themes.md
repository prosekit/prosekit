---
"@prosekit/extensions": minor
"prosekit": minor
---

`defineCodeBlockShiki` now accepts a map of themes, e.g. `{ light: 'github-light', dark: 'github-dark' }`, to render Shiki's dual themes. The new `defaultColor` option selects the theme that sets the colors. Set it to `'light-dark()'` to follow the CSS `color-scheme` property. The new `cssVariablePrefix` option sets the prefix of the CSS variables.
