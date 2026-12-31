---
title: Content
description: How to round trip the editor's document between JSON, HTML, and ProseMirror nodes
sidebar:
  order: 60
---

The editor's document is a ProseMirror [`Node`](/references/pm/model#prosemirrornode). ProseKit's content helpers convert between that and the two formats you'll actually persist: JSON and HTML.

## Reading the current document

```ts twoslash
import { defineBasicExtension } from 'prosekit/basic'
import { createEditor } from 'prosekit/core'
const editor = createEditor({ extension: defineBasicExtension() })
// ---cut---
const json = editor.getDocJSON()
const html = editor.getDocHTML()
```

[`getDocJSON()`](/references/core#getdocjson) returns a [`NodeJSON`](/references/core#nodejson), a plain object that's safe to `JSON.stringify`. [`getDocHTML()`](/references/core#getdochtml) returns a string of standard HTML.

## Loading initial content

[`createEditor`](/references/core#createeditor) accepts [`defaultContent`](/references/core#defaultcontent) directly. ProseKit detects the type:

```ts twoslash
import { defineBasicExtension } from 'prosekit/basic'
import { createEditor, type NodeJSON } from 'prosekit/core'

const extension = defineBasicExtension()

// JSON object → treated as a NodeJSON.
const fromJson: NodeJSON = {
  type: 'doc',
  content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Hello' }] }],
}
const a = createEditor({ extension, defaultContent: fromJson })

// String → treated as HTML.
const b = createEditor({ extension, defaultContent: '<p>Hello</p>' })

// DOM element → parsed as HTML.
declare const el: HTMLElement
const c = createEditor({ extension, defaultContent: el })
```

You can also pair [`defaultContent`](/references/core#defaultcontent) with [`defaultSelection`](/references/core#defaultselection) to position the cursor on load.

## Replacing the document at runtime

To load another document, for example when the user opens a file, use [`setContent`](/references/core#setcontent). It clears the undo history:

```ts twoslash
import { defineBasicExtension } from 'prosekit/basic'
import { createEditor } from 'prosekit/core'
const editor = createEditor({ extension: defineBasicExtension() })
// ---cut---
// JSON
editor.setContent({
  type: 'doc',
  content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Another document' }] }],
})

// HTML
editor.setContent('<p>Another document</p>')
```

To edit the current document, for example when the user applies a template, use [`replaceContent`](/references/core#replacecontent). The user can undo it:

```ts twoslash
import { defineBasicExtension } from 'prosekit/basic'
import { createEditor } from 'prosekit/core'
const editor = createEditor({ extension: defineBasicExtension() })
// ---cut---
// JSON
editor.replaceContent({
  type: 'doc',
  content: [{ type: 'paragraph', content: [{ type: 'text', text: 'New text' }] }],
})

// HTML
editor.replaceContent('<p>New text</p>')
```

Both methods accept a [`NodeJSON`](/references/core#nodejson) object, an HTML string, a DOM element, or a ProseMirror node.

By default, the cursor moves to the start of the document. To put it somewhere else, pass a second argument:

```ts twoslash
import { defineBasicExtension } from 'prosekit/basic'
import { createEditor } from 'prosekit/core'
const editor = createEditor({ extension: defineBasicExtension() })
// ---cut---
const json = {
  type: 'doc',
  content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Hello' }] }],
}

// Move the cursor to the end
editor.setContent(json, 'end')

// Select "Hello"
editor.setContent(json, { type: 'text', anchor: 1, head: 6 })
```

## Conversion utilities

Sometimes you want to serialize content from outside the editor (e.g. on a server, or while preparing initial content). [`prosekit/core`](/references/core) exposes pure functions you can call:

| Function                                        | Input                                                     | Output                                                    |
| ----------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| [`jsonFromNode`](/references/core#jsonfromnode) | [`ProseMirrorNode`](/references/pm/model#prosemirrornode) | [`NodeJSON`](/references/core#nodejson)                   |
| [`nodeFromJSON`](/references/core#nodefromjson) | [`NodeJSON`](/references/core#nodejson)                   | [`ProseMirrorNode`](/references/pm/model#prosemirrornode) |
| [`jsonFromHTML`](/references/core#jsonfromhtml) | `string`                                                  | [`NodeJSON`](/references/core#nodejson)                   |
| [`htmlFromJSON`](/references/core#htmlfromjson) | [`NodeJSON`](/references/core#nodejson)                   | `string`                                                  |
| [`nodeFromHTML`](/references/core#nodefromhtml) | `string`                                                  | [`ProseMirrorNode`](/references/pm/model#prosemirrornode) |
| [`htmlFromNode`](/references/core#htmlfromnode) | [`ProseMirrorNode`](/references/pm/model#prosemirrornode) | `string`                                                  |

```ts twoslash
import { defineBasicExtension } from 'prosekit/basic'

function defineMyEditorExtension() {
  return defineBasicExtension()
}

// ---cut---
import { htmlFromJSON, jsonFromHTML } from 'prosekit/core'

const extension = defineMyEditorExtension()
const schema = extension.schema
if (!schema) throw new Error('Extension is missing a schema')
const json = jsonFromHTML('<p>Hello</p>', { schema })
const html = htmlFromJSON(json, { schema })
```

## See also

- [Saving and Loading](/guides/saving-and-loading)
- [The Editor](/concepts/editor)
- [`prosekit/core` reference](/references/core)
