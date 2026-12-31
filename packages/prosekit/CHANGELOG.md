# prosekit

## 0.25.1

### Patch Changes

- [`986d107`](https://github.com/ocavue/prosekit/commit/986d107a715da6b998251b807221fed920244c1e) ![](https://prosekit.dev/b/core)

  Added `editor.replaceContent()`. It replaces the document as an edit that the user can undo.

## 0.25.0

### Minor Changes

- [`ab914de`](https://github.com/ocavue/prosekit/commit/ab914dea0c57889ba65c30c3451d6bfe04c502b7) ![](https://prosekit.dev/b/web) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/svelte)

  `AutocompleteItem` has a new `textValue` prop: the text that the typed query is matched against. Use it when `value` is an id, for example `<AutocompleteItem value={user.id} textValue={user.name}>`.
- [`ab914de`](https://github.com/ocavue/prosekit/commit/ab914dea0c57889ba65c30c3451d6bfe04c502b7) ![](https://prosekit.dev/b/web) ![](https://prosekit.dev/b/lit)

  **Breaking:** `PopoverPopup` now closes when the user presses Escape, clicks outside it, or tabs out of it. Before, it stayed open until the user clicked the trigger again. When it opens from a click, focus moves to the first input or button inside it. When it closes, focus returns to where it was before the popover opened. To keep a popover open, call `event.preventDefault()` on its `openChange` event.
- [`ab914de`](https://github.com/ocavue/prosekit/commit/ab914dea0c57889ba65c30c3451d6bfe04c502b7) ![](https://prosekit.dev/b/web) ![](https://prosekit.dev/b/lit)

  `<PopoverRoot modal>` now works. While the popover is open, the user cannot click or tab to anything outside the popup and its trigger. Before, the prop did nothing.

### Patch Changes

- [`ab914de`](https://github.com/ocavue/prosekit/commit/ab914dea0c57889ba65c30c3451d6bfe04c502b7) ![](https://prosekit.dev/b/web)

  Escape closes a tooltip that opened on hover. Popups stay next to their anchor on a right-to-left page. Removing a prop from a framework component restores the default value of the prop.
- [`ab914de`](https://github.com/ocavue/prosekit/commit/ab914dea0c57889ba65c30c3451d6bfe04c502b7) ![](https://prosekit.dev/b/web)

  `AutocompleteItem` no longer keeps `aria-selected="true"` after the user picks it, and the `valueChange` event of `AutocompletePopup` has the picked value when the user picks the same item again.
- [`ab914de`](https://github.com/ocavue/prosekit/commit/ab914dea0c57889ba65c30c3451d6bfe04c502b7) ![](https://prosekit.dev/b/web)

  After a menu closes, keyboard focus returns to where it was before the menu opened, usually the trigger. Before, focus was lost. Typing a letter in an open menu now moves to the next item whose visible text starts with that letter.

## 0.24.0

### Minor Changes

- [`b91b0f8`](https://github.com/ocavue/prosekit/commit/b91b0f8490294e05c0d87439ac32edc8a3b3e09c) ![](https://prosekit.dev/b/solid)

  `prosekit/solid` now requires Solid 2. Install `solid-js@2` and `@solidjs/web@2`. Solid 1 is no longer supported.

## 0.23.9

### Patch Changes

- [`8c58ce1`](https://github.com/ocavue/prosekit/commit/8c58ce1166ce519423a45b887caed3e0afbefe38) ![](https://prosekit.dev/b/web) ![](https://prosekit.dev/b/extensions)

  Keep the drop indicator visible during scroll.

## 0.23.8

### Patch Changes

- [`faf873f`](https://github.com/ocavue/prosekit/commit/faf873ffc16740076d6081b5222ba156b22535be) ![](https://prosekit.dev/b/core)

  Add `composeStepMaps`, which combines a list of step maps into one step map.
- [`faf873f`](https://github.com/ocavue/prosekit/commit/faf873ffc16740076d6081b5222ba156b22535be) ![](https://prosekit.dev/b/extensions)

  Mark rules now check every changed text block, not only the first one.
- [`faf873f`](https://github.com/ocavue/prosekit/commit/faf873ffc16740076d6081b5222ba156b22535be) ![](https://prosekit.dev/b/pm)

  Update `prosemirror-transform` to `^1.13.0`.

## 0.23.7

### Patch Changes

- [`ba223dd`](https://github.com/ocavue/prosekit/commit/ba223dd65fb7300e005ab1f7232117c89ef5ad2e) ![](https://prosekit.dev/b/web)

  Close the block handle when the pointer moves from the editor onto another element that covers it, such as a dialog.
- [`fc11405`](https://github.com/ocavue/prosekit/commit/fc1140581aaecda22f4a8b08443cab146e13d100) ![](https://prosekit.dev/b/extensions)

  Update `prosemirror-flat-list` to 0.7.8.

## 0.23.6

### Patch Changes

- [`3d70081`](https://github.com/ocavue/prosekit/commit/3d7008122331c2bf2c45be40fe005db319ceeae5) ![](https://prosekit.dev/b/extensions)

  `defineCodeBlockShiki` now accepts a map of themes, such as `{ light: 'github-light', dark: 'github-dark' }`.

## 0.23.5

### Patch Changes

- [`ac58d95`](https://github.com/ocavue/prosekit/commit/ac58d95d17f64b9d0ae02a5c7a9c08bf2c6a4bcb) ![](https://prosekit.dev/b/core)

  `editor.use()` no longer parses the default content again or recreates plugins.
- [`397b3bd`](https://github.com/ocavue/prosekit/commit/397b3bdb2422ada06f1200ed32cbdb40e25ddeb5) ![](https://prosekit.dev/b/extensions)

  Fix an infinite redraw loop in `definePageRendering` with `prosemirror-view` 1.43. The page layout now lives in the plugin state, and ProseMirror updates the `pm-page-chunk` wrappers through decorations. The wrappers no longer change their own attributes.
- [`b7d805e`](https://github.com/ocavue/prosekit/commit/b7d805eb7af7f2fde46e46492ad5efe4d64ef620) ![](https://prosekit.dev/b/core)

  Editors that share an extension no longer share keymaps and event handlers.
- [`ef9eba0`](https://github.com/ocavue/prosekit/commit/ef9eba001c1f523f06545fcb3e2c11526ac2cb86) ![](https://prosekit.dev/b/pm)

  Update ProseMirror dependencies.
- [`dba51cf`](https://github.com/ocavue/prosekit/commit/dba51cfb9af70bf2aee6191eff7dc7feb10e0a8a) ![](https://prosekit.dev/b/core)

  Fix the first typed character losing its marks in a new editor.
- [`582d0c0`](https://github.com/ocavue/prosekit/commit/582d0c0659796cf50089002f245dd4b8a694b762) ![](https://prosekit.dev/b/core)

  `editor.use()` now applies the extension immediately when the editor is not mounted.
- [`775dab3`](https://github.com/ocavue/prosekit/commit/775dab32b33d10a4c8b7d0fdf4d155acd4072558) ![](https://prosekit.dev/b/core)

  Node view and mark view plugins are now reused when other extensions change.

## 0.23.4

### Patch Changes

- [`287c635`](https://github.com/ocavue/prosekit/commit/287c6356543836b4279a380c70bf3f96d3d5e4ba) ![](https://prosekit.dev/b/core)

  Adding or removing extensions now works while the editor is unmounted.

## 0.23.3

### Patch Changes

- [`0d2111c`](https://github.com/ocavue/prosekit/commit/0d2111c57c78a34f89f71b3f48196ab5f9587ba5) ![](https://prosekit.dev/b/extensions)

  Fix an issue where typing in a long paragraph could turn it into a code block or apply a mark to the wrong text.

## 0.23.2

### Patch Changes

- [`12fe3e4`](https://github.com/ocavue/prosekit/commit/12fe3e40b294e59a9b30e310be2ed378ec603433) ![](https://prosekit.dev/b/extensions)

  Fix the blockquote input rule so it only fires when `> ` is typed at the start of a text block. In a text block longer than 500 characters, typing could previously wrap the block in a blockquote and delete the previous character whenever `> ` happened to sit 500 characters before the cursor.

## 0.23.1

### Patch Changes

- [`29e2bf7`](https://github.com/ocavue/prosekit/commit/29e2bf703d2831b7a6d33679a3fdb5777c042c95) ![](https://prosekit.dev/b/core)

  Fix `editor.unmount()` so the editor is unmounted even when the ProseMirror view throws during `destroy()`. The error is still rethrown.

## 0.23.0

### Minor Changes

- [`0116a63`](https://github.com/ocavue/prosekit/commit/0116a638d850b15bf087625cc6d7fd4d8b48ae9a) ![](https://prosekit.dev/b/web) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/svelte)

  Remove `onOpenChange` from `MenuTrigger`, `MenuSubmenuTrigger`, `PopoverTrigger`, `TooltipTrigger`, `TableHandleColumnMenuTrigger`, and `TableHandleRowMenuTrigger`. Use `onOpenChange` on the root instead. Add `onOpenChangeComplete` to the menu, submenu, popover, tooltip, and table handle menu roots.

### Patch Changes

- [`6a22c88`](https://github.com/ocavue/prosekit/commit/6a22c88c845e707bede6268dfe95a368d07af406) ![](https://prosekit.dev/b/pm)

  Update ProseMirror dependencies.
- [`4ec77f9`](https://github.com/ocavue/prosekit/commit/4ec77f93d50f1edb2ea965478594866b3b90abf8) ![](https://prosekit.dev/b/core)

  Fix `defineNodeAttr` and `defineMarkAttr` when `toDOM` returns an array spec whose second element is a child spec, such as `['table', ['tbody', 0]]`. The child is no longer treated as an attrs object.
- [`20dcc8a`](https://github.com/ocavue/prosekit/commit/20dcc8a380173f73af8176e629da2dfe7600b4fe) ![](https://prosekit.dev/b/web) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/svelte)

  Add `onOpenChange` to `TableHandleColumnMenuRoot` and `TableHandleRowMenuRoot`.

## 0.22.4

### Patch Changes

- [`d7e145e`](https://github.com/ocavue/prosekit/commit/d7e145ec04802a57a8c9331f25820a61cfe27aa4) ![](https://prosekit.dev/b/extensions)

  Export `TextBlockInputRuleOptions` and `WrappingInputRuleOptions`, the option types of `defineTextBlockInputRule` and `defineWrappingInputRule`.
- [`17aa4d8`](https://github.com/ocavue/prosekit/commit/17aa4d8614add25a23c8b62b2d61693dde785fa7) ![](https://prosekit.dev/b/extensions)

  Add a `strict` option to `defineListKeymap` so that Tab on the first item of a list does nothing instead of nesting it under a hidden list node.

## 0.22.3

### Patch Changes

- [`e719adb`](https://github.com/ocavue/prosekit/commit/e719adb93f470baea588b324e295843eaa7dad80) ![](https://prosekit.dev/b/extensions)

  An autocomplete rule with `followCursor` now also follows the text cursor when it is moved by a mouse click.
- [`1579c71`](https://github.com/ocavue/prosekit/commit/1579c71048c446454e670395f2b2c338ea1cfed9) ![](https://prosekit.dev/b/pm) ![](https://prosekit.dev/b/extensions)

  Update ProseMirror dependencies.

## 0.22.2

### Patch Changes

- [`9897bb0`](https://github.com/ocavue/prosekit/commit/9897bb092d1b6b2f85806fc7d0f35e3c00d5c2ab) ![](https://prosekit.dev/b/core)

  Add `isWebKit`, which detects Apple's WebKit engine via `navigator.vendor`, matching the check `prosemirror-view` uses for its Safari-specific code paths.

## 0.22.1

### Patch Changes

- [`8f4e1d6`](https://github.com/ocavue/prosekit/commit/8f4e1d6691066158edc7e57d2ffd2c96bd4deaed) ![](https://prosekit.dev/b/core)

  Add `findMarkRange`, which returns the contiguous range of the first mark matching a predicate that touches a resolved position.

## 0.22.0

### Minor Changes

- [`ea024fe`](https://github.com/ocavue/prosekit/commit/ea024fe8721eb838f074dc8a9a75bccfe968b5a3) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/web) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/svelte)

  Add a `followCursor` option to `AutocompleteRule` and a matching `AutocompleteRoot` prop that keep the match end anchored to the text cursor, so cursor movement grows and shrinks the query over existing text instead of dismissing the match.

- [`a04e5e1`](https://github.com/ocavue/prosekit/commit/a04e5e14fc31df85ba75b48641ea12beaaf1e063) ![](https://prosekit.dev/b/web) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/svelte)

  Add a `queryBuilder` prop to `AutocompleteRoot` to customize the query string built from the regex match.

- [`59b7648`](https://github.com/ocavue/prosekit/commit/59b76483cccda6f30eb0c4e87063068f405b3759) ![](https://prosekit.dev/b/core)

  Add `getMarkRange`, which returns the contiguous range of a mark touching a resolved position. A position at either edge of the run counts as touching it, and a neighbouring mark that differs in attributes starts a new run.

- [`45f91d5`](https://github.com/ocavue/prosekit/commit/45f91d5f3d9a0146f144685cb42a93e300fb15ed) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/web)

  Allow `InlinePopoverRoot` to accept a custom `anchor` for popup positioning. When set, the inline popover is positioned against the provided element or virtual element instead of the current text selection.

- [`5e750c7`](https://github.com/ocavue/prosekit/commit/5e750c798588cd94cb1b1c2440bfb809dc4136e0) ![](https://prosekit.dev/b/core)

  Add a `create` method to mark builders (`editor.marks.<name>.create(attrs?)` and the builders returned by `createMarkBuilders`). It returns a bare `Mark` instance with optional, typed attributes, without applying it to any children.

- [`026daed`](https://github.com/ocavue/prosekit/commit/026daedafa6ecfd7f429d56a2f40d5113946ab47) ![](https://prosekit.dev/b/core)

  Add `createNodeBuilders` and `createMarkBuilders`, which turn a schema into typed node and mark factory functions without needing an editor instance. They behave like `editor.nodes` and `editor.marks` but omit `isActive`, so they are convenient for building documents in tests or on the server.

- [`2800bb4`](https://github.com/ocavue/prosekit/commit/2800bb4d7ee79cc4f236e9595e1d07570b7789b8) ![](https://prosekit.dev/b/extensions)

  Add a `setSearchQuery` command that updates the search query and selects the first match at or after the caret, plus `getSearchStatus` and `defineSearchStatusHandler` for rendering a match counter. `defineSearchQuery` can now be called without options to store an empty query.

- [`625bba6`](https://github.com/ocavue/prosekit/commit/625bba60995c316dd5a4a1c89d10bb2dc995da9f) ![](https://prosekit.dev/b/extensions)

  Add `triggerAutocomplete` to open the autocomplete menu programmatically.

### Patch Changes

- [`03186d7`](https://github.com/ocavue/prosekit/commit/03186d74c46ad9f038e7d2bc9f5a478325ce6ad0) ![](https://prosekit.dev/b/web)

  Write ProseMirror-native clipboard data (`data-pm-slice` HTML and plain text) when dragging a block with the block handle, so a drop into another editor keeps the block intact, and clear the stale `dragging` state on the source view after the drag ends.

- [`bb984ad`](https://github.com/ocavue/prosekit/commit/bb984adf38501d6e4d7ecb279a51bc2f5954969e) ![](https://prosekit.dev/b/web)

  Avoid focusing the editor view from the block handle after the view has been destroyed.

- [`5ff866e`](https://github.com/ocavue/prosekit/commit/5ff866e0376440461a58477bf557758893823836) ![](https://prosekit.dev/b/web)

  Position the drop indicator relative to its offset parent.

- [`8f6f498`](https://github.com/ocavue/prosekit/commit/8f6f498827e5b7e7aedbfa56b75bc55c82ef7a51) ![](https://prosekit.dev/b/extensions)

  Export the following list command functions:
  - `dedentList`
  - `indentList`
  - `moveList`
  - `splitList`
  - `toggleCollapsed`
  - `unwrapList`
  - `toggleList`
  - `wrapInList`
  - `insertList`

- [`c9a3e30`](https://github.com/ocavue/prosekit/commit/c9a3e30bad0afe4948ecb325d8a02d8258cc8dee) ![](https://prosekit.dev/b/extensions)

  Export the following table command functions:
  - `deleteTable`
  - `deleteTableColumn`
  - `deleteTableRow`
  - `addTableColumnBefore`
  - `addTableColumnAfter`
  - `addTableRowAbove`
  - `addTableRowBelow`
  - `mergeTableCells`
  - `splitTableCell`
  - `deleteCellSelection`

- [`b62da03`](https://github.com/ocavue/prosekit/commit/b62da03a2df1aa498cee2e6bd3ac022ec8863aa1) ![](https://prosekit.dev/b/extensions)

  Recognize the rendered `<div>` wrapper in the `horizontalRule` node's `parseDOM`. Its `toDOM` renders `['div', ['hr']]`, but `parseDOM` only matched `hr`, so an attribute added with `defineNodeAttr` (written onto the outer `<div>`) was dropped when the node was parsed back from the DOM. The node now parses its own rendered output, with a bare `<hr>` kept as a fallback.

- [`c2e94f9`](https://github.com/ocavue/prosekit/commit/c2e94f9863203d8662e29e576f0f7f4086fd863d) ![](https://prosekit.dev/b/extensions)

  Guard the `---` horizontal rule input rule against parents that cannot hold a horizontal rule.

- [`e6747b3`](https://github.com/ocavue/prosekit/commit/e6747b3ead70e85fb46ce53e021c03d6705c3d80) ![](https://prosekit.dev/b/extensions)

  Typing `---` in an otherwise-empty block (e.g. an empty list item) now replaces that block with the horizontal rule instead of inserting the rule inside it.

- [`e9ab4f4`](https://github.com/ocavue/prosekit/commit/e9ab4f4e23b631660db99e064b7e1102364cac1a) ![](https://prosekit.dev/b/extensions)

  Construct lookbehind trigger expressions with `new RegExp` so that modules still parse on engines without lookbehind support.

- [`0659db8`](https://github.com/ocavue/prosekit/commit/0659db81cf04f29615f9cda974714d72520fc0e1) ![](https://prosekit.dev/b/basic) ![](https://prosekit.dev/b/core) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/pm) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/web)

  Remove the redundant `typesVersions` field from the published `package.json` files. TypeScript resolves type declarations from the `exports` field, so this field is no longer needed.

- [`1e55d8c`](https://github.com/ocavue/prosekit/commit/1e55d8c4aafaf91eb007ff65b6c67026c4019c31) ![](https://prosekit.dev/b/web)

  Fix `<prosekit-resizable-root>` collapsing portrait images (aspect ratio `< 1`) in WebKit.

- [`53bd4e7`](https://github.com/ocavue/prosekit/commit/53bd4e71c3aaeba7bd6c3cd3fca5c7758aafa2de) ![](https://prosekit.dev/b/web)

  Work around a WebKit bug where `compositionend` event fires before the committing `keydown` event.

- [`ca473f1`](https://github.com/ocavue/prosekit/commit/ca473f1f90d838b2ff8ee8b108185280f520cde6) ![](https://prosekit.dev/b/extensions)

  Add `defineTableEditingPlugin` and `defineColumnResizingPlugin` for composing table plugins individually.

- [`2a22b7d`](https://github.com/ocavue/prosekit/commit/2a22b7dcd816ca0971def535805471661858e712) ![](https://prosekit.dev/b/web)

  Keep the table handles and an open handle menu visible while scrolling.

- [`08d3aa4`](https://github.com/ocavue/prosekit/commit/08d3aa4178d88a79d82d69da87d4800635c82013) ![](https://prosekit.dev/b/pm)

  Update dependencies.

- [`af8d4af`](https://github.com/ocavue/prosekit/commit/af8d4af3282ae60c3ba27123c40cf148e43528dd) ![](https://prosekit.dev/b/pm)

  Update dependencies.

- [`40fe63a`](https://github.com/ocavue/prosekit/commit/40fe63ad585cf90f23b7d1591c2749caf03a8f22) ![](https://prosekit.dev/b/pm)

  Update dependencies.

- [`6238c0b`](https://github.com/ocavue/prosekit/commit/6238c0bd39a5354dac119c80cd5a93ad42966fd3) ![](https://prosekit.dev/b/pm)

  Update dependencies.

- [`d1abca7`](https://github.com/ocavue/prosekit/commit/d1abca7a5ffeb9e3987d18980079daf750b40e2f) ![](https://prosekit.dev/b/extensions)

  Clear virtual-selection decorations before primary pointer focus so the browser can place the selection without a decoration DOM update race.

## 0.22.0-beta.25

### Patch Changes

- [`53bd4e7`](https://github.com/ocavue/prosekit/commit/53bd4e71c3aaeba7bd6c3cd3fca5c7758aafa2de) ![](https://prosekit.dev/b/web)

  Work around a WebKit bug where `compositionend` event fires before the committing `keydown` event.

## 0.22.0-beta.24

### Minor Changes

- [`2800bb4`](https://github.com/ocavue/prosekit/commit/2800bb4d7ee79cc4f236e9595e1d07570b7789b8) ![](https://prosekit.dev/b/extensions)

  Add a `setSearchQuery` command that updates the search query and selects the first match at or after the caret, plus `getSearchStatus` and `defineSearchStatusHandler` for rendering a match counter. `defineSearchQuery` can now be called without options to store an empty query.

## 0.22.0-beta.23

### Patch Changes

- [`6238c0b`](https://github.com/ocavue/prosekit/commit/6238c0bd39a5354dac119c80cd5a93ad42966fd3) ![](https://prosekit.dev/b/pm)

  Update dependencies.

## 0.22.0-beta.22

### Patch Changes

- [`d1abca7`](https://github.com/ocavue/prosekit/commit/d1abca7a5ffeb9e3987d18980079daf750b40e2f) ![](https://prosekit.dev/b/extensions)

  Clear virtual-selection decorations before primary pointer focus so the browser can place the selection without a decoration DOM update race.

## 0.22.0-beta.21

### Patch Changes

- [`e9ab4f4`](https://github.com/ocavue/prosekit/commit/e9ab4f4e23b631660db99e064b7e1102364cac1a) ![](https://prosekit.dev/b/extensions)

  Construct lookbehind trigger expressions with `new RegExp` so that modules still parse on engines without lookbehind support.

- [`40fe63a`](https://github.com/ocavue/prosekit/commit/40fe63ad585cf90f23b7d1591c2749caf03a8f22) ![](https://prosekit.dev/b/pm)

  Update dependencies.

## 0.22.0-beta.20

### Minor Changes

- [`ea024fe`](https://github.com/ocavue/prosekit/commit/ea024fe8721eb838f074dc8a9a75bccfe968b5a3) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/web) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/svelte)

  Add a `followCursor` option to `AutocompleteRule` and a matching `AutocompleteRoot` prop that keep the match end anchored to the text cursor, so cursor movement grows and shrinks the query over existing text instead of dismissing the match.

### Patch Changes

- [`03186d7`](https://github.com/ocavue/prosekit/commit/03186d74c46ad9f038e7d2bc9f5a478325ce6ad0) ![](https://prosekit.dev/b/web)

  Write ProseMirror-native clipboard data (`data-pm-slice` HTML and plain text) when dragging a block with the block handle, so a drop into another editor keeps the block intact, and clear the stale `dragging` state on the source view after the drag ends.

## 0.22.0-beta.19

### Patch Changes

- [`e6747b3`](https://github.com/ocavue/prosekit/commit/e6747b3ead70e85fb46ce53e021c03d6705c3d80) ![](https://prosekit.dev/b/extensions)

  Typing `---` in an otherwise-empty block (e.g. an empty list item) now replaces that block with the horizontal rule instead of inserting the rule inside it.

## 0.22.0-beta.18

### Patch Changes

- [`1ed0635`](https://github.com/ocavue/prosekit/commit/1ed063562a03866e4f6427ffdd30fcf421310460) ![](https://prosekit.dev/b/extensions)

  Fix `defineVirtualSelection` leaving a stale native selection visible on top of the virtual selection after the editor loses focus.

## 0.22.0-beta.17

### Patch Changes

- [`2a22b7d`](https://github.com/ocavue/prosekit/commit/2a22b7dcd816ca0971def535805471661858e712) ![](https://prosekit.dev/b/web)

  Keep the table handles and an open handle menu visible while scrolling.

## 0.22.0-beta.16

### Patch Changes

- [`af8d4af`](https://github.com/ocavue/prosekit/commit/af8d4af3282ae60c3ba27123c40cf148e43528dd) ![](https://prosekit.dev/b/pm)

  Update dependencies.

## 0.22.0-beta.15

### Patch Changes

- [`1e55d8c`](https://github.com/ocavue/prosekit/commit/1e55d8c4aafaf91eb007ff65b6c67026c4019c31) ![](https://prosekit.dev/b/web)

  Fix `<prosekit-resizable-root>` collapsing portrait images (aspect ratio `< 1`) in WebKit.

## 0.22.0-beta.14

### Minor Changes

- [`a04e5e1`](https://github.com/ocavue/prosekit/commit/a04e5e14fc31df85ba75b48641ea12beaaf1e063) ![](https://prosekit.dev/b/web) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/svelte)

  Add a `queryBuilder` prop to `AutocompleteRoot` to customize the query string built from the regex match.

## 0.22.0-beta.13

### Patch Changes

- [`0659db8`](https://github.com/ocavue/prosekit/commit/0659db81cf04f29615f9cda974714d72520fc0e1) ![](https://prosekit.dev/b/basic) ![](https://prosekit.dev/b/core) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/pm) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/web)

  Remove the redundant `typesVersions` field from the published `package.json` files. TypeScript resolves type declarations from the `exports` field, so this field is no longer needed.

## 0.22.0-beta.12

### Patch Changes

- [`c2e94f9`](https://github.com/ocavue/prosekit/commit/c2e94f9863203d8662e29e576f0f7f4086fd863d) ![](https://prosekit.dev/b/extensions)

  Guard the `---` horizontal rule input rule against parents that cannot hold a horizontal rule.

## 0.22.0-beta.11

### Minor Changes

- [`625bba6`](https://github.com/ocavue/prosekit/commit/625bba60995c316dd5a4a1c89d10bb2dc995da9f) ![](https://prosekit.dev/b/extensions)

  Add `triggerAutocomplete` to open the autocomplete menu programmatically.

## 0.22.0-beta.10

### Minor Changes

- [`ccc2946`](https://github.com/ocavue/prosekit/commit/ccc29469db4ad4bf5e2c1bdde14817e424f3eba7) ![](https://prosekit.dev/b/extensions)

  Add `triggerAutocomplete`, a command that re-scans the text before the cursor and opens the autocomplete menu if a rule matches.

## 0.22.0-beta.9

### Patch Changes

- [`8f6f498`](https://github.com/ocavue/prosekit/commit/8f6f498827e5b7e7aedbfa56b75bc55c82ef7a51) ![](https://prosekit.dev/b/extensions)

  Export the following list command functions:
  - `dedentList`
  - `indentList`
  - `moveList`
  - `splitList`
  - `toggleCollapsed`
  - `unwrapList`
  - `toggleList`
  - `wrapInList`
  - `insertList`

## 0.22.0-beta.8

### Patch Changes

- [`5ff866e`](https://github.com/ocavue/prosekit/commit/5ff866e0376440461a58477bf557758893823836) ![](https://prosekit.dev/b/web)

  Position the drop indicator relative to its offset parent.

## 0.22.0-beta.7

### Patch Changes

- [`c9a3e30`](https://github.com/ocavue/prosekit/commit/c9a3e30bad0afe4948ecb325d8a02d8258cc8dee) ![](https://prosekit.dev/b/extensions)

  Export the following table command functions:
  - `deleteTable`
  - `deleteTableColumn`
  - `deleteTableRow`
  - `addTableColumnBefore`
  - `addTableColumnAfter`
  - `addTableRowAbove`
  - `addTableRowBelow`
  - `mergeTableCells`
  - `splitTableCell`
  - `deleteCellSelection`

## 0.22.0-beta.6

### Patch Changes

- [`b62da03`](https://github.com/ocavue/prosekit/commit/b62da03a2df1aa498cee2e6bd3ac022ec8863aa1) ![](https://prosekit.dev/b/extensions)

  Recognize the rendered `<div>` wrapper in the `horizontalRule` node's `parseDOM`. Its `toDOM` renders `['div', ['hr']]`, but `parseDOM` only matched `hr`, so an attribute added with `defineNodeAttr` (written onto the outer `<div>`) was dropped when the node was parsed back from the DOM. The node now parses its own rendered output, with a bare `<hr>` kept as a fallback.

## 0.22.0-beta.5

### Patch Changes

- [`bb984ad`](https://github.com/ocavue/prosekit/commit/bb984adf38501d6e4d7ecb279a51bc2f5954969e) ![](https://prosekit.dev/b/web)

  Avoid focusing the editor view from the block handle after the view has been destroyed.

## 0.22.0-beta.4

### Patch Changes

- [`08d3aa4`](https://github.com/ocavue/prosekit/commit/08d3aa4178d88a79d82d69da87d4800635c82013) ![](https://prosekit.dev/b/pm)

  Update dependencies.

## 0.22.0-beta.3

### Minor Changes

- [`59b7648`](https://github.com/ocavue/prosekit/commit/59b76483cccda6f30eb0c4e87063068f405b3759) ![](https://prosekit.dev/b/core)

  Add `getMarkRange`, which returns the contiguous range of a mark touching a resolved position. A position at either edge of the run counts as touching it, and a neighbouring mark that differs in attributes starts a new run.

## 0.22.0-beta.2

### Minor Changes

- [`5e750c7`](https://github.com/ocavue/prosekit/commit/5e750c798588cd94cb1b1c2440bfb809dc4136e0) ![](https://prosekit.dev/b/core)

  Add a `create` method to mark builders (`editor.marks.<name>.create(attrs?)` and the builders returned by `createMarkBuilders`). It returns a bare `Mark` instance with optional, typed attributes, without applying it to any children.

## 0.22.0-beta.1

### Minor Changes

- [`026daed`](https://github.com/ocavue/prosekit/commit/026daedafa6ecfd7f429d56a2f40d5113946ab47) ![](https://prosekit.dev/b/core)

  Add `createNodeBuilders` and `createMarkBuilders`, which turn a schema into typed node and mark factory functions without needing an editor instance. They behave like `editor.nodes` and `editor.marks` but omit `isActive`, so they are convenient for building documents in tests or on the server.

## 0.22.0-beta.0

### Minor Changes

- [`45f91d5`](https://github.com/ocavue/prosekit/commit/45f91d5f3d9a0146f144685cb42a93e300fb15ed) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/web)

  Allow `InlinePopoverRoot` to accept a custom `anchor` for popup positioning. When set, the inline popover is positioned against the provided element or virtual element instead of the current text selection.

### Patch Changes

- [`ca473f1`](https://github.com/ocavue/prosekit/commit/ca473f1f90d838b2ff8ee8b108185280f520cde6) ![](https://prosekit.dev/b/extensions)

  Add `defineTableEditingPlugin` and `defineColumnResizingPlugin` for composing table plugins individually.

## 0.21.4

### Patch Changes

- [`eb29f6a`](https://github.com/ocavue/prosekit/commit/eb29f6a3026094aa0c4f1a23f837665d851e2467) ![](https://prosekit.dev/b/pm)

  Add `EditorNode` and `EditorFragment` as aliases for ProseMirror's `Node` and `Fragment`.

- [`64f0066`](https://github.com/ocavue/prosekit/commit/64f006618eb04137c9f1f85bf0a6f4362ad27c7d) ![](https://prosekit.dev/b/core) ![](https://prosekit.dev/b/extensions)

  `definePasteRule` and `defineMarkPasteRule` can now be imported from `prosekit/core`.

## 0.21.3

### Patch Changes

- [`097bc7b`](https://github.com/ocavue/prosekit/commit/097bc7b918232a7559a7619a92e58be3df06494e) ![](https://prosekit.dev/b/extensions)

  Add `defineCodeBlockPreviewPlugin()` and `isCodeBlockPreviewHiddenDecoration()` to `prosekit/extensions/code-block`. A node view for `codeBlock` can use them to swap between an editable source view and a rendered view based on whether the cursor is inside.

## 0.21.2

### Patch Changes

- [`6fda244`](https://github.com/ocavue/prosekit/commit/6fda244b9e9fb2aa0a75a244e0b3bc2bdb734a35) ![](https://prosekit.dev/b/extensions)

  Add font-family extension.

## 0.21.1

### Patch Changes

- [`031c430`](https://github.com/ocavue/prosekit/commit/031c4301cd8240c7674e88ea90a6feae5a916aef) ![](https://prosekit.dev/b/core)

  Add the `extractSelection` test utility to `prosekit/core/test`, which reads the `<a>`/`<b>` selection tokens from a tagged ProseMirror document and returns the corresponding `Selection`.

## 0.21.0

### Minor Changes

- [`8213beb`](https://github.com/ocavue/prosekit/commit/8213bebc6d1edf37c9f6af6660ee6089523710db) ![](https://prosekit.dev/b/extensions)

  Add subscript and superscript extensions.

- [`b0327c2`](https://github.com/ocavue/prosekit/commit/b0327c2a78046c459ec90e9dbdef6cc8999f1648) ![](https://prosekit.dev/b/extensions)

  Add highlight extension.

### Patch Changes

- [`b8bf3b6`](https://github.com/ocavue/prosekit/commit/b8bf3b627c7561014f93003a3700cc98e7e70f51) ![](https://prosekit.dev/b/pm)

  Update dependencies.

## 0.20.2

### Patch Changes

- [`da8e84b`](https://github.com/ocavue/prosekit/commit/da8e84b9fc40fad007746746a1e5fbab33fbd968) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/web)

  Allow `AutocompleteRoot` to accept a custom `anchor` for popup positioning.

## 0.20.1

### Patch Changes

- [`e6ba453`](https://github.com/ocavue/prosekit/commit/e6ba4536af2d07aea24d6748a04583cce3f87a11) ![](https://prosekit.dev/b/lit)

  Add Lit entry points to the side effect list to prevent tree shaking from removing them.

## 0.20.0

### Minor Changes

- [`ca3087e`](https://github.com/ocavue/prosekit/commit/ca3087e703265d174da1aa4b8196678f079b46b7) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/web)

  **Breaking change**: the component library has been rewritten. Every overlay-based component has been split into smaller, composable parts (`Root`, `Trigger`, `Positioner`, `Popup`, ...), and the previous single-component APIs no longer exist. Several prop locations and event payloads have changed as well. If you use any of the overlay primitives, please read the migration guide below carefully.

  ## Why this change?

  Splitting each overlay primitive into a `Root` / `Trigger` / `Positioner` / `Popup` anatomy unlocks proper enter and exit animations, which the previous single-component API could not express cleanly. The `Popup` is now a separate element from the `Positioner`, so you can apply transforms, opacity transitions, and CSS animations to the `Popup` without fighting the absolute positioning that `Positioner` controls.

  The mount state is exposed as a `data-state` attribute on the `Popup` (values: `"open"` or `"closed"`), and the element stays in the DOM long enough for an exit animation to finish before it is removed. That means smoother enter and exit animations are possible.

  ## Common patterns

  Every primitive that has been split into anatomy parts follows the same conventions. Knowing them once before reading the per-component sections below makes the migration much easier:
  - **Floating-element positioning props** (`placement`, `offset`, ...) live on the `Positioner` part.
  - **`open`, `defaultOpen`, `disabled`** live on the `Root` part.
  - **`openOnHover`, `delay`, `closeDelay`** for popovers and tooltips live on the `Trigger` part. `PopoverTrigger` and `TooltipTrigger` also expose their own `onOpenChange` callback in addition to the one on `Root`, so you can listen for hover-driven open changes directly on the trigger.
  - **Visual styling** (`className` / `class`, `data-*`, ...) for the floating element belongs on the `Popup` part rather than the old `Content` / single component.
  - **Event callbacks now receive an event object instead of a plain value.** Each `*Change` event now dispatches a dedicated `Event` subclass (`OpenChangeEvent`, `QueryChangeEvent`, `ValueChangeEvent`, ...) whose payload is exposed on the standard `detail` property of the event:
    - `onOpenChange={(open) => ...}` becomes `onOpenChange={(event) => ... event.detail ...}`
    - `onQueryChange={(query) => ...}` becomes `onQueryChange={(event) => ... event.detail ...}`
    - `onValueChange={(value) => ...}` becomes `onValueChange={(event) => ... event.detail ...}`

  ## New `Menu` component

  A brand new menu primitive has been added under a new entrypoint, `prosekit/<framework>/menu`. It exports `MenuRoot`, `MenuTrigger`, `MenuPositioner`, `MenuPopup`, and `MenuItem`, plus `MenuSubmenuRoot` and `MenuSubmenuTrigger` for nested menus. It is the recommended building block for any in-editor menu, and the new table handle column / row menus are built on top of it.

  ```jsx
  import { MenuItem, MenuPopup, MenuPositioner, MenuRoot, MenuSubmenuRoot, MenuSubmenuTrigger, MenuTrigger } from 'prosekit/react/menu'

  <MenuRoot>
    <MenuTrigger>...</MenuTrigger>
    <MenuPositioner>
      <MenuPopup>
        <MenuItem>...</MenuItem>

        <MenuSubmenuRoot>
          <MenuSubmenuTrigger>...</MenuSubmenuTrigger>
          <MenuPositioner>
            <MenuPopup>
              <MenuItem>...</MenuItem>
            </MenuPopup>
          </MenuPositioner>
        </MenuSubmenuRoot>
      </MenuPopup>
    </MenuPositioner>
  </MenuRoot>
  ```

  ## Item focus styling: `data-focused` is now `data-highlighted`

  The currently keyboard-focused item in a listbox or menu is now marked with a `data-highlighted` attribute instead of the old `data-focused` attribute. This affects `AutocompleteItem` (which previously used `data-focused`) and the new `MenuItem`. The old `TableHandlePopoverItem` also used `data-focused`; its replacement, `MenuItem`, uses `data-highlighted`.

  If you styled the active item via `[data-focused]` (including Tailwind variants such as `data-focused:bg-slate-100`), rename the selector or variant:

  ```diff
  - .my-item[data-focused] { background: var(--slate-100); }
  + .my-item[data-highlighted] { background: var(--slate-100); }
  ```

  ```diff
  - <AutocompleteItem className="data-focused:bg-slate-100" ... />
  + <AutocompleteItem className="data-highlighted:bg-slate-100" ... />
  ```

  ## Migration guide

  The sections below walk through each primitive in detail. The examples are written in React, but the same anatomy and prop locations apply to Vue, Svelte, Solid, Preact, and Lit. Only the binding syntax differs.

  ### Migrating `Popover`
  - **Removed**: `PopoverContent`
  - **Added**: `PopoverPositioner`, `PopoverPopup`

  ```diff
  - import {
  -   PopoverContent,
  -   PopoverRoot,
  -   PopoverTrigger,
  - } from 'prosekit/react/popover'
  + import {
  +   PopoverPopup,
  +   PopoverPositioner,
  +   PopoverRoot,
  +   PopoverTrigger,
  + } from 'prosekit/react/popover'

  - <PopoverRoot open={open} onOpenChange={(open) => setOpen(open)}>
  + <PopoverRoot open={open} onOpenChange={(event) => setOpen(event.detail)}>
      <PopoverTrigger>...</PopoverTrigger>
  -   <PopoverContent placement="bottom" className="my-popover">...</PopoverContent>
  +   <PopoverPositioner placement="bottom">
  +     <PopoverPopup className="my-popover">...</PopoverPopup>
  +   </PopoverPositioner>
    </PopoverRoot>
  ```

  ### Migrating `InlinePopover`
  - **Removed**: `InlinePopover`
  - **Added**: `InlinePopoverRoot`, `InlinePopoverPositioner`, `InlinePopoverPopup`

  ```diff
  - import { InlinePopover } from 'prosekit/react/inline-popover'
  + import {
  +   InlinePopoverPopup,
  +   InlinePopoverPositioner,
  +   InlinePopoverRoot,
  + } from 'prosekit/react/inline-popover'

  - <InlinePopover
  -   placement="bottom"
  -   className="my-popover"
  -   open={open}
  -   onOpenChange={(open) => { setOpen(open) }}
  - >
  -   ...
  - </InlinePopover>
  + <InlinePopoverRoot
  +   open={open}
  +   onOpenChange={(event) => { setOpen(event.detail) }}
  + >
  +   <InlinePopoverPositioner placement="bottom">
  +     <InlinePopoverPopup className="my-popover">
  +       ...
  +     </InlinePopoverPopup>
  +   </InlinePopoverPositioner>
  + </InlinePopoverRoot>
  ```

  ### Migrating `Tooltip`
  - **Removed**: `TooltipContent`
  - **Added**: `TooltipPositioner`, `TooltipPopup`

  ```diff
  - import {
  -   TooltipContent,
  -   TooltipRoot,
  -   TooltipTrigger,
  - } from 'prosekit/react/tooltip'
  + import {
  +   TooltipPopup,
  +   TooltipPositioner,
  +   TooltipRoot,
  +   TooltipTrigger,
  + } from 'prosekit/react/tooltip'

  - <TooltipRoot>
  -   <TooltipTrigger>...</TooltipTrigger>
  -   <TooltipContent className="my-tooltip">...</TooltipContent>
  - </TooltipRoot>
  + <TooltipRoot>
  +   <TooltipTrigger>...</TooltipTrigger>
  +   <TooltipPositioner>
  +     <TooltipPopup className="my-tooltip">...</TooltipPopup>
  +   </TooltipPositioner>
  + </TooltipRoot>
  ```

  ### Migrating `BlockHandle`
  - **Removed**: `BlockHandlePopover`
  - **Added**: `BlockHandleRoot`, `BlockHandlePositioner`, `BlockHandlePopup`

  ```diff
  - import {
  -   BlockHandleAdd,
  -   BlockHandleDraggable,
  -   BlockHandlePopover,
  - } from 'prosekit/react/block-handle'
  + import {
  +   BlockHandleAdd,
  +   BlockHandleDraggable,
  +   BlockHandlePopup,
  +   BlockHandlePositioner,
  +   BlockHandleRoot,
  + } from 'prosekit/react/block-handle'

  - <BlockHandlePopover
  -   placement="left"
  -   className="my-handle"
  -   onStateChange={...}
  - >
  -   <BlockHandleAdd>...</BlockHandleAdd>
  -   <BlockHandleDraggable>...</BlockHandleDraggable>
  - </BlockHandlePopover>
  + <BlockHandleRoot
  +   onStateChange={...}
  + >
  +   <BlockHandlePositioner placement="left">
  +     <BlockHandlePopup className="my-handle">
  +       <BlockHandleAdd>...</BlockHandleAdd>
  +       <BlockHandleDraggable>...</BlockHandleDraggable>
  +     </BlockHandlePopup>
  +   </BlockHandlePositioner>
  + </BlockHandleRoot>
  ```

  ### Migrating `Autocomplete`
  - **Removed**: `AutocompletePopover`, `AutocompleteList`
  - **Added**: `AutocompleteRoot`, `AutocompletePositioner`, `AutocompletePopup`

  ```diff
  - import {
  -   AutocompleteList,
  -   AutocompletePopover,
  - } from 'prosekit/react/autocomplete'
  + import {
  +   AutocompletePopup,
  +   AutocompletePositioner,
  +   AutocompleteRoot,
  + } from 'prosekit/react/autocomplete'

  - <AutocompletePopover
  -   regex={regex}
  -   className="my-menu"
  -   onQueryChange={(query) => setQuery(query)}
  - >
  -   <AutocompleteList onValueChange={(value) => setValue(value)}>
  -     <AutocompleteItem ... />
  -     <AutocompleteEmpty ... />
  -   </AutocompleteList>
  - </AutocompletePopover>
  + <AutocompleteRoot
  +   regex={regex}
  +   onQueryChange={(event) => setQuery(event.detail)}
  +   onValueChange={(event) => setValue(event.detail)}
  + >
  +   <AutocompletePositioner>
  +     <AutocompletePopup className="my-menu">
  +       <AutocompleteItem ... />
  +       <AutocompleteEmpty ... />
  +     </AutocompletePopup>
  +   </AutocompletePositioner>
  + </AutocompleteRoot>
  ```

  ### Migrating `TableHandle`
  - **Removed**: `TableHandleColumnRoot`, `TableHandleColumnTrigger`, `TableHandleRowRoot`, `TableHandleRowTrigger`, `TableHandlePopoverContent`, `TableHandlePopoverItem`
  - **Added**: `TableHandleColumnPositioner`, `TableHandleColumnPopup`, `TableHandleColumnMenuRoot`, `TableHandleColumnMenuTrigger`, `TableHandleRowPositioner`, `TableHandleRowPopup`, `TableHandleRowMenuRoot`, `TableHandleRowMenuTrigger`

  The contents of the column / row menu are no longer a fixed pair of `TableHandlePopoverContent` / `TableHandlePopoverItem`. Build your menu yourself using the new `Menu*` parts from `prosekit/<framework>/menu`.

  ```diff
  - import {
  -   TableHandleColumnRoot,
  -   TableHandleColumnTrigger,
  -   TableHandleDragPreview,
  -   TableHandleDropIndicator,
  -   TableHandlePopoverContent,
  -   TableHandlePopoverItem,
  -   TableHandleRoot,
  -   TableHandleRowRoot,
  -   TableHandleRowTrigger,
  - } from 'prosekit/react/table-handle'
  + import {
  +   TableHandleColumnMenuRoot,
  +   TableHandleColumnMenuTrigger,
  +   TableHandleColumnPopup,
  +   TableHandleColumnPositioner,
  +   TableHandleDragPreview,
  +   TableHandleDropIndicator,
  +   TableHandleRoot,
  +   TableHandleRowMenuRoot,
  +   TableHandleRowMenuTrigger,
  +   TableHandleRowPopup,
  +   TableHandleRowPositioner,
  + } from 'prosekit/react/table-handle'
  + import {
  +   MenuItem,
  +   MenuPopup,
  +   MenuPositioner,
  + } from 'prosekit/react/menu'

    <TableHandleRoot>
      <TableHandleDragPreview />
      <TableHandleDropIndicator />
  -   <TableHandleColumnRoot>
  -     <TableHandleColumnTrigger>...</TableHandleColumnTrigger>
  -     <TableHandlePopoverContent>
  -       <TableHandlePopoverItem onSelect={...}>Insert Left</TableHandlePopoverItem>
  -       ...
  -     </TableHandlePopoverContent>
  -   </TableHandleColumnRoot>
  +   <TableHandleColumnPositioner>
  +     <TableHandleColumnPopup>
  +       <TableHandleColumnMenuRoot>
  +         <TableHandleColumnMenuTrigger>...</TableHandleColumnMenuTrigger>
  +         <MenuPositioner>
  +           <MenuPopup>
  +             <MenuItem onSelect={...}>Insert Left</MenuItem>
  +             ...
  +           </MenuPopup>
  +         </MenuPositioner>
  +       </TableHandleColumnMenuRoot>
  +     </TableHandleColumnPopup>
  +   </TableHandleColumnPositioner>

      {/* Same shape for the row tree, using TableHandleRow* + Menu* parts */}
    </TableHandleRoot>
  ```

## 0.19.0

### Minor Changes

- [`4e3f888`](https://github.com/ocavue/prosekit/commit/4e3f88861f9a458dc245ac81cf23ea6dc0bd7c21) ![](https://prosekit.dev/b/core)

  `Priority` is now a plain object instead of a TypeScript enum.

  Most code can keep using `Priority.lowest` to `Priority.highest` as before.
  If you relied on enum reverse mapping like `Priority[2]`, replace it with your own map/array.

- [`4771dfd`](https://github.com/ocavue/prosekit/commit/4771dfdbcffb827b21b6c8aa86fa64ebbd443801) ![](https://prosekit.dev/b/extensions)

  Add page extension with two new functions:
  - `definePageRendering()` — renders content in fixed-size pages with configurable width, height, and margins.
  - `definePageBreak()` — adds a `pageBreak` node with an `insertPageBreak` command and keyboard shortcut.

- [`a5c10f7`](https://github.com/ocavue/prosekit/commit/a5c10f7f153dd98dfc2561b8c7832b23a8804c13) ![](https://prosekit.dev/b/basic)

  Rewrite `prosekit/basic/typography.css`. Heading margins, paragraph spacing, and list marker positions have changed significantly. If your layout depends on the previous spacing, you can download the old stylesheet from [prosekit@0.18.4/basic/typography.css](https://unpkg.com/prosekit@0.18.4/basic/typography.css).

### Patch Changes

- [`3963c60`](https://github.com/ocavue/prosekit/commit/3963c606f83b089bb010627ace8d546f61ed8390) ![](https://prosekit.dev/b/web)

  Fix an issue where the drag preview had poor performance when dragging elements with many children (e.g., syntax-highlighted code blocks).

## 0.18.4

### Patch Changes

- [`c91074e`](https://github.com/ocavue/prosekit/commit/c91074e27b3608b3e3da0cfe36b65f32a99e472f) ![](https://prosekit.dev/b/svelte)

  Fix relative imports in Svelte components.

## 0.18.3

### Patch Changes

- [`29196a1`](https://github.com/ocavue/prosekit/commit/29196a149cf2a67cbd6e5d90c14527959c368e11) ![](https://prosekit.dev/b/extensions)

  `mathBlock` nodes now also receive syntax highlighting when you use the `defineCodeBlockShiki()` extension with its default configuration (where `nodeTypes` includes both `codeBlock` and `mathBlock`). If you want to keep highlighting only code blocks, pass `['codeBlock']` explicitly as `nodeTypes` to `defineCodeBlockShiki()`.

- [`73e05c2`](https://github.com/ocavue/prosekit/commit/73e05c22becc79c5723fdce5b16218858e670883) ![](https://prosekit.dev/b/basic)

  `prosekit/basic/typography.css` now has styles for `mathInline` nodes. When the text cursor is inside a `mathInline` node, the source code is shown with a `$` prefix and suffix.

- [`7eec87b`](https://github.com/ocavue/prosekit/commit/7eec87bb2f8f8f3a93a20aeafaaf1616337fc28a) ![](https://prosekit.dev/b/extensions)

  Fix a text cursor placement issue when navigating into a `mathInline` node using keyboard arrow keys.

## 0.18.2

### Patch Changes

- [`fcd903b`](https://github.com/ocavue/prosekit/commit/fcd903b0eb3a96c7144119e06708f45e42ca45d6) ![](https://prosekit.dev/b/extensions)

  Add `prosekit/extensions/math` with support for inline and block math equations. It can work with any renderer like [KaTeX](https://katex.org/) or [Temml](https://temml.org/).

## 0.18.1

### Patch Changes

- [`b5ed964`](https://github.com/ocavue/prosekit/commit/b5ed964ceeea5308cd4ac445c6491748cff1c384) ![](https://prosekit.dev/b/svelte)

  Fix an issue where Svelte runtime error `state_unsafe_mutation` is thrown when rendering and unmounting an editor conditionally.

## 0.18.0

### Minor Changes

- [`04ccc36`](https://github.com/ocavue/prosekit/commit/04ccc3695b244cd82e01b58f119a6315e3a6c9de) ![](https://prosekit.dev/b/extensions)

  Add `defineTextColor` to define the `textColor` mark.

- [`f24e9c4`](https://github.com/ocavue/prosekit/commit/f24e9c4bd21318403e6ca0fcb773f9cb1ff3b052) ![](https://prosekit.dev/b/extensions)

  Add `defineBackgroundColor` to define the `backgroundColor` mark.

- [`96a7d5d`](https://github.com/ocavue/prosekit/commit/96a7d5d0d9f04496733dbb3dec0259eea073abbd) ![](https://prosekit.dev/b/core)

  Add `setNodeAttrsBetween` command and update `setNodeAttrs` behavior.
  - **New**: Added `setNodeAttrsBetween` command to set attributes on all matching nodes within a range (from/to positions or selection range)
  - **Changed**: `setNodeAttrs` now updates only a single node instead of all nodes in a range. When no position is specified, it finds the closest ancestor node matching the type. When a position is provided, it updates the node at that specific position.

### Patch Changes

- [`b56ff7b`](https://github.com/ocavue/prosekit/commit/b56ff7b171951142e5b7a9faf49745413404245b) ![](https://prosekit.dev/b/extensions)

  Add `replace` option to `uploadImage` command to replace existing images at a position instead of inserting new ones.

- [`d550edf`](https://github.com/ocavue/prosekit/commit/d550edf3fb80afcb0cf1936661db5de6774fb57e) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid)

  Fix an issue where `useEditor()` is not working in node view components.

- [`a3f5099`](https://github.com/ocavue/prosekit/commit/a3f5099db6bb3484e2720e0e0e2e2037364cbb9c) ![](https://prosekit.dev/b/web)

  Improve the extension lifecycle in asynchronous UI frameworks.

## 0.17.1

### Patch Changes

- [`e7c66be`](https://github.com/ocavue/prosekit/commit/e7c66bed6b0464c5d0300801daf440ff851a8194) ![](https://prosekit.dev/b/web)

  Fix an issue where the table handle drag preview is not displayed when dragging a row that starts with a `<th>` element.

## 0.17.0

### Minor Changes

- [`98084a9`](https://github.com/ocavue/prosekit/commit/98084a99d6a0cdee483f435e185a8f34c44f7370) ![](https://prosekit.dev/b/core)

  Add a new `selectBlock()` command and update the keybinding behavior of `Mod-a` (`Ctrl-A` on Windows/Linux, `Command-A` on Mac).

  The `defineBaseCommands()` extension now includes a `selectBlock()` command that expands the text selection to cover the current block node. If the selection spans multiple blocks, it selects all blocks in the selection.

  The `defineBaseKeymap()` extension now changes the behavior of `Mod-a`: the first press selects the current block that the cursor is in, and a second press selects the entire document. This is similar to the behavior of Notion.

  To recover the previous behavior where `Mod-a` immediately selects the entire document, pass `preferBlockSelection: false` when calling `defineBaseKeymap`:

  ```ts
  defineBaseKeymap({ preferBlockSelection: false })
  ```

- [`29a6eda`](https://github.com/ocavue/prosekit/commit/29a6edabffb302f5f75047a1ab69d24cd3f88bff) ![](https://prosekit.dev/b/extensions)

  Add a new option `presence` to `defineLoro()`, which is a `CursorEphemeralStore` instance. `CursorEphemeralStore` is a better alternative to the legacy `Awareness`. If you're using `loro-prosemirror`, the minimal required version of `loro-prosemirror` is now `0.4.1`.

- [`6f20104`](https://github.com/ocavue/prosekit/commit/6f201048e9facd3c4e6d78447e1a93d736f98751) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/basic)

  The `prosekit/extensions/autocomplete` package now automatically adds the `prosekit-autocomplete-match` class and `data-autocomplete-match-text` attribute to matched autocomplete text segments. The attribute contains the full matched text.

  The `prosekit/basic/typography.css` stylesheet provides default styling for `.prosekit-autocomplete-match`, highlighting matched text with a light gray background. You can customize this highlight color by setting the `--prosekit-autocomplete-color` CSS variable.

- [`d3d8819`](https://github.com/ocavue/prosekit/commit/d3d8819c6e45cfbf29be39b1952b1fdc511337ab) ![](https://prosekit.dev/b/extensions)

  When an autocomplete match is active and the text cursor moves outside of the matching range, the match will be deactivated and that position will be added to an ignore list. Moving the cursor back into the previously matched range will not re-activate the match.

- [`fc66313`](https://github.com/ocavue/prosekit/commit/fc663133957a55cfb1a4be4444388fba7b344ecc) ![](https://prosekit.dev/b/core)

  `editor.mount()` now returns an unmount callback when an element is passed.

- [`46a655c`](https://github.com/ocavue/prosekit/commit/46a655c1ad240a6c768d7daf85f4d4c540e8b866) ![](https://prosekit.dev/b/core)

  Remove some deprecated APIs from `prosekit/core`.

  **Removed functions:**
  - `defineDoc()` - Use `import { defineDoc } from 'prosekit/extensions/doc'` instead
  - `defineText()` - Use `import { defineText } from 'prosekit/extensions/text'` instead
  - `defineParagraph()` - Use `import { defineParagraph } from 'prosekit/extensions/paragraph'` instead
  - `collectChildren()` - Use `node.children` or `fragment.content` instead
  - `collectNodes()` - Use `node.children` or `fragment.content` instead

  **Removed options:**
  - `EditorOptions.defaultDoc` - Use `defaultContent` instead
  - `EditorOptions.defaultHTML` - Use `defaultContent` instead
  - `WrapOptions.nodeType` - Use `type` instead
  - `CommandAction.canApply()` - Use `canExec()` instead

### Patch Changes

- [`332df77`](https://github.com/ocavue/prosekit/commit/332df7717dd07804978d4039fd0426ba4eb8275f) ![](https://prosekit.dev/b/core)

  Loosen the type restriction on `defaultContent` in `EditorOptions`, allowing it to accept an `Element` instance instead of only `HTMLElement`.

- [`e41cac1`](https://github.com/ocavue/prosekit/commit/e41cac16d521d91e4b5dbb2a14008ded281d7369) ![](https://prosekit.dev/b/pm)

  Update dependencies.

- [`f4ac31f`](https://github.com/ocavue/prosekit/commit/f4ac31fd52537e1e4ae3d73a98bb16a29395fa2d) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/basic)

  Improve support for right-to-left languages.

## 0.16.3

### Patch Changes

- [`ce7cf17`](https://github.com/ocavue/prosekit/commit/ce7cf17e856dd1a5c96ac42568bbc2e7cf0562d2) ![](https://prosekit.dev/b/core)

  Fix an issue where the same keybinding key with different variants were not merged correctly.

## 0.16.2

### Patch Changes

- [`633300a`](https://github.com/ocavue/prosekit/commit/633300acea1221d3d6791bc9c5bcb63fc8cde239) ![](https://prosekit.dev/b/react)

  Resolve SSR issue in `useEditorDerivedValue` hook.

- [`acf5354`](https://github.com/ocavue/prosekit/commit/acf53543e728cc5eb4d843a70f9232dc30d5e680) ![](https://prosekit.dev/b/pm)

  Update dependencies.

## 0.16.1

### Patch Changes

- [`a12beee`](https://github.com/ocavue/prosekit/commit/a12beeee68583c0ef21fc05be4ff3036d21760ba) ![](https://prosekit.dev/b/core)

  Ensure state merges respect extension priority so higher-priority extensions win.

## 0.16.0

### Minor Changes

- [`39cd42d`](https://github.com/ocavue/prosekit/commit/39cd42dff8b8fe1dc24bb3f05730eac5aedf8042) ![](https://prosekit.dev/b/extensions)

  Update the DOM output for task list clipboard serialization to include a
  checkbox element inside the list item.

  For instance, set the following content to the editor and call `editor.getDocHTML()`:

  ```ts
  editor.setContent({
    type: 'doc',
    content: [
      {
        type: 'list',
        attrs: { kind: 'task', checked: true },
        content: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: 'Foo' }],
          },
        ],
      },
    ],
  })
  console.log(editor.getDocHTML())
  ```

  The previous output was:

  ```html
  <div>
    <ul>
      <li
        class="prosemirror-flat-list"
        data-list-kind="task"
        data-list-checked=""
      >
        <p>Foo</p>
      </li>
    </ul>
  </div>
  ```

  The new output is:

  ```html
  <div>
    <ul>
      <li
        class="prosemirror-flat-list"
        data-list-kind="task"
        data-list-checked=""
      >
        <p>
          <input type="checkbox" checked="" />
          Foo
        </p>
      </li>
    </ul>
  </div>
  ```

- [`2c45905`](https://github.com/ocavue/prosekit/commit/2c45905cb7ff3a8a479564a451c15cd145fcbb47) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/vue)

  Add `useEditorDerivedValue` to derive a value from the editor instance after editor state changes.

### Patch Changes

- [`2eb5e28`](https://github.com/ocavue/prosekit/commit/2eb5e28f75b00a6bb7326f178f3a3823f0b4c686) ![](https://prosekit.dev/b/pm)

  Update ProseMirror packages.

## 0.15.8

### Patch Changes

- [`ae8e86e`](https://github.com/ocavue/prosekit/commit/ae8e86ef2bcf062e8dfb4d7360bcf98b357ffc7e) ![](https://prosekit.dev/b/basic)

  Add a vertical margin to `<img>` and `<video>` in `prosekit/basic/typography.css` to improve spacing between content.

- [`5c16f02`](https://github.com/ocavue/prosekit/commit/5c16f02aeff0071f51b7190f46c1eae5689001d7) ![](https://prosekit.dev/b/extensions)

  Add a new `uploadImage` command to upload an image file and insert an image node with a temporary URL, which is replaced once the upload completes.

## 0.15.7

### Patch Changes

- [`79eb0e7`](https://github.com/ocavue/prosekit/commit/79eb0e7c51bb3c72104c789e250dc9738e882f29) ![](https://prosekit.dev/b/preact)

  Add complete Preact support with node/mark views and useEditorDerivedValue hook. Preact now has feature parity with React, including:
  - `definePreactNodeView` for custom node views
  - `definePreactMarkView` for custom mark views
  - `useEditorDerivedValue` hook for reactive state derivation

## 0.15.6

### Patch Changes

- [`cf1e5ca`](https://github.com/ocavue/prosekit/commit/cf1e5ca2af1442eff6d9e895b954bff461ff9e46) ![](https://prosekit.dev/b/extensions)

  Add `defineImageUploadHandler` to handle images uploading when pasting or dragging images into the editor.

- [`21ec272`](https://github.com/ocavue/prosekit/commit/21ec2721dbbe26a5a3fcc5d8227b1fa68b5a3580) ![](https://prosekit.dev/b/solid)

  Fix an issue where the Solid node view and mark view props were not updated when the editor state changed.

## 0.15.5

### Patch Changes

- [`0e18cce`](https://github.com/ocavue/prosekit/commit/0e18cceae67ed5ad5c1c18e2f4d469cdfa596fff) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/basic) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/core) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/web) ![](https://prosekit.dev/b/pm)

  Include source code and source map files in published packages. This makes it easier to use IDEs' "Go to Definition" feature and inspect the source code.

## 0.15.4

### Patch Changes

- [`c674b43`](https://github.com/ocavue/prosekit/commit/c674b43ba55babc160f89783f3120b4455c0ee07) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/web)

  Hide the extra drop indicator when moving a table column or row by dragging the table handle.

- [`e8b70cd`](https://github.com/ocavue/prosekit/commit/e8b70cd0ac30e11fb9ea4aacfb5e5a4af925a989) ![](https://prosekit.dev/b/web)

  Fix an issue where the drag preview includes unexpected background content on Safari.

- [`94b90b6`](https://github.com/ocavue/prosekit/commit/94b90b6448b42ce6df2f41000cd4fb256645f602) ![](https://prosekit.dev/b/web)

  Fix an issue where the drag preview of an image displays an incorrect size.

- [`cc598a0`](https://github.com/ocavue/prosekit/commit/cc598a0c0bec001e03f008aaddf9191bc2442338) ![](https://prosekit.dev/b/web)

  Fix an issue where table drag handle doesn't work on Firefox.

## 0.15.3

### Patch Changes

- [`a5ffd43`](https://github.com/ocavue/prosekit/commit/a5ffd4375f4c365f0deb97a4fd5c5fbacccdc2a2) ![](https://prosekit.dev/b/extensions)

  Now links in pasted text are automatically converted to links.

- [`a5ffd43`](https://github.com/ocavue/prosekit/commit/a5ffd4375f4c365f0deb97a4fd5c5fbacccdc2a2) ![](https://prosekit.dev/b/extensions)

  Add `definePasteRule` for transforming pasted content.

  Add `defineMarkPasteRule` for applying marks to pasted content.

## 0.15.2

### Patch Changes

- [`52e82ba`](https://github.com/ocavue/prosekit/commit/52e82badcba517efbe7f6ad3c0145042eeadca47) ![](https://prosekit.dev/b/web)

  Fix an issue where the ordered number in the list node wasn't positioned correctly during dragging.

- [`b6ef783`](https://github.com/ocavue/prosekit/commit/b6ef783abe632570694baf39becd4967e1912150) ![](https://prosekit.dev/b/extensions)

  Fix an issue where a list node might be moved to the wrong position when dropping.

- [`3e7ca52`](https://github.com/ocavue/prosekit/commit/3e7ca52e552b082dea4ca87033c23a6e01a5130f) ![](https://prosekit.dev/b/web)

  Add semi-transparent background color to table drag preview.

## 0.15.1

### Patch Changes

- [`4abab2e`](https://github.com/ocavue/prosekit/commit/4abab2e6cb4d3de2efed54cc1cc234f00acf0437) ![](https://prosekit.dev/b/web)

  Fix an issue where the drag preview has an incorrect position when the dragging element has a margin.

- [`3c52a64`](https://github.com/ocavue/prosekit/commit/3c52a64e1d59bbe3e906bb1dd3b36a325566f0ac) ![](https://prosekit.dev/b/extensions)

  Don't show the drop indicator when dragging a node to the same position.

- [`4abab2e`](https://github.com/ocavue/prosekit/commit/4abab2e6cb4d3de2efed54cc1cc234f00acf0437) ![](https://prosekit.dev/b/basic)

  Improve the node selection style in `prosekit/basic/typography.css`. Add a new
  CSS variable `--prosekit-node-selection-color` to customize the color of the
  node selection background.

- [`382b6da`](https://github.com/ocavue/prosekit/commit/382b6da0bed49f199bf34ff5e758a7b0176ae119) ![](https://prosekit.dev/b/web)

  Hide block handles and table handles during scrollling.

- [`4abab2e`](https://github.com/ocavue/prosekit/commit/4abab2e6cb4d3de2efed54cc1cc234f00acf0437) ![](https://prosekit.dev/b/extensions)

  Fix an issue where the virtual selection and the node selection are both shown.

## 0.15.0

### Minor Changes

- [`2e796cc`](https://github.com/ocavue/prosekit/commit/2e796cc1c25498f64f3917290106e14498bc96ad) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/web)

  Add `<DropIndicator />` component to replace `defineDropCursor` extension.

  The new `<DropIndicator />` component provides improved drag-and-drop visual feedback when dragging content into the editor. This replaces the previous `defineDropCursor` extension that was based on the [`prosemirror-dropcursor`](https://github.com/ProseMirror/prosemirror-dropcursor) package. The component offers more accurate positioning for nested lists, better support for customization and animations.

- [`2e796cc`](https://github.com/ocavue/prosekit/commit/2e796cc1c25498f64f3917290106e14498bc96ad) ![](https://prosekit.dev/b/basic)

  Remove `defineDropCursor` from `defineBasicExtension`.

  The `defineDropCursor` extension has been removed from the basic extension bundle as it is being replaced by the new `<DropIndicator />` component, which provides better positioning and customization options.

- [`2e796cc`](https://github.com/ocavue/prosekit/commit/2e796cc1c25498f64f3917290106e14498bc96ad) ![](https://prosekit.dev/b/basic)

  Adjust list marker positioning in `prosekit/basic/typography.css`.

- [`2e796cc`](https://github.com/ocavue/prosekit/commit/2e796cc1c25498f64f3917290106e14498bc96ad) ![](https://prosekit.dev/b/extensions)

  List nodes with `bullet` and `toggle` kinds now use SVG icons instead of text-based markers. This provides better visual consistency and customization options.

  Available CSS variables for icon customization:
  - `--prosekit-list-bullet-icon`: The icon for bullet lists
  - `--prosekit-list-toggle-open-icon`: The icon for toggle lists when expanded
  - `--prosekit-list-toggle-closed-icon`: The icon for toggle lists when collapsed

### Patch Changes

- [`8417673`](https://github.com/ocavue/prosekit/commit/8417673c6762f784e443327b617d4e12cd711add) ![](https://prosekit.dev/b/web)

  Improve the positioning of the table handles during scrolling.

## 0.14.2

### Patch Changes

- [`941c94f`](https://github.com/ocavue/prosekit/commit/941c94f1c00047feb98f21f55734602905d123f5) ![](https://prosekit.dev/b/extensions)

  Add `language-*` class to `<code>` elements in code blocks. This improves compatibility with the remark/rehype ecosystem that expect this class naming convention.

## 0.14.1

### Patch Changes

- [`71c0584`](https://github.com/ocavue/prosekit/commit/71c0584d748ffc7670a087c94a500e7113f08e2f) ![](https://prosekit.dev/b/web)

  Fix an issue where the drag preview might have different sizes when dragging a row or column of a table.

## 0.14.0

### Minor Changes

- [`f9ebe7e`](https://github.com/ocavue/prosekit/commit/f9ebe7e9d5e2e94fdba20384c3871a6988101954) ![](https://prosekit.dev/b/web)

  You can now easily drag and drop table rows and columns by incorporating the new `<TableHandleDragPreview/>` and `<TableHandleDropIndicator/>` components.

### Patch Changes

- [`eb7d253`](https://github.com/ocavue/prosekit/commit/eb7d25326710e8263a5bfb49fd1a17c50069e853) ![](https://prosekit.dev/b/web)

  Fix an issue where a table handle menu item doesn't fire the `select` event after the second click.

- [`f0d4985`](https://github.com/ocavue/prosekit/commit/f0d49852ca621476c27fe544eee8d7fc61954c0a) ![](https://prosekit.dev/b/core)

  Deprecate `collectChildren` utility.

- [`f9ebe7e`](https://github.com/ocavue/prosekit/commit/f9ebe7e9d5e2e94fdba20384c3871a6988101954) ![](https://prosekit.dev/b/extensions)

  Add `moveTableColumn` and `moveTableRow` commands.

- [`c3b1079`](https://github.com/ocavue/prosekit/commit/c3b1079ccc4e71536815251295bb6c115fe3b337) ![](https://prosekit.dev/b/web)

  Add a new `stateChange` event to the `BlockHandlePopover` component.

## 0.13.6

### Patch Changes

- [`1e5e3a3`](https://github.com/ocavue/prosekit/commit/1e5e3a3b57e07d2721779343059284d6cddb51e8) ![](https://prosekit.dev/b/extensions)

  Add `target` and `rel` attributes to link.

## 0.13.5

### Patch Changes

- [`cd32a2e`](https://github.com/ocavue/prosekit/commit/cd32a2e12bf5eb9104d5f67f4e29162f27ad50e5) ![](https://prosekit.dev/b/pm)

  Update dependencies.

## 0.13.4

### Patch Changes

- [`95bddcf`](https://github.com/ocavue/prosekit/commit/95bddcfde3c9f57fd9342ab459881c166c9fab0b) ![](https://prosekit.dev/b/react)

  A new `useEditorDerivedValue` hook is added to `prosekit/react`. This hook is the recommended way to read values from the editor state, replacing the older `useEditor({ update: true })` pattern.

  The `useEditor({ update: true })` pattern can cause issues because the `editor` instance is an external system outside React. Reading its value directly during rendering (e.g., `editor.nodes.heading.isActive()`) is a side effect and violates the [Rules of React](https://react.dev/learn/rules-of-react). Conceptually, the `editor` acts as an external mutable store. In React, `useSyncExternalStore` is the recommended API for subscribing to such stores.

  `useEditorDerivedValue` is a hook built on these principles, tailored for ProseKit. It provides a safe and efficient way to derive values from the editor state for use in your components, ensuring compatibility with React's rendering model and tools like the React Compiler.

  ### Using the `derive` Function

  `useEditorDerivedValue` accepts a `derive` function as its first argument. This function:
  1. Receives the `editor` instance.
  2. Computes and returns a value based on the editor's current state.
  3. Is called when the editor mounts and whenever the editor's document or selection state changes.

  Crucially, the **`derive` function must be memoized**. If it's re-created on every render, `useEditorDerivedValue` might not work as expected and could lead to performance issues.
  - **If defined inside a component, wrap `derive` with `useCallback`:**

    ```tsx
    // ✅ Good: derive function is memoized
    const isBoldActive = useEditorDerivedValue(
      useCallback((editor) => editor.marks.bold.isActive(), []),
    )
    ```

  - **If defined outside a component, it's naturally stable:**

    ```tsx
    // ✅ Good: derive function is stable (defined outside)
    function getBoldState(editor) {
      return editor.marks.bold.isActive()
    }

    function MyComponent() {
      const isBoldActive = useEditorDerivedValue(getBoldState)
      // ...
    }
    ```

  - **Avoid inline, non-memoized `derive` functions:**

    ```tsx
    // ❌ Bad: derive function is not memoized
    const isBoldActive = useEditorDerivedValue((editor) => editor.marks.bold.isActive())
    ```

  ### Migration Example

  Here is a quick example of how to migrate from `useEditor({ update: true })` to the new hook:

  ```tsx
  // Before
  import { useEditor } from 'prosekit/react'

  import Button from './button'
  import type { EditorExtension } from './extension'

  export default function Toolbar() {
    const editor = useEditor<EditorExtension>({ update: true })

    return (
      <div className="CSS_TOOLBAR">
        <Button
          pressed={editor.nodes.heading.isActive({ level: 1 })}
          disabled={!editor.commands.toggleHeading.canExec({ level: 1 })}
          onClick={() => editor.commands.toggleHeading({ level: 1 })}
          tooltip="Heading 1"
        >
          H1
        </Button>
        <Button
          pressed={editor.nodes.heading.isActive({ level: 2 })}
          disabled={!editor.commands.toggleHeading.canExec({ level: 2 })}
          onClick={() => editor.commands.toggleHeading({ level: 2 })}
          tooltip="Heading 2"
        >
          H2
        </Button>
      </div>
    )
  }
  ```

  ```tsx
  // After
  import type { Editor } from 'prosekit/core'
  import { useEditorDerivedValue } from 'prosekit/react'

  import Button from './button'
  import type { EditorExtension } from './extension'

  function getToolbarItems(editor: Editor<EditorExtension>) {
    return {
      heading1: {
        isActive: editor.nodes.heading.isActive({ level: 1 }),
        canExec: editor.commands.toggleHeading.canExec({ level: 1 }),
        command: () => editor.commands.toggleHeading({ level: 1 }),
      },
      heading2: {
        isActive: editor.nodes.heading.isActive({ level: 2 }),
        canExec: editor.commands.toggleHeading.canExec({ level: 2 }),
        command: () => editor.commands.toggleHeading({ level: 2 }),
      },
    }
  }

  export default function Toolbar() {
    const items = useEditorDerivedValue(getToolbarItems)

    return (
      <div className="CSS_TOOLBAR">
        <Button
          pressed={items.heading1.isActive}
          disabled={!items.heading1.canExec}
          onClick={items.heading1.command}
          tooltip="Heading 1"
        >
          H1
        </Button>

        <Button
          pressed={items.heading2.isActive}
          disabled={!items.heading2.canExec}
          onClick={items.heading2.command}
          tooltip="Heading 2"
        >
          H2
        </Button>
      </div>
    )
  }
  ```

## 0.13.3

### Patch Changes

- [`c7e32db`](https://github.com/ocavue/prosekit/commit/c7e32db5ceb8584c3102b4f6806d3dca29d5b402) ![](https://prosekit.dev/b/web) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/vue)

  Prevent the editor from losing focus when clicking autocomplete menu items.

- [`539ef97`](https://github.com/ocavue/prosekit/commit/539ef97b135f5d4e7e49e04b9b990a07bceee970) ![](https://prosekit.dev/b/preact)

  Fix a bug where event handlers passed to components can be called twice.

- [`0737c47`](https://github.com/ocavue/prosekit/commit/0737c471a8664851e4ff1317dbb8e6c2b4068150) ![](https://prosekit.dev/b/extensions)

  Update dependencies.

## 0.13.2

### Patch Changes

- [`187c1f1`](https://github.com/ocavue/prosekit/commit/187c1f106b76b0488c8596d760d1105fab32bf63) ![](https://prosekit.dev/b/prosekit)

  Fix a bundling issue where some CSS files in the `prosekit` package are empty.

## 0.13.1

### Patch Changes

- [`4ff5d1f`](https://github.com/ocavue/prosekit/commit/4ff5d1f62144db07d45257b2314ad57ae090533b) ![](https://prosekit.dev/b/preact)

  Remove incorrect dependency on `react` for `prosekit/preact`.

## 0.13.0

### Minor Changes

- [`8d31a2e`](https://github.com/ocavue/prosekit/commit/8d31a2e6ad798a5c735f062ec54d879d79fbf5fb) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/basic)

  Add a new `hardBreak` node. A hard break represents a line break in the text. It is a leaf node that will be rendered as a `<br>` DOM element.

  Use `defineHardBreak()` to add a hard break extension to your editor. This extension includes the node type for `hardBreak`, the command `insertHardBreak` and keyboard shortcuts `Shift-Enter` and `Mod-Enter` for inserting a hard break.

  `defineHardBreak()` is included in `defineBasicExtensions()`.

### Patch Changes

- [`ae7c367`](https://github.com/ocavue/prosekit/commit/ae7c367581dceeabf3554a811e8aa688420b0971) ![](https://prosekit.dev/b/extensions)

  Remember multiple ignore positions when dismissing the autocomplete menu. Previously, only the last ignore position was remembered.

- [`f78fada`](https://github.com/ocavue/prosekit/commit/f78fada9f6542904e3431c7c73b48f92ae90553c) ![](https://prosekit.dev/b/pm)

  Update ProseMirror packages.

- [`a30ef40`](https://github.com/ocavue/prosekit/commit/a30ef40a70af3e1bfe0fa1c21ed347501ebaac43) ![](https://prosekit.dev/b/extensions)

  Add validate fields to node and mark attributes.

## 0.12.1

### Patch Changes

- [`e5bac67`](https://github.com/ocavue/prosekit/commit/e5bac67f577eee91fda6db7b72501686157052c4) ![](https://prosekit.dev/b/basic)

  Add margin to tables for improved spacing in `prosekit/basic/typography.css`.

- [`e5bac67`](https://github.com/ocavue/prosekit/commit/e5bac67f577eee91fda6db7b72501686157052c4) ![](https://prosekit.dev/b/web)

  Fix a bug where the block handle was placed inside tables.

- [`445d59e`](https://github.com/ocavue/prosekit/commit/445d59e16b004329403aa3e70ed2171b2d627306) ![](https://prosekit.dev/b/web)

  Fix a bug where an empty table was left over after dragging a table.

## 0.12.0

### Minor Changes

- [`4b085db`](https://github.com/ocavue/prosekit/commit/4b085dbf47d90da929d975ba6843906e0a1da33c) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/core)

  **Breaking change**: Moved `defineDoc`, `defineText`, and `defineParagraph` from `prosekit/core` to `prosekit/extensions`. This makes the core package lighter and more focused.

  Old imports are deprecated but still available. They will print a warning when used.

  _Before_:

  ```ts
  import { defineDoc, defineParagraph, defineText } from 'prosekit/core'
  ```

  _After_:

  ```ts
  import { defineDoc } from 'prosekit/extensions/doc'
  import { defineParagraph } from 'prosekit/extensions/paragraph'
  import { defineText } from 'prosekit/extensions/text'
  ```

- [`581ed6f`](https://github.com/ocavue/prosekit/commit/581ed6f8e36b29d805e4b81e1b452e71454350f1) ![](https://prosekit.dev/b/extensions)

  Changed heading shortcuts from `mod-1`, `mod-2` to `mod-alt-1`, `mod-alt-2`, etc. This matches popular text editors like Google Docs, Microsoft Word, and Notion.

- [`e73bc55`](https://github.com/ocavue/prosekit/commit/e73bc5559e43cdd4a01c81e8174f6c9707d9ea2c) ![](https://prosekit.dev/b/extensions)

  Added new keyboard shortcut `mod-alt-0` and command `setParagraph` to set the current selected textblock into a paragraph node.

- [`c980cc3`](https://github.com/ocavue/prosekit/commit/c980cc308a1c5f18ac0eb9bc7d9fa8935a8894e3) ![](https://prosekit.dev/b/basic) ![](https://prosekit.dev/b/extensions)

  `defineCodeBlockShiki()` now sets two CSS variables `--prosemirror-highlight`
  and `--prosemirror-highlight-bg` on the code block elements, representing the
  text color and background color of the code block respectively. These colors are
  based on the Shiki theme you pass to `defineCodeBlockShiki()`.

  `prosekit/basic/typography.css` is also updated to use these CSS variables to
  set the text color and background color of code blocks.

### Patch Changes

- [`665ad43`](https://github.com/ocavue/prosekit/commit/665ad4303bf4f870932425223c6f0631092c8782) ![](https://prosekit.dev/b/extensions)

  Mark input rules won't fire inside `code` marks anymore by default. `defineMarkInputRule` now has an `inCodeMark` option to control this behavior.

- [`af5d7f8`](https://github.com/ocavue/prosekit/commit/af5d7f8a4f21e0ca6784d3b98a3c7df795afa945) ![](https://prosekit.dev/b/basic)

  `defineBasicExtension()` now includes `defineCodeBlock()`.

## 0.11.5

### Patch Changes

- [`6ba599c`](https://github.com/ocavue/prosekit/commit/6ba599c6321916ca9d19b6c87d2f2154e2ab60fc) ![](https://prosekit.dev/b/core)

  Add `editor.getDocHTML()` and `editor.getDocJSON()` methods.

## 0.11.4

### Patch Changes

- [`399c9ee`](https://github.com/ocavue/prosekit/commit/399c9eebadd4236dfa024cd8225e7e9ed7c0283e) ![](https://prosekit.dev/b/web)

  Improve block handle positioning logic.

- [`399c9ee`](https://github.com/ocavue/prosekit/commit/399c9eebadd4236dfa024cd8225e7e9ed7c0283e) ![](https://prosekit.dev/b/basic)

  Update `typography.css` to improve the block handle positioning for horizontal rule, images and code blocks.

## 0.11.3

### Patch Changes

- [`ec34074`](https://github.com/ocavue/prosekit/commit/ec3407409f8c3ee5dbfe55caab445ec97949c65b) ![](https://prosekit.dev/b/web)

  Fix an issue where the block handle popover would move to the wrong position when the hovered block changes its type.

## 0.11.2

### Patch Changes

- [`8000cab`](https://github.com/ocavue/prosekit/commit/8000cab8e1e113767926a434a8c3ed9843ac3006) ![](https://prosekit.dev/b/core)

  Add `defineMarkView()` to define [mark views](https://prosemirror.net/docs/ref/#view.MarkView) to the editor.

## 0.11.1

### Patch Changes

- [`c99a4c3`](https://github.com/ocavue/prosekit/commit/c99a4c33c95e4cf353b68b1296d632cba3123a4f) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/vue)

  Support using components to render [mark views](https://prosemirror.net/docs/ref/#view.MarkView).

## 0.11.0

### Minor Changes

- [`9ad699c`](https://github.com/ocavue/prosekit/commit/9ad699c835174d000f46db2dce32d45ee32887db) ![](https://prosekit.dev/b/svelte)

  `prosekit/svelte` now requires Svelte 5.

## 0.10.5

### Patch Changes

- [`e639355`](https://github.com/ocavue/prosekit/commit/e6393552c80c40a7aa35f0d9a738d1ff68d6e9fb) ![](https://prosekit.dev/b/pm)

  Update `prosemirror-model` and `prosemirror-view`.

- [`ed003b6`](https://github.com/ocavue/prosekit/commit/ed003b6c74dddeae99ff0fc6440a98337db65752) ![](https://prosekit.dev/b/extensions)

  `definePlaceholder()` now accepts a strategy function that gives more control over when the placeholder should be shown.

  Don't show the placeholder when the text cursor is in a table node by default.

## 0.10.4

### Patch Changes

- [`fabe364`](https://github.com/ocavue/prosekit/commit/fabe364af5d6192ca6b6541e8067fa344d3f211b) ![](https://prosekit.dev/b/web)

  Replace the `onOpenChange` callback property with an `openChange` event in the `prosekit-inline-popover` element.

  Replace the `onOpenChange` callback property with an `openChange` event in the `prosekit-autocomplete-popover` element.

  Replace the `onQueryChange` callback property with a `queryChange` event in the `prosekit-autocomplete-popover` element.

- [`fabe364`](https://github.com/ocavue/prosekit/commit/fabe364af5d6192ca6b6541e8067fa344d3f211b) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/vue)

  Refactor the event handler binding logic.

- [`ee12b0e`](https://github.com/ocavue/prosekit/commit/ee12b0e00156ec0de80f77b955431062a4c07acd) ![](https://prosekit.dev/b/web)

  Fix an issue where tooltips sometimes don't hide when they have animation with zero duration.

## 0.10.3

### Patch Changes

- [`aed977f`](https://github.com/ocavue/prosekit/commit/aed977f6db773297eef8a016b116824d61e68e73) ![](https://prosekit.dev/b/extensions)

  Add padding for table cell.

## 0.10.2

### Patch Changes

- [`a116c4f`](https://github.com/ocavue/prosekit/commit/a116c4f33d8955221a10ad00b911f8197509b722) ![](https://prosekit.dev/b/extensions)

  Support loro-crdt v1.

## 0.10.1

### Patch Changes

- [`c6bee14`](https://github.com/ocavue/prosekit/commit/c6bee140c0c3582f6941cf489c47271fb28bc4d7) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/core)

  Add `width` and `height` attributes to image node. This makes it easier to render resizable images.

- [`b5c0225`](https://github.com/ocavue/prosekit/commit/b5c022531ea9463e50df90e8a471c8e77a9355e6) ![](https://prosekit.dev/b/extensions)

  Add a new `prosekit/extensions/file` module to handle files in the editor:
  - `defineFilePasteHandler`: Handle files pasted into the editor
  - `defineFileDropHandler`: Handle files dropped into the editor
  - `UploadTask`: Manage file uploads

- [`c6bee14`](https://github.com/ocavue/prosekit/commit/c6bee140c0c3582f6941cf489c47271fb28bc4d7) ![](https://prosekit.dev/b/web)

  Improve resizable algorithm.

## 0.10.0

### Minor Changes

- [`1b080e7`](https://github.com/ocavue/prosekit/commit/1b080e7dc86d4c8d54aee6aaeb568594dd7a7908) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/web)

  This version introduces significant changes to the event handling mechanism for components:
  - Implementation Changes: Events are no longer handled by passing them to callback functions. Instead, the underlying custom elements now use `dispatchEvent()` to propagate events upwards, similar to native HTML elements. This approach allows for more native-like event handling, reducing code complexity.
  - Impact on UI Framework Integrations (React, Vue, Preact, Svelte, Solid): Except for the following change, the API remains largely unchanged.

  Event handlers for component `ResizableRoot` has changed:
  - Removed: `onSizeChangeStart`, `onSizeChange`, `onSizeChangeEnd`
  - Replaced with: `onResizeStart`, `onResizeEnd`.

  ```tsx
  // Previous code example
  <ResizableRoot
    onSizeChangeEnd={(size) => {
      handle(size.width, size.height)
    }}
  />
  ```

  ```tsx
  // Updated code example
  <ResizableRoot
    onResizeEnd={(event) => {
      handle(event.size.width, event.size.height)
    }}
  />
  ```

## 0.9.24

### Patch Changes

- [`aa4b63d`](https://github.com/ocavue/prosekit/commit/aa4b63d2d26e17efbeb38924f2d42cee6b12dfc2) ![](https://prosekit.dev/b/extensions)

  `definePlaceholder` now accepts a function that receives the current editor state to output a dynamic placeholder.

## 0.9.23

### Patch Changes

- [`020ad81`](https://github.com/ocavue/prosekit/commit/020ad81b7fec0bc3a6c5c14b92700d8042c67f4f) ![](https://prosekit.dev/b/solid)

  You can now use Solid for building node views.

- [`893ba41`](https://github.com/ocavue/prosekit/commit/893ba415afacdd6bf336af7020038f3d9ca60b19) ![](https://prosekit.dev/b/web)

  Hide the table handle when selecting text.

## 0.9.22

### Patch Changes

- [`3cab827`](https://github.com/ocavue/prosekit/commit/3cab82758b6f2e7fdf5c67c1779d15999266772d) ![](https://prosekit.dev/b/extensions)

  Add new `horizontalRule` node representing a thematic break.

- [`3cab827`](https://github.com/ocavue/prosekit/commit/3cab82758b6f2e7fdf5c67c1779d15999266772d) ![](https://prosekit.dev/b/basic)

  Add gap cursor and horizontal rule to the basic extension.

## 0.9.21

### Patch Changes

- [`2b3528e`](https://github.com/ocavue/prosekit/commit/2b3528ec9ffa814d82d4418df9f802372209ee91) ![](https://prosekit.dev/b/core)

  Add `toggleWrap` command.

- [`2b3528e`](https://github.com/ocavue/prosekit/commit/2b3528ec9ffa814d82d4418df9f802372209ee91) ![](https://prosekit.dev/b/extensions)

  Add commands and keymap for blockquote.

## 0.9.20

### Patch Changes

- [`ef25b5f`](https://github.com/ocavue/prosekit/commit/ef25b5f2700922803325abcfafd167f96ffaeb63) ![](https://prosekit.dev/b/extensions)

  Use Shiki's JavaScript RegExp Engine as the default engine for highlighting.

## 0.9.19

### Patch Changes

- [`f3ff15a`](https://github.com/ocavue/prosekit/commit/f3ff15a4837c676a45759f1b467d42b8628a3129) ![](https://prosekit.dev/b/core)

  Add `insertDefaultBlock` command.

- [`f3ff15a`](https://github.com/ocavue/prosekit/commit/f3ff15a4837c676a45759f1b467d42b8628a3129) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/web)

  Add new components:
  - `BlockHandlePopover`: A popover that appears on the left side of a block when you hover over it.
  - `BlockHandleAdd`: A button that lets you insert a new block below the one you're hovering over.
  - `BlockHandleDraggable`: A draggable component that allows to reorder a block.

  Deprecate `BlockPopover` and `BlockDragHandle`.

## 0.9.18

### Patch Changes

- [`5101cf5`](https://github.com/ocavue/prosekit/commit/5101cf57850abb61cebf1f7967dba39eebfff537) ![](https://prosekit.dev/b/web)

  Add table handles.

- [`80572dd`](https://github.com/ocavue/prosekit/commit/80572dd788a6019d128200487dafdf50264d573e) ![](https://prosekit.dev/b/extensions)

  Add the following command functions to the table extension:
  - `selectTable`
  - `selectTableCell`
  - `selectTableColumn`
  - `selectTableRow`
  - `addTableColumnBefore`
  - `addTableColumnAfter`
  - `addTableRowAbove`
  - `addTableRowBelow`
  - `deleteTable`
  - `deleteTableColumn`
  - `deleteTableRow`
  - `deleteCellSelection`
  - `mergeTableCells`
  - `splitTableCell`

## 0.9.17

### Patch Changes

- [`971afb6`](https://github.com/ocavue/prosekit/commit/971afb60017f5e0554ada7d754fa76cab6e4b4af) ![](https://prosekit.dev/b/extensions)

  Add `defineLoro` to bind [Loro](https://github.com/loro-dev/loro) to ProseKit.

## 0.9.16

### Patch Changes

- [`7217c46`](https://github.com/ocavue/prosekit/commit/7217c46621d4003a156a91e290a984512458090b) ![](https://prosekit.dev/b/core)

  Add new `Editor.exec()` and `Editor.canExec()` methods to allow executing ambiguous commands without registering them via `defineCommand()`.

  Rename `CommandAction.canApply()` to `CommandAction.canExec()` to better reflect its purpose.

## 0.9.15

### Patch Changes

- [`fe686fa`](https://github.com/ocavue/prosekit/commit/fe686fa8f846306e68c61a6dc7b0a3569b2582dd) ![](https://prosekit.dev/b/extensions)

  Add `defineYjs` to bind [Yjs](https://github.com/yjs/yjs) to ProseKit.

## 0.9.14

### Patch Changes

- [`a9bc925`](https://github.com/ocavue/prosekit/commit/a9bc9259faebfb787b143595107d779d60aa15bf) ![](https://prosekit.dev/b/core)

  You can now call `defineNodeSpec` or `defineMarkSpec` multiple times again the same node or mark name. Their specs will be merged together. This is useful if you want to extend an existing node or mark spec but tweak some of its properties.

- [`0d1243c`](https://github.com/ocavue/prosekit/commit/0d1243c68d101de5a5c472e40177807a7380784b) ![](https://prosekit.dev/b/core)

  `defineMarkSpec` can now merge multiple `style` attributes applied to the output HTML element.

- [`76fb642`](https://github.com/ocavue/prosekit/commit/76fb64238637f76a9c26b2f2dcca5a79c3a45e3b) ![](https://prosekit.dev/b/core)

  Add some common util functions for working with ProseMirror.
  - `findParentNode`
  - `findParentNodeOfTypes`
  - `collectChildren`
  - `isProseMirrorNode`
  - `isMark`
  - `isFragment`
  - `isSlice`
  - `isSelection`
  - `isTextSelection`
  - `isNodeSelection`
  - `isAllSelection`

- [`ee8597b`](https://github.com/ocavue/prosekit/commit/ee8597b89812c4a80c326e8261e90068c2025416) ![](https://prosekit.dev/b/pm)

  Update ProseMirror packages.

## 0.9.13

### Patch Changes

- [`3ce86ec`](https://github.com/ocavue/prosekit/commit/3ce86ec98297d23ffc1b5204622dd86acb84cb5c) ![](https://prosekit.dev/b/core)

  Fix a bug where `MarkAction` would erase the existing marks of a node when applying a new mark.

- [`df5bd07`](https://github.com/ocavue/prosekit/commit/df5bd073c13073cca6daa4e8920d66db67c845f1) ![](https://prosekit.dev/b/core)

  `createEditor` now accepts a new `defaultContent` option to set the initial content of the editor, which can be a JSON object, an HTML string, or an HTML element instance. It replaces the `defaultDoc` and `defaultHTML` options.

- [`bcda993`](https://github.com/ocavue/prosekit/commit/bcda99300ed0dc424c05c8271b58ffcc12eb7617) ![](https://prosekit.dev/b/core)

  Add `editor.setContent` method to update the document and selection of the editor.

## 0.9.12

### Patch Changes

- [`6161a33`](https://github.com/ocavue/prosekit/commit/6161a33215c66e0e4490ff7fc7d0a0e5c90b20e7) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/basic) ![](https://prosekit.dev/b/core)

  Explicitly declare the return type of extension functions. This would make TypeScript easier to infer extension types.

## 0.9.11

### Patch Changes

- [`2c0d8ba`](https://github.com/ocavue/prosekit/commit/2c0d8ba5efabe176d5553573aeebf3e41b168111) ![](https://prosekit.dev/b/extensions)

  Add `defineGapCursor` to provide a block-level cursor that can be used to focus places that don't allow regular selection.

## 0.9.10

### Patch Changes

- [`415b931`](https://github.com/ocavue/prosekit/commit/415b931b22932d7eb6f7082e9761d8d9d1da6128) ![](https://prosekit.dev/b/core)

  Fix an issue where the `MarkAction.isActive()` always returns `true` when multiple empty text blocks are selected.

- [`9c483cf`](https://github.com/ocavue/prosekit/commit/9c483cf4133624f354f6c7b394dba3528e8ee5af) ![](https://prosekit.dev/b/web)

  Hide the inline popover when no inline node is selected.

- [`0a09c15`](https://github.com/ocavue/prosekit/commit/0a09c15d02a0edcc29ee4f0882ab71f021172286) ![](https://prosekit.dev/b/pm)

  Update ProseMirror dependencies.

## 0.9.9

### Patch Changes

- [`0f5a8e6`](https://github.com/ocavue/prosekit/commit/0f5a8e6eafa455ba5023f780b1b9fdd14064675d) ![](https://prosekit.dev/b/core)

  Rename type `NodeBuilder` to `NodeAction`.

  Rename type `MarkBuilder` to `MarkAction`.

- [`333c9bb`](https://github.com/ocavue/prosekit/commit/333c9bb286762ec806aa6f3af79f2946f4aa6855) ![](https://prosekit.dev/b/core)

  Rename type `CommandApplier` to `CommandAction`.

- [`e9798f5`](https://github.com/ocavue/prosekit/commit/e9798f5005636039cb48fc96379f8a5e082f94e5) ![](https://prosekit.dev/b/core)

  `defineNodeSpec` and `defineMarkSpec` now accept an `Attrs` type parameter. This allows you to type the attributes of your nodes and marks.

- [`ae4c940`](https://github.com/ocavue/prosekit/commit/ae4c940144dfe3f8b950cc7ed7765999c8b74dbb) ![](https://prosekit.dev/b/extensions)

  Add key bindings `Tab` and `Shift-Tab` for incrementing and decrementing list indentation.

## 0.9.8

### Patch Changes

- [`510e438`](https://github.com/ocavue/prosekit/commit/510e4384b81139835b6dcb1d3a9a5b30ba291c0c) ![](https://prosekit.dev/b/web)

  Add a `data-state` attribute to autocomplete popover, indicating its visibility state ('open' or 'closed').

## 0.9.7

### Patch Changes

- [`e638611`](https://github.com/ocavue/prosekit/commit/e63861176c18fd04fb8eeab8977e508745369935) ![](https://prosekit.dev/b/svelte)

  Fix an issue where Svelte component node views break the server-side rendering.

- [`8468d05`](https://github.com/ocavue/prosekit/commit/8468d05211ad1d4f701437b6dbed556bd7e0bdcd) ![](https://prosekit.dev/b/core)

  `defineHistory` now accepts an options object to configure the history plugin.

  Reduce the default delay for the history plugin from 500ms to 250ms.

- [`500c6b4`](https://github.com/ocavue/prosekit/commit/500c6b447f848b9c7bafcd931b245bf9122fbe65) ![](https://prosekit.dev/b/pm)

  Update ProseMirror dependencies.

- [`3b7a6f1`](https://github.com/ocavue/prosekit/commit/3b7a6f1d22f5e43bbbe4a1d52bfc6f02a738fd72) ![](https://prosekit.dev/b/vue)

  Fix server-side rendering hydration for some Vue components.

## 0.9.6

### Patch Changes

- [`4c681bb`](https://github.com/ocavue/prosekit/commit/4c681bb7a0e599d05b17f7cffb1860bc037d007b) ![](https://prosekit.dev/b/core)

  Add `unsetBlockType` command and `unsetMark` command.

- [`9bbfd5d`](https://github.com/ocavue/prosekit/commit/9bbfd5dbe67088478f3e5eba7a8aa8924d1bc405) ![](https://prosekit.dev/b/extensions)

  When the text cursor is at the start of a heading node, press `Backspace` will set it to the default text block (usually a paragraph node).

## 0.9.5

### Patch Changes

- [`a1cc545`](https://github.com/ocavue/prosekit/commit/a1cc545a8fc8e8ed29061b7b42a35746309c3917) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/vue)

  Improve TypeScript declaration for Svelte components and Vue components. Now these components accept all HTML attributes as props.

- [`73d1741`](https://github.com/ocavue/prosekit/commit/73d1741f36deacdc8682747f9b9020622fd49143) ![](https://prosekit.dev/b/web)

  Add a new prop `dismissOnEscape` to the inline popover component. This prop allows you to control whether the inline popover should be dismissed when the editor receives an Escape key press.

## 0.9.4

### Patch Changes

- [`4762835`](https://github.com/ocavue/prosekit/commit/476283551857ebf0aebdf7a9aac9716a1b264c7e) ![](https://prosekit.dev/b/svelte)

  Fix an issue where Svelte components cannot set properties on the underlying web
  components.

## 0.9.3

### Patch Changes

- [`435728f`](https://github.com/ocavue/prosekit/commit/435728f67f28b216e3c5bd53765d3fc00b24538f) ![](https://prosekit.dev/b/svelte)

  Add `defineSvelteNodeView`, which allows you to render ProseMirror nodes using Svelte components.

- [`435728f`](https://github.com/ocavue/prosekit/commit/435728f67f28b216e3c5bd53765d3fc00b24538f) ![](https://prosekit.dev/b/basic)

  Apply styles `display: contents` to node view wrappers.

## 0.9.2

### Patch Changes

- [`b48c703`](https://github.com/ocavue/prosekit/commit/b48c70300615ae5f90b7f025167469221660acf8) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/core) ![](https://prosekit.dev/b/vue)

  Refactor node view implementation to improve maintainability.

## 0.9.1

### Patch Changes

- [`3292022`](https://github.com/ocavue/prosekit/commit/3292022de6544ad1d83e3daf2f32c625ba43509a) ![](https://prosekit.dev/b/svelte)

  Fix a bug in `useEditor` that causes `Function called outside component initialization` errors.

## 0.9.0

### Minor Changes

- [`4d5a32a`](https://github.com/ocavue/prosekit/commit/4d5a32a0ccb72d0a92a91802067c489a728d3e15) ![](https://prosekit.dev/b/core)

  Introduce the `prosekit/core/test` entry point, which provides helpers for writing tests for ProseKit.

- [`6c28770`](https://github.com/ocavue/prosekit/commit/6c28770f9a71bdfffbb0dc5bbae23d26c123ae97) ![](https://prosekit.dev/b/extensions)

  Add `defineCommitRecorder` and `defineCommitViewer` to track the changes in the document, and display them in a diff view.

- [`259bc99`](https://github.com/ocavue/prosekit/commit/259bc99daa209b72b58e4c0c7a246d36e47172a2) ![](https://prosekit.dev/b/core)

  Add `editor.updateState()` method.

### Patch Changes

- [`1970bb9`](https://github.com/ocavue/prosekit/commit/1970bb905c67659ae24c2b73dd6a162491aaf1c2) ![](https://prosekit.dev/b/core)

  Add `ParseOptions` to `nodeFromElement`.

## 0.8.2

### Patch Changes

- [`da8322f`](https://github.com/ocavue/prosekit/commit/da8322f979253df18b4d9d555d64b2d58bbfd5a3) ![](https://prosekit.dev/b/vue)

  Fix an issue where `useExtension` from `prosekit/vue` will print unnecessary warnings when the editor context is not available.

## 0.8.1

### Patch Changes

- [`41e1f58`](https://github.com/ocavue/prosekit/commit/41e1f58a915a380c3aa2cdf421e45639abad553a) ![](https://prosekit.dev/b/core)

  Fix an issue where the TypeScript typings for commands are not correctly inferred. This requires a minimum TypeScript version of 5.0.

## 0.8.0

### Minor Changes

- [`9b40642`](https://github.com/ocavue/prosekit/commit/9b40642ef32f3e34cb5f4e3ce20d2cf1db0559fa) ![](https://prosekit.dev/b/extensions)

  Add `defineSearchQuery` and `defineSearchCommands` to provide search, replace, and match highlighting features.

- [`5a9b4d7`](https://github.com/ocavue/prosekit/commit/5a9b4d7a71d5aeb9055f7b91e050fee1f66fd3ad) ![](https://prosekit.dev/b/web)

  Add `defaultOpen` prop to inline popover. It's useful for when you want to control the open state of the popover from outside.

- [`166b79b`](https://github.com/ocavue/prosekit/commit/166b79ba4c01676bc66b4763c3ef6deb95de89a7) ![](https://prosekit.dev/b/core)

  Add `removeNode` command.

### Patch Changes

- [`343b28d`](https://github.com/ocavue/prosekit/commit/343b28d495382b98c84aed9a5dfa298514ec98a6) ![](https://prosekit.dev/b/web)

  Fix an issue where the `onOpenChange` handler in `InlinePopover` would not be triggered when inline content is selected.

- [`3b022aa`](https://github.com/ocavue/prosekit/commit/3b022aa207965be380d28bd2460e803d3aff460a) ![](https://prosekit.dev/b/core)

  Fix an issue where state plugins are updated unnecessarily when updating extensions.

- [`529b1d9`](https://github.com/ocavue/prosekit/commit/529b1d9270372db0ef4a09ca65953c0807101a01) ![](https://prosekit.dev/b/extensions)

  Remove blank state between code block theme switching when the theme is already loaded.

## 0.7.7

### Patch Changes

- [`5ae30fd`](https://github.com/ocavue/prosekit/commit/5ae30fdee965a0be0c14fa9cbd0070546005c1a4) ![](https://prosekit.dev/b/pm)

  Update dependencies `prosemirror-view` and `prosemirror-model`.

## 0.7.6

### Patch Changes

- [`63e3bf8`](https://github.com/ocavue/prosekit/commit/63e3bf8a5f27ea7c53206cd1a2ea693b6c96bfc3) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/basic) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/core) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/vue) ![](https://prosekit.dev/b/web)

  Bump version to resolve outdated TypeScript declaration.

## 0.7.5

### Patch Changes

- [`dabd297`](https://github.com/ocavue/prosekit/commit/dabd29714eac21b36bfbe78dab1c5c8cacf0fbb7) ![](https://prosekit.dev/b/core)

  Simplify the TypeScript types for extensions.

## 0.7.4

### Patch Changes

- [`0cd5671`](https://github.com/ocavue/prosekit/commit/0cd5671b3047bf7ad417f7d36cd48227a8aecf00) ![](https://prosekit.dev/b/extensions)

  Set the default background color of the `.prosekit-virtual-selection` element to a gray color.

- [`8caedd0`](https://github.com/ocavue/prosekit/commit/8caedd0f9f4cf1b192923a31118b89d301edb3a5) ![](https://prosekit.dev/b/web)

  Prevent inline popovers and tooltips from overflowing.

## 0.7.3

### Patch Changes

- [`05d765f`](https://github.com/ocavue/prosekit/commit/05d765f9947c6800d5e073407e11927774fd454f) ![](https://prosekit.dev/b/core)

  Fix an issue where removing an extension could lead to incorrect editor states.

## 0.7.2

### Patch Changes

- [`b4a70d7`](https://github.com/ocavue/prosekit/commit/b4a70d7456a86e2a8201629931afe476e052a7e7) ![](https://prosekit.dev/b/web)

  Fix the initial position of autocomplete popover.

## 0.7.1

### Patch Changes

- [`8a79a11`](https://github.com/ocavue/prosekit/commit/8a79a116157650bb6590787a87f98af90efd29a4) ![](https://prosekit.dev/b/pm)

  Update ProseMirror packages.

- [`dd5f781`](https://github.com/ocavue/prosekit/commit/dd5f78157d3b8eb5c1944ec83e6d45690ddd8034) ![](https://prosekit.dev/b/core)

  Fix a bug where the editor would crash during unmounting.

## 0.7.0

### Minor Changes

- [`b136cd7`](https://github.com/ocavue/prosekit/commit/b136cd73b22a7a8eb5cb5fc3a924d2f02407b180) ![](https://prosekit.dev/b/extensions)

  Add `defineTextAlign` to set the `text-align` CSS property for block nodes.

- [`b136cd7`](https://github.com/ocavue/prosekit/commit/b136cd73b22a7a8eb5cb5fc3a924d2f02407b180) ![](https://prosekit.dev/b/core)

  Add a new `splittable` option to `defineNodeAttr`.

- [`9e4d8d5`](https://github.com/ocavue/prosekit/commit/9e4d8d575f5a429eb7a6f61525e5aa6cfda1e2ee) ![](https://prosekit.dev/b/core)

  Rewrite to the internal extension facet data structure.

### Patch Changes

- [`b136cd7`](https://github.com/ocavue/prosekit/commit/b136cd73b22a7a8eb5cb5fc3a924d2f02407b180) ![](https://prosekit.dev/b/core)

  `setNodeAttrs` now accepts an array of node types.

- [`a51199d`](https://github.com/ocavue/prosekit/commit/a51199d1d70e8c43cf7c84f55d874703debb2a3a) ![](https://prosekit.dev/b/core)

  Fix an issue where the `insertNode` command creates an invalid node.

## 0.6.10

### Patch Changes

- [`c632b4e`](https://github.com/ocavue/prosekit/commit/c632b4e3e2692f4b78752b7ea7c35745584b27a9) ![](https://prosekit.dev/b/web)

  Fix an issue where the first autocomplete item won't focus.

## 0.6.9

### Patch Changes

- [`cb98437`](https://github.com/ocavue/prosekit/commit/cb9843750c0409daf39d225fddde2ff00c49b39e) ![](https://prosekit.dev/b/web)

  Don't show the inline popover when an inline node is selected.

- [`4531781`](https://github.com/ocavue/prosekit/commit/453178169d16b0d6e8c1c8b4a3accf8bad86db66) ![](https://prosekit.dev/b/web)

  Update dependencies.

- [`611658f`](https://github.com/ocavue/prosekit/commit/611658ff1842aaa017c892e0c3e52cc87ad22d2e) ![](https://prosekit.dev/b/basic)

  Includes `defineModClickPrevention()`.

- [`611658f`](https://github.com/ocavue/prosekit/commit/611658ff1842aaa017c892e0c3e52cc87ad22d2e) ![](https://prosekit.dev/b/extensions)

  Add a new function `defineModClickPrevention()` that can prevent the default mod-clicking selection.

## 0.6.8

### Patch Changes

- [`dbf6ccb`](https://github.com/ocavue/prosekit/commit/dbf6ccb66a7e526918159698667cdac88a58cc32) ![](https://prosekit.dev/b/extensions)

  Fix an issue where mark rules apply marks to the wrong position.

- [`dbf6ccb`](https://github.com/ocavue/prosekit/commit/dbf6ccb66a7e526918159698667cdac88a58cc32) ![](https://prosekit.dev/b/web)

  Fix incorrect autocomplete query update.

## 0.6.7

### Patch Changes

- [`b7cc26d`](https://github.com/ocavue/prosekit/commit/b7cc26dbe8c905f8a2fcab0846da5513450620b2) ![](https://prosekit.dev/b/core)

  The `toggleMark` command function will add the mark when only part of the selection has the mark already.

- [`f270db4`](https://github.com/ocavue/prosekit/commit/f270db4479b9a383ab9853fb4b8031442866ed94) ![](https://prosekit.dev/b/extensions)

  Add input mark rules for marks `bold`, `italic`, `code`, `strike`. For example, you can type `**text**` to bold text now.

## 0.6.6

### Patch Changes

- [`6d05193`](https://github.com/ocavue/prosekit/commit/6d051931991f3f1149bf776db42588c3b83ddfe4) ![](https://prosekit.dev/b/core)

  Do not use const enums. This resolves the "Cannot access ambient const enums when 'isolatedModules' is enabled" error for the downstream TypeScript projects.

- [`d1d2085`](https://github.com/ocavue/prosekit/commit/d1d2085dd5110e7d0e6f0887958108c139b471cc) ![](https://prosekit.dev/b/extensions)

  Fix an issue where mark rules could generate overlapped marks.

## 0.6.5

### Patch Changes

- [`91d77a4`](https://github.com/ocavue/prosekit/commit/91d77a405e9ccb8b84fdd9edb2ed16aec76de3f0) ![](https://prosekit.dev/b/extensions)

  Add `defineLinkMarkRule`, which can be used as an alternative to the combination of `defineLinkInputRule` and `defineLinkEnterRule`.

- [`91d77a4`](https://github.com/ocavue/prosekit/commit/91d77a405e9ccb8b84fdd9edb2ed16aec76de3f0) ![](https://prosekit.dev/b/extensions)

  Add `defineMarkRule` for adding or removing marks based on text content.

## 0.6.4

### Patch Changes

- [`27fff29`](https://github.com/ocavue/prosekit/commit/27fff296a312148e8c014f6b5935d1f5e474b801) ![](https://prosekit.dev/b/preact)

  Require minimal `preact` version 10.11.0.

- [`c6f22e3`](https://github.com/ocavue/prosekit/commit/c6f22e3c6faf62ac601373ce63e7948596cdfbae) ![](https://prosekit.dev/b/pm)

  Update `prosemirror-view`.

- [`03f9eb2`](https://github.com/ocavue/prosekit/commit/03f9eb2c1285a912f5d862e4fe3a572e47046f42) ![](https://prosekit.dev/b/react)

  Require minimal `react` version 18.2.0.

## 0.6.3

### Patch Changes

- [`1a10dba`](https://github.com/ocavue/prosekit/commit/1a10dba997bdd7388b22790b83b58189aeb4eea3) ![](https://prosekit.dev/b/web) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/vue)

  Fix an issue where the null filter for the autocomplete component doesn't work.

## 0.6.2

### Patch Changes

- [`20f09c3`](https://github.com/ocavue/prosekit/commit/20f09c3f8e34af930ebd4f3c9515fc45ff66be48) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/web)

  Update dependencies.

## 0.6.1

### Patch Changes

- [`4371e8b`](https://github.com/ocavue/prosekit/commit/4371e8b843505f4d7603bac28d58191cc33b2ee5) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/vue)

  Remove unnecessary dependencies.

## 0.6.0

### Minor Changes

- [`3bfeff5`](https://github.com/ocavue/prosekit/commit/3bfeff5fbbcff28ceab5b15e0fee07a7afab40d0) ![](https://prosekit.dev/b/web) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/vue)

  Redesign editor web components, including the removal of the Lit dependency and various other enhancements.

## 0.5.3

### Patch Changes

- [`9bc0e4b`](https://github.com/ocavue/prosekit/commit/9bc0e4b5d717faf5e7feef8ec525787f278c53f3) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/vue)

  Rewrite popover completely. Now a popover is made of 3 parts: `PopoverRoot`, `PopoverContent` and `PopoverTrigger`.

## 0.5.2

### Patch Changes

- [`b29fe28`](https://github.com/ocavue/prosekit/commit/b29fe28583afe1e79cb718feea5f40a04e6cc4ae) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/basic)

  Add basic table support.

## 0.5.1

### Patch Changes

- [`c335a24`](https://github.com/ocavue/prosekit/commit/c335a24f4868703c7419a91e3773459ed10d8cc5) ![](https://prosekit.dev/b/pm)

  Update ProseMirror packages.

- [`fc68e48`](https://github.com/ocavue/prosekit/commit/fc68e48f279088bd3220883137dc29ddafa8f2d8) ![](https://prosekit.dev/b/extensions)

  Add `prosekit/extensions/enter-rule`, to execute some action when `Enter` is pressed after a certain text pattern.

## 0.5.0

### Minor Changes

- [`1f0ce9a`](https://github.com/ocavue/prosekit/commit/1f0ce9a63bcd731cf5c5d61c32a122faa04bf1af) ![](https://prosekit.dev/b/extensions)

  Added `defineCodeBlockShiki` for code block highlighting using `shiki` v1, providing a solid default for syntax highlighting.

  Exported all `shiki` supported languages and themes via `shikiBundledLanguagesInfo` and `shikiBundledThemesInfo`.

  Removed `defineCodeBlockShikiji` because `shikiji` is merged back to `shiki`.

## 0.4.5

### Patch Changes

- [`89e8d83`](https://github.com/ocavue/prosekit/commit/89e8d8354e4a758103644f1a293d1376e6ed7dd6) ![](https://prosekit.dev/b/core)

  Add more options to parser and serializer utility functions.

- [`89e8d83`](https://github.com/ocavue/prosekit/commit/89e8d8354e4a758103644f1a293d1376e6ed7dd6) ![](https://prosekit.dev/b/extensions)

  Export `ListDOMSerializer` from `prosekit/extensions/list`.

## 0.4.4

### Patch Changes

- [`c0f4e51`](https://github.com/ocavue/prosekit/commit/c0f4e51af135a594e0949ed2dfd8c543be290668) ![](https://prosekit.dev/b/core)

  Added new utility functions for converting between ProseMirror data and HTML:
  - `elementFromJSON`
  - `elementFromNode`
  - `htmlFromJSON`
  - `htmlFromNode`

## 0.4.3

### Patch Changes

- [`c23c231`](https://github.com/ocavue/prosekit/commit/c23c2312915616269eea7808729796d51f10a92a) ![](https://prosekit.dev/b/core)

  Add following functions for defining event handlers.
  - `defineDOMEventHandler`
  - `defineKeyDownHandler`
  - `defineKeyPressHandler`
  - `defineTextInputHandler`
  - `defineClickOnHandler`
  - `defineClickHandler`
  - `defineDoubleClickOnHandler`
  - `defineDoubleClickHandler`
  - `defineTripleClickOnHandler`
  - `defineTripleClickHandler`
  - `definePasteHandler`
  - `defineDropHandler`
  - `defineScrollToSelectionHandler`

- [`36503a2`](https://github.com/ocavue/prosekit/commit/36503a2c4ffaa9a43be5ea424819c8b6a1d3eac6) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/basic) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/vue)

  Add a block handle component that can be used to drag and drop blocks.

## 0.4.2

### Patch Changes

- [`82c5c7e`](https://github.com/ocavue/prosekit/commit/82c5c7e72ff638bc9080cb34e5fc2f695ad662a3) ![](https://prosekit.dev/b/extensions)

  Now when you type something that's recognized as a link, it will become a link automatically.

- [`82c5c7e`](https://github.com/ocavue/prosekit/commit/82c5c7e72ff638bc9080cb34e5fc2f695ad662a3) ![](https://prosekit.dev/b/lit)

  Fix an issue where autocomplete menus would catch Enter keypress when there is no available command to select.

## 0.4.1

### Patch Changes

- [`9851f2a`](https://github.com/ocavue/prosekit/commit/9851f2a12b86b67e9130cc9a9c4cdeb1f47ea13e) ![](https://prosekit.dev/b/lit)

  Fix an issue where the autocomplete popover would overflow the viewport.

## 0.4.0

### Minor Changes

- [`5582e98`](https://github.com/ocavue/prosekit/commit/5582e98f7f7d76e6c14d3da9e3dd7ca844d139d9) ![](https://prosekit.dev/b/core)

  Add `expandMark` command.

- [`5582e98`](https://github.com/ocavue/prosekit/commit/5582e98f7f7d76e6c14d3da9e3dd7ca844d139d9) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/basic)

  Add `defineVirtualSelection` to highlight the selected text when the editor is not focused.

### Patch Changes

- [`e41f51a`](https://github.com/ocavue/prosekit/commit/e41f51a1a81444e889a3dcd0e436ee9ca16c939f) ![](https://prosekit.dev/b/vue)

  Fix incorrect editor injection type.

- [`347805b`](https://github.com/ocavue/prosekit/commit/347805b24a4133734718d5d02fb32d3688e3468d) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/core)

  Remove some deprecated APIs.

- [`3b54306`](https://github.com/ocavue/prosekit/commit/3b54306c6f99b66162ee8409e72097be16ed5cdd) ![](https://prosekit.dev/b/lit)

  Fix a bug where typing `//` would place the slash menu in a wrong position.

- [`5582e98`](https://github.com/ocavue/prosekit/commit/5582e98f7f7d76e6c14d3da9e3dd7ca844d139d9) ![](https://prosekit.dev/b/lit)

  The inline popover can place itself based on the virtual selection element.

- [`d7f74c6`](https://github.com/ocavue/prosekit/commit/d7f74c646e9a64505758b0474811c2a79cb99684) ![](https://prosekit.dev/b/extensions)

  Add blockquote input rule. Now you can type `>` to create a blockquote.

- [`5582e98`](https://github.com/ocavue/prosekit/commit/5582e98f7f7d76e6c14d3da9e3dd7ca844d139d9) ![](https://prosekit.dev/b/extensions)

  Add `expandLink` command.

## 0.3.4

### Patch Changes

- [`03a6ce8`](https://github.com/ocavue/prosekit/commit/03a6ce8cc6be99f70240d25b1688953ccb595cf1) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/vue)

  Add `useDocChange`.

## 0.3.3

### Patch Changes

- [`9c62b10`](https://github.com/ocavue/prosekit/commit/9c62b1060f4bf8b2263e71048258373d6869da63) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/vue)

  Add `useStateUpdate`.

## 0.3.2

### Patch Changes

- [`8434456`](https://github.com/ocavue/prosekit/commit/8434456fed17638baf09b5a7bcdb733995efbf05) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/vue)

  `useExtension` and `useKeymap` now accept an optional options object.

- [`8434456`](https://github.com/ocavue/prosekit/commit/8434456fed17638baf09b5a7bcdb733995efbf05) ![](https://prosekit.dev/b/core)

  Export internal `EditorNotFoundError`.

## 0.3.1

### Patch Changes

- [`8641630`](https://github.com/ocavue/prosekit/commit/86416304abf05107b9060d553d2056cf478ee759) ![](https://prosekit.dev/b/lit)

  Fix an issue where the inline popover won't disappear when the text selection collapse after you have clicked the inline popover.

## 0.3.0

### Minor Changes

- [`237f12f`](https://github.com/ocavue/prosekit/commit/237f12f3004a87c5eb22c34aef63a25033f8354d) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/vue)

  Rewrite the Popover component. It now provides a more clear API and has a better default behavior for inline reference elements.

## 0.2.12

### Patch Changes

- [`2d0da02`](https://github.com/ocavue/prosekit/commit/2d0da0228a6b3caa53b4f4a3490a2cb973da8ac6) ![](https://prosekit.dev/b/extensions)

  Add `setCodeBlock`, `insertCodeBlock`, `toggleCodeBlock` and `setCodeBlockAttrs` commands.

  Deprecate `setCodeBlockLanguage` command.

- [`2d0da02`](https://github.com/ocavue/prosekit/commit/2d0da0228a6b3caa53b4f4a3490a2cb973da8ac6) ![](https://prosekit.dev/b/core)

  Add `setNodeAttrs` command.

## 0.2.11

### Patch Changes

- [`b3cae9a`](https://github.com/ocavue/prosekit/commit/b3cae9a864cb03333c42ae358aba62a1068c53a9) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/vue)

  `useEditor({ update: true })` now will update the component when the editor view is mounted. This is useful for the first render of the editor.

- [`3234558`](https://github.com/ocavue/prosekit/commit/323455860c3700d2202abf22c9703af47b6fdd35) ![](https://prosekit.dev/b/core)

  Add `state` property to `Editor` class. This property is valid regardless of whether the editor is mounted or not.

## 0.2.10

### Patch Changes

- [`4d89e38`](https://github.com/ocavue/prosekit/commit/4d89e38e1467f1d612c0e1532cb8dd782e3ee733) ![](https://prosekit.dev/b/basic)

  `defineBasicExtension` now includes the `link` mark.

- [`f24717d`](https://github.com/ocavue/prosekit/commit/f24717dfe927344124eb932e5c5369523bf1d14c) ![](https://prosekit.dev/b/lit)

  Fix a bug where the inline popover would close when clicking on the input inside it.

## 0.2.9

### Patch Changes

- [`0d9eb6b`](https://github.com/ocavue/prosekit/commit/0d9eb6bd209c344720ce9ad7d4c253eb3952103c) ![](https://prosekit.dev/b/extensions)

  Add `removeLink` command.

## 0.2.8

### Patch Changes

- [`7865bc0`](https://github.com/ocavue/prosekit/commit/7865bc03e031f18c06b61db7cfe190f0d3338b7e) ![](https://prosekit.dev/b/core)

  Add `editor.focus()`, `editor.blur()` methods and `editor.focused` property.

- [`7865bc0`](https://github.com/ocavue/prosekit/commit/7865bc03e031f18c06b61db7cfe190f0d3338b7e) ![](https://prosekit.dev/b/core)

  Add `defineFocusChangeHandler` which registers a event handler that is called when the editor gains or loses focus.

## 0.2.7

### Patch Changes

- [`eea5b8d`](https://github.com/ocavue/prosekit/commit/eea5b8d91152ce2d1273ccc1feb794e4793ce3bf) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/basic)

  Add `defineDropCursor`, which allows you to show a cursor when something is dragged over the editor.

- [`eea5b8d`](https://github.com/ocavue/prosekit/commit/eea5b8d91152ce2d1273ccc1feb794e4793ce3bf) ![](https://prosekit.dev/b/extensions)

  Make images draggable by default.

## 0.2.6

### Patch Changes

- [`b9ee517`](https://github.com/ocavue/prosekit/commit/b9ee5179fe3e97c05b4fab67215eb14cab1d081c) ![](https://prosekit.dev/b/core)

  Re-export `clsx/lite` with stricter types.

- [`cf8787f`](https://github.com/ocavue/prosekit/commit/cf8787fdc2dd8f56a697833d7bffb2a773100517) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/vue)

  Add components Resizable and ResizableHandle.

- [`8f20d4e`](https://github.com/ocavue/prosekit/commit/8f20d4ebfeadc402416839419a3a0f7aac9c8626) ![](https://prosekit.dev/b/core)

  Add `defineNodeAttr` and `defineMarkAttr`. These functions provide a handy way to define extra attributes for existing node types and mark types.

## 0.2.5

### Patch Changes

- [`268bd6c`](https://github.com/ocavue/prosekit/commit/268bd6c4b848a27644f75f3aeeb54a7d0fc4ee12) ![](https://prosekit.dev/b/lit)

  Hide the inline popover when the text cursor is in a code block.

- [`268bd6c`](https://github.com/ocavue/prosekit/commit/268bd6c4b848a27644f75f3aeeb54a7d0fc4ee12) ![](https://prosekit.dev/b/extensions)

  Skip heading keybindings when the text cursor is in a code block.

## 0.2.4

### Patch Changes

- [`1393d74`](https://github.com/ocavue/prosekit/commit/1393d740e35118c27b84ae535156cf3030914a6f) ![](https://prosekit.dev/b/core)

  Add the following functions to register event handlers into the editor.
  - `defineMountHandler`
  - `defineUnmountHandler`
  - `defineUpdateHandler`
  - `defineDocChangeHandler`

## 0.2.3

### Patch Changes

- [`4d2d656`](https://github.com/ocavue/prosekit/commit/4d2d656bfa0e26306a777b1b045dae27d5e1846e) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/core)

  Add a new entry point `prosekit/extensions/input-rule` for the input rule extension. This entry point exports better APIs for creating input rules. The old entry point `defineInputRule` from `prosekit/core` is deprecated now and will be removed in the next minor version.

- [`fe0f64f`](https://github.com/ocavue/prosekit/commit/fe0f64f6cc00210cb82d70fd0efdcd3f50a8372e) ![](https://prosekit.dev/b/extensions)

  Add `defineCodeBlockShikiji` as an easier way to enable syntax highlighting for the `codeBlock` node using the `shikiji` library.

- [`fe62e12`](https://github.com/ocavue/prosekit/commit/fe62e12b32073e7a96d425a35812c1aa4f26e7e8) ![](https://prosekit.dev/b/extensions)

  You can now type triple backticks followed by an optional language name and press Enter to insert a code block.

- [`e09746f`](https://github.com/ocavue/prosekit/commit/e09746fd8d8d11cd2b0408fd0f9cfef76191bcd3) ![](https://prosekit.dev/b/extensions)

  Press `Enter` three times at the end of a code block to exit the block and create a new paragraph below it. Inspired by `@tiptap/extension-code-block`.

- [`74f3ade`](https://github.com/ocavue/prosekit/commit/74f3ade608e4112d58506ae27c3482c77ac29415) ![](https://prosekit.dev/b/basic)

  Update `basic/typography.css` styling for `<h5>` and `<h6>` elements.

- [`fe62e12`](https://github.com/ocavue/prosekit/commit/fe62e12b32073e7a96d425a35812c1aa4f26e7e8) ![](https://prosekit.dev/b/core)

  Export internal API `keymapFacet`.

## 0.2.2

### Patch Changes

- [`1b6744e`](https://github.com/ocavue/prosekit/commit/1b6744e71b329254ce525edcafe058bdb1d8f448) ![](https://prosekit.dev/b/basic)

  Improved `typography.css`. Increased the padding of the `p` element and fix the position of the list checkboxes.

## 0.2.1

### Patch Changes

- [`2d2b700`](https://github.com/ocavue/prosekit/commit/2d2b700e817da7c164ff82aadd83a6de7f145868) ![](https://prosekit.dev/b/basic)

  Unwrap nested CSS rules in `prosekit/basic/typography.css`.

## 0.2.0

### Minor Changes

- [`1124758`](https://github.com/ocavue/prosekit/commit/11247589114943e9e42e7dabed990ea9a50a73cb) ![](https://prosekit.dev/b/basic) ![](https://prosekit.dev/b/core)

  Improve the styling API. Now ProseKit exports two CSS files that you can import to get started.

  ```js
  import 'prosekit/basic/style.css'
  import 'prosekit/basic/typography.css'
  ```

### Patch Changes

- [`8fca5fc`](https://github.com/ocavue/prosekit/commit/8fca5fc02b5c836f3e562ac2217dd2c0bbef70bc) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/core)

  Remove deprecated API.

## 0.1.15

### Patch Changes

- [`b3c025f`](https://github.com/ocavue/prosekit/commit/b3c025fe5f5533908df44bdae833751dbf9b1ba7) ![](https://prosekit.dev/b/lit)

  Fix a bug where the editor would scroll into view automatically.

## 0.1.14

### Patch Changes

- [`d76c28b`](https://github.com/ocavue/prosekit/commit/d76c28be9597cf6bae33acfad91d804666497e61) ![](https://prosekit.dev/b/core)

  Export `BaseNodeViewOptions` interface. This is useful for defining node views in React, Vue and other frameworks.

## 0.1.13

### Patch Changes

- [`b29e75b`](https://github.com/ocavue/prosekit/commit/b29e75b6566304b3977c8baca4442bb696d5483b) ![](https://prosekit.dev/b/extensions)

  `defineCodeBlockHighlight` is the recommended way to add syntax highlighting to code blocks. The `parser` option for `defineCodeBlock` is deprecated and will be removed in a future version.

## 0.1.12

### Patch Changes

- [`1b04e65`](https://github.com/ocavue/prosekit/commit/1b04e655cfbe942da9914ef790b0a43807c299ad) ![](https://prosekit.dev/b/core)

  Export an internal `_getId()` function.

- [`1b04e65`](https://github.com/ocavue/prosekit/commit/1b04e655cfbe942da9914ef790b0a43807c299ad) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/vue)

  Add react node view and vue node view support.

## 0.1.11

### Patch Changes

- [`281a2e7`](https://github.com/ocavue/prosekit/commit/281a2e71c3daa7f1aa6b56df64f3e143c5faabe9) ![](https://prosekit.dev/b/lit)

  Use the native Popover API to place popover components in the top layer.

- [`4f79f39`](https://github.com/ocavue/prosekit/commit/4f79f3965b6f81b0310635050202ddd32eef4761) ![](https://prosekit.dev/b/lit)

  Fix various interaction issues in the ComboBox component.

- [`4f79f39`](https://github.com/ocavue/prosekit/commit/4f79f3965b6f81b0310635050202ddd32eef4761) ![](https://prosekit.dev/b/extensions)

  Use [prosemirror-highlight] to support syntax highlighting in `codeBlock` nodes.
  The previous `hljs` API is deprecated and will be removed in the future.

  [prosemirror-highlight]: https://github.com/ocavue/prosemirror-highlight

## 0.1.10

### Patch Changes

- [`dac24aa`](https://github.com/ocavue/prosekit/commit/dac24aa342df4226b23eef5731574e081f206b87) ![](https://prosekit.dev/b/pm)

  Update ProseMirror dependencies.

## 0.1.9

### Patch Changes

- [`90f237b`](https://github.com/ocavue/prosekit/commit/90f237bd1517171df3135abbccbc353d18aaad47) ![](https://prosekit.dev/b/extensions)

  Deprecate `prosekit/extensions/suggestion`. Please use `prosekit/extensions/autocomplete` instead.

- [`74cb6e3`](https://github.com/ocavue/prosekit/commit/74cb6e35c95eadb9ea1511f3b402ebf63f5838a7) ![](https://prosekit.dev/b/solid)

  `useKeymap` and `useExtension` now accept Solid accessors.

- [`5d83146`](https://github.com/ocavue/prosekit/commit/5d83146e35c6d9ec5d855a76ddaac43bf6cc6ded) ![](https://prosekit.dev/b/core)

  `defineBaseKeymap` now accepts a `priority` option. By default, the priority is `Priority.low`.

- [`5d83146`](https://github.com/ocavue/prosekit/commit/5d83146e35c6d9ec5d855a76ddaac43bf6cc6ded) ![](https://prosekit.dev/b/preact) !![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/vue)

  `useKeymap` now accepts an optional `priority` option.

## 0.1.8

### Patch Changes

- [`6c819f2`](https://github.com/ocavue/prosekit/commit/6c819f2) ![](https://prosekit.dev/b/lit)

  Fix a bug where hovering mouse over an autocomplete item would cause the autocomplete list to scroll.

- [`01b6549`](https://github.com/ocavue/prosekit/commit/01b6549) ![](https://prosekit.dev/b/extensions)

  Add `insertMention` command.

- [`d4061d4`](https://github.com/ocavue/prosekit/commit/d4061d4) ![](https://prosekit.dev/b/core)

  Try to set the selection after the inserted node when calling the `insertNode` command.

## 0.1.7

### Patch Changes

- [`0c60503`](https://github.com/ocavue/prosekit/commit/0c60503) ![](https://prosekit.dev/b/core)

  Fix a bug where a plugin can be added multiple times to the same editor.

- [`0c60503`](https://github.com/ocavue/prosekit/commit/0c60503) ![](https://prosekit.dev/b/extensions)

  Add new readonly extension.

  ```ts
  import { defineReadonly } from 'prosekit/extensions/readonly'

  const extension = defineReadonly()
  ```

- [`0c60503`](https://github.com/ocavue/prosekit/commit/0c60503) ![](https://prosekit.dev/b/preact) !![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) ![](https://prosekit.dev/b/vue)

  `useExtension` now accepts a null value for the `extension` argument. This is
  useful if you want to remove an extension from the editor.

## 0.1.6

### Patch Changes

- [`390d324`](https://github.com/ocavue/prosekit/commit/390d324) ![](https://prosekit.dev/b/prosekit)

  Fix bundled `.d.ts` files.

## 0.1.5

### Patch Changes

- [`e523df5`](https://github.com/ocavue/prosekit/commit/e523df5) ![](https://prosekit.dev/b/lit)

  Improve the position strategy of the autocomplete popover, and fix the flash of the popover when it is opened.

- [`e523df5`](https://github.com/ocavue/prosekit/commit/e523df5) ![](https://prosekit.dev/b/core)

  The `insertNode` command will place the text selection into the inserted node.

- [`e523df5`](https://github.com/ocavue/prosekit/commit/e523df5) ![](https://prosekit.dev/b/extensions)

  Add `insertList` command.

## 0.1.4

### Patch Changes

- [`6f70509`](https://github.com/ocavue/prosekit/commit/6f70509) ![](https://prosekit.dev/b/core)

  Fix `insertNode` command.

- [`a58fc69`](https://github.com/ocavue/prosekit/commit/a58fc69) ![](https://prosekit.dev/b/lit)

  Only display the inline popover when current selection is `TextSelection` or `NodeSelection`. Particularly, when the selection is `AllSelection`, the inline popover should not be displayed.

## 0.1.3

### Patch Changes

- [`404ffff`](https://github.com/ocavue/prosekit/commit/404ffff) ![](https://prosekit.dev/b/core)

  Call all update handlers after mounting.

## 0.1.2

### Patch Changes

- [`8521070`](https://github.com/ocavue/prosekit/commit/8521070) ![](https://prosekit.dev/b/solid)

  Fix an issue that caused the function properties not to work in the Solid components.

## 0.1.1

### Patch Changes

- [`9cb333b`](https://github.com/ocavue/prosekit/commit/9cb333b) ![](https://prosekit.dev/b/core)

  Add `nodeFromJSON` and `stateFromJSON`.

## 0.1.0

### Minor Changes

- [`052d7fd`](https://github.com/ocavue/prosekit/commit/052d7fd) ![](https://prosekit.dev/b/basic) ![](https://prosekit.dev/b/core) ![](https://prosekit.dev/b/extensions) ![](https://prosekit.dev/b/lit) ![](https://prosekit.dev/b/pm) ![](https://prosekit.dev/b/preact) ![](https://prosekit.dev/b/react) ![](https://prosekit.dev/b/solid) !![](https://prosekit.dev/b/svelte) ![](https://prosekit.dev/b/vue)

  Release v0.1.0.

<!-- https://shields.io/docs/logos -->

[badge-prosekit]: https://img.shields.io/badge/prosekit-444444
[badge-pm]: https://img.shields.io/badge/prosekit%2Fpm-444444
[badge-core]: https://img.shields.io/badge/prosekit%2Fcore-444444
[badge-basic]: https://img.shields.io/badge/prosekit%2Fbasic-444444
[badge-extensions]: https://img.shields.io/badge/prosekit%2Fextensions-444444
[badge-lit]: https://img.shields.io/badge/prosekit%2Flit-444444?logo=lit
[badge-vue]: https://img.shields.io/badge/prosekit%2Fvue-444444?logo=vuedotjs
[badge-solid]: https://img.shields.io/badge/prosekit%2Fsolid-444444?logo=solid
[badge-react]: https://img.shields.io/badge/prosekit%2Freact-444444?logo=react
[badge-preact]: https://img.shields.io/badge/prosekit%2Fpreact-444444?logo=preact
[badge-svelte]: https://img.shields.io/badge/prosekit%2Fsvelte-444444?logo=svelte
