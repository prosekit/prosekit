---
title: The Editor
description: The Editor instance lifecycle, methods, and live properties
sidebar:
  order: 20
---

The [`Editor`](/references/core#editor) is the central object you'll interact with at runtime. It wraps a ProseMirror [`EditorView`](/references/pm/view#editorview) and exposes typed shortcuts for the schema, commands, nodes, and marks contributed by your extensions.

## Creating an editor

```ts twoslash
import { defineBasicExtension } from 'prosekit/basic'
import { createEditor, union } from 'prosekit/core'

const extension = defineBasicExtension()
const editor = createEditor({ extension })
```

[`createEditor`](/references/core#createeditor) accepts:

| Option                                                  | Type                                                            | Notes                                                                                                                               |
| ------------------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| [`extension`](/references/core#extension)               | [`Extension`](/references/core#extension-1)                     | Required. Usually a [`union(...)`](/references/core#union) of [`define*`](/concepts/extensions#per-feature-define-factories) calls. |
| [`defaultContent`](/references/core#defaultcontent)     | [`NodeJSON`](/references/core#nodejson), `string`, or `Element` | Optional initial document. It can be a ProseMirror node JSON object, an HTML string, or a DOM element instance.                     |
| [`defaultSelection`](/references/core#defaultselection) | [`SelectionJSON`](/references/core#selectionjson)               | Optional initial selection (only used when [`defaultContent`](/references/core#defaultcontent) is set).                             |

## Mounting and unmounting

The editor doesn't render anything until you mount it on a DOM element.

```ts twoslash
import { defineBasicExtension } from 'prosekit/basic'
import { createEditor } from 'prosekit/core'
const editor = createEditor({ extension: defineBasicExtension() })
declare const element: HTMLElement
// ---cut---
editor.mount(element)
// later:
editor.unmount()
```

Framework integrations call [`mount`](/references/core#mount)/[`unmount`](/references/core#unmount) for you. See [Frameworks](/frameworks/react).

## Live properties

| Property                                | Type                                              | What it gives you                                                                      |
| --------------------------------------- | ------------------------------------------------- | -------------------------------------------------------------------------------------- |
| [`mounted`](/references/core#mounted)   | `boolean`                                         | Whether the editor is currently attached to the DOM.                                   |
| [`view`](/references/core#view)         | [`EditorView`](/references/pm/view#editorview)    | Underlying ProseMirror view (only valid after [`mount`](/references/core#mount)).      |
| [`state`](/references/core#state)       | [`EditorState`](/references/pm/state#editorstate) | The current ProseMirror state.                                                         |
| [`schema`](/references/core#schema)     | [`Schema`](/references/pm/model#schema-3)         | The merged schema, narrowed to the union of nodes/marks you defined.                   |
| [`focused`](/references/core#focused)   | `boolean`                                         | Whether the editor currently has focus.                                                |
| [`commands`](/references/core#commands) | [`CommandActions`](/references/core#commands)     | Typed command actions, keyed by every defined command.                                 |
| [`nodes`](/references/core#nodes)       | [`NodeActions`](/references/core#nodes)           | Typed node creators (also exposes [`.isActive(attrs?)`](/references/core#nodeaction)). |
| [`marks`](/references/core#marks)       | [`MarkActions`](/references/core#marks)           | Typed mark creators (also exposes [`.isActive(attrs?)`](/references/core#markaction)). |

```ts twoslash
import { defineBasicExtension } from 'prosekit/basic'
import { createEditor } from 'prosekit/core'
const editor = createEditor({ extension: defineBasicExtension() })
// ---cut---
if (editor.commands.toggleBold.canExec()) {
  // Toggle the "bold" mark on the current selected text.
  editor.commands.toggleBold()
}

const isH1 = editor.nodes.heading.isActive({ level: 1 })
const isBold = editor.marks.bold.isActive()
```

## Methods

| Method                                                                          | Purpose                                                                                        |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| [`setContent(content, sel?)`](/references/core#setcontent)                      | Load a document. `content` is [`NodeJSON`](/references/core#nodejson), `string`, or `Element`. |
| [`replaceContent(content, sel?)`](/references/core#replacecontent)              | Replace the document as an edit that the user can undo.                                        |
| [`getDocJSON()`](/references/core#getdocjson)                                   | Return the current document as JSON.                                                           |
| [`getDocHTML(options?)`](/references/core#getdochtml)                           | Render the document as an HTML string.                                                         |
| [`exec(command)`](/references/core#exec)                                        | Run a raw ProseMirror [`Command`](/references/pm/state#command). Returns `true` on success.    |
| [`canExec(command)`](/references/core#canexec)                                  | Test whether a raw command would succeed without running it.                                   |
| [`use(extension)`](/references/core#use)                                        | Hot-add an extension at runtime. Returns a function that removes it.                           |
| [`focus()`](/references/core#focus) / [`blur()`](/references/core#blur)         | Imperatively change focus.                                                                     |
| [`mount(el)`](/references/core#mount) / [`unmount()`](/references/core#unmount) | Attach / detach from the DOM.                                                                  |

[`commands.<name>.canExec()`](/references/core#commandaction) is typically what you want for toolbar buttons. It returns `true` when the command would apply, which is the right signal for "is this button enabled?".

## Hot-replacing extensions

[`editor.use`](/references/core#use) registers an extension after the editor has been created. Use it for features that depend on runtime state (e.g., a search panel that's only active while open).

```ts twoslash
import { defineBasicExtension } from 'prosekit/basic'
import { createEditor, defineKeymap, type Extension } from 'prosekit/core'
const editor = createEditor({ extension: defineBasicExtension() })
declare function saveDocument(json: unknown): void
// ---cut---
const saveExtension: Extension = defineKeymap({
  'Mod-s': () => {
    saveDocument(editor.getDocJSON())
    return true
  },
})
const dispose = editor.use(saveExtension)

// later, when you no longer want the binding:
dispose()
```

## See also

- [Extensions](/concepts/extensions)
- [Commands](/concepts/commands)
- [Content](/concepts/content)
- [`prosekit/core` reference](/references/core)
