---
title: Migration Guide
description: Map idioms from Tiptap, Remirror, and plain ProseMirror onto their ProseKit equivalents
sidebar:
  order: 200
---

ProseKit wraps [ProseMirror](https://prosemirror.net/) with a composable, typed API. If you're coming from Tiptap, Remirror, or a hand-rolled ProseMirror setup, most patterns have a direct equivalent. This page collects the ones you'll hit first.

## From Tiptap

| Tiptap                                     | ProseKit                                                                                             |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `useEditor({ extensions, content })`       | [`createEditor({ extension, defaultContent })`](/references/core#createeditor)                       |
| `editor.chain().toggleBold().run()`        | [`editor.commands.toggleBold()`](/extensions/bold#togglebold)                                        |
| `editor.can().toggleBold()`                | [`editor.commands.toggleBold.canExec()`](/references/core#commandaction)                             |
| `editor.isActive('bold')`                  | [`editor.marks.bold.isActive()`](/references/core#markaction)                                        |
| `editor.isActive('heading', { level: 1 })` | [`editor.nodes.heading.isActive({ level: 1 })`](/references/core#nodeaction)                         |
| `editor.commands.setContent(html)`         | [`editor.replaceContent(html)`](/references/core#replacecontent)                                     |
| `editor.getHTML()` / `getJSON()`           | [`editor.getDocHTML()`](/references/core#getdochtml) / [`getDocJSON()`](/references/core#getdocjson) |

**Tiptap**

```ts
import { Editor } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'

const editor = new Editor({
  element: document.querySelector('#editor')!,
  extensions: [StarterKit],
  content: '<p>Hello</p>',
})

editor.commands.toggleBold()
```

**ProseKit**

```ts twoslash
import { defineBasicExtension } from 'prosekit/basic'
import { createEditor } from 'prosekit/core'

const editor = createEditor({
  extension: defineBasicExtension(),
  defaultContent: '<p>Hello</p>',
})

const root = document.querySelector('#editor')
if (root) editor.mount(root as HTMLElement)

editor.commands.toggleBold()
```

### Sharp edges

- **There is no `chain()`.** Each command runs as a single transaction. For composite commands, write a function that returns a [`Command`](/references/pm/state#command) and pass it to [`editor.exec(...)`](/references/core#exec).
- **Hooks are framework-specific.** The Tiptap React [`useEditorState`](https://github.com/ueberdosis/tiptap/blob/v3.22.5/packages/react/src/useEditorState.ts) is closest to ProseKit's [`useEditorDerivedValue`](/frameworks/react#useeditorderivedvalue).

### Custom extensions

A Tiptap extension is one object with many fields. In ProseKit, you write a function that joins small [`define*`](/concepts/extensions#per-feature-define-factories) parts with [`union`](/references/core#union). Move each field to its matching part:

| Tiptap                            | ProseKit                                                                                                                                                 |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Extension.create({ ... })`       | a function that returns [`union(...)`](/references/core#union)                                                                                           |
| `Node.create({ name, ... })`      | [`defineNodeSpec({ name, ... })`](/references/core#definenodespec)                                                                                       |
| `Mark.create({ name, ... })`      | [`defineMarkSpec({ name, ... })`](/references/core#definemarkspec)                                                                                       |
| `addOptions()` and `.configure()` | function parameters                                                                                                                                      |
| `addAttributes()`                 | [`attrs`](/references/pm/model#attrs-5), [`parseDOM`](/references/pm/model#parsedom), and [`toDOM`](/references/pm/model#todom) in the node or mark spec |
| `addGlobalAttributes()`           | [`defineNodeAttr`](/references/core#definenodeattr) or [`defineMarkAttr`](/references/core#definemarkattr), once per type                                |
| `parseHTML()` and `renderHTML()`  | [`parseDOM`](/references/pm/model#parsedom) and [`toDOM`](/references/pm/model#todom) in the node or mark spec                                           |
| `addCommands()`                   | [`defineCommands`](/references/core#definecommands)                                                                                                      |
| `addKeyboardShortcuts()`          | [`defineKeymap`](/references/core#definekeymap)                                                                                                          |
| `addInputRules()`                 | [`defineInputRule`](/extensions/input-rule)                                                                                                              |
| `addPasteRules()`                 | [`defineMarkPasteRule`](/references/core#definemarkpasterule) or [`definePasteRule`](/references/core#definepasterule)                                   |
| `addNodeView()`                   | [`defineNodeView`](/references/core#definenodeview), or a [framework component](/guides/custom-node-views)                                               |
| `<NodeViewContent />`             | an element with [`ref={props.contentRef}`](/guides/custom-node-views#editable-content)                                                                   |
| `<NodeViewWrapper>`               | not needed; set the outer tag with [`as`](/references/react#as-1)                                                                                        |
| `updateAttributes()`              | [`props.setAttrs()`](/references/react#setattrs)                                                                                                         |
| `addMarkView()`                   | [`defineMarkView`](/references/core#definemarkview)                                                                                                      |
| `addProseMirrorPlugins()`         | [`definePlugin`](/references/core#defineplugin)                                                                                                          |
| `addExtensions()`                 | more extensions in the same [`union(...)`](/references/core#union)                                                                                       |
| `addStorage()`                    | see [Storage](#storage)                                                                                                                                  |
| `onCreate()`, `onUpdate()`, ...   | see [Events](#events)                                                                                                                                    |
| `priority`                        | [`withPriority`](/concepts/extensions#priority)                                                                                                          |
| `.extend({ ... })`                | see [Extending an extension](#extending-an-extension)                                                                                                    |

Attributes need extra care:

- Tiptap reads attributes from HTML and writes them to HTML by default. In ProseKit, read them in [`parseDOM`](/references/pm/model#parsedom) and write them in [`toDOM`](/references/pm/model#todom).
- When you press Enter at the end of a block, Tiptap copies its attributes to the new block by default. To do this in ProseKit, define the attribute with [`defineNodeAttr`](/references/core#definenodeattr) and set [`splittable: true`](/references/core#splittable).

For example, here is a callout node with an option, an attribute, a command, and a shortcut.

**Tiptap**

```ts
import { mergeAttributes, Node } from '@tiptap/core'

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    callout: {
      toggleCallout: () => ReturnType
    }
  }
}

export const Callout = Node.create({
  name: 'callout',
  group: 'block',
  content: 'block+',

  addOptions() {
    return { defaultTone: 'info' }
  },

  addAttributes() {
    return {
      tone: {
        default: this.options.defaultTone,
        parseHTML: (element) => element.getAttribute('data-tone'),
        renderHTML: (attributes) => ({ 'data-tone': attributes.tone }),
      },
    }
  },

  parseHTML() {
    return [{ tag: 'div[data-callout]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-callout': '' }), 0]
  },

  addCommands() {
    return {
      toggleCallout: () => ({ commands }) => commands.toggleWrap(this.name),
    }
  },

  addKeyboardShortcuts() {
    return {
      'Mod-Alt-c': () => this.editor.commands.toggleCallout(),
    }
  },
})

const extensions = [Callout.configure({ defaultTone: 'warning' })]
```

**ProseKit**

```ts twoslash
import { defineBasicExtension } from 'prosekit/basic'
import { defineCommands, defineKeymap, defineNodeSpec, toggleWrap, union } from 'prosekit/core'

export function defineCallout({ defaultTone = 'info' }: { defaultTone?: string } = {}) {
  return union(
    defineNodeSpec({
      name: 'callout',
      group: 'block',
      content: 'block+',
      attrs: {
        tone: { default: defaultTone },
      },
      parseDOM: [
        {
          tag: 'div[data-callout]',
          getAttrs: (element) => ({
            tone: element.getAttribute('data-tone') ?? defaultTone,
          }),
        },
      ],
      toDOM: (node) => ['div', { 'data-callout': '', 'data-tone': node.attrs.tone }, 0],
    }),
    defineCommands({
      toggleCallout: () => toggleWrap({ type: 'callout' }),
    }),
    defineKeymap({
      'Mod-Alt-c': toggleWrap({ type: 'callout' }),
    }),
  )
}

const extension = union(
  defineBasicExtension(),
  defineCallout({ defaultTone: 'warning' }),
)
```

#### Storage

ProseKit has no `editor.storage`. Choose a replacement based on what you store.

**A value that you can calculate from the document.** Write a function. For example, this function replaces `editor.storage.characterCount.characters()`:

```ts twoslash
import type { Editor } from 'prosekit/core'

export function getCharacterCount(editor: Editor): number {
  const { doc } = editor.state
  return doc.textBetween(0, doc.content.size, undefined, ' ').length
}
```

**A value that changes while the editor runs.** Use ProseMirror [plugin state](/references/pm/state#state). This example stores whether comments are visible:

```ts twoslash
import { defineCommands, definePlugin, union, type Editor } from 'prosekit/core'
import { Plugin, PluginKey } from 'prosekit/pm/state'

const commentsKey = new PluginKey<boolean>('comments')

export function defineComments() {
  return union(
    definePlugin(
      new Plugin<boolean>({
        key: commentsKey,
        state: {
          init: () => true,
          apply: (tr, visible) => tr.getMeta(commentsKey) ?? visible,
        },
      }),
    ),
    defineCommands({
      setCommentsVisible: (visible: boolean) => (state, dispatch) => {
        dispatch?.(state.tr.setMeta(commentsKey, visible))
        return true
      },
    }),
  )
}

export function areCommentsVisible(editor: Editor): boolean {
  return commentsKey.getState(editor.state) ?? true
}
```

[`editor.setContent()`](/references/core#setcontent) resets the value to [`init`](/references/pm/state#init).

**A value that belongs to your app.** For example, a list of online users. Keep it in your app. If your extension needs the value, pass a function that returns it.

**A timer, a subscription, or an event listener.** Keep it in a plugin [`view`](/references/pm/state#view). See [Setup and cleanup](#setup-and-cleanup).

Do not store changing values in a variable inside your [`define*`](/concepts/extensions#per-feature-define-factories) function. If two editors use the same extension, they share that variable.

#### Events

| Tiptap                 | ProseKit                                                                | Difference                                                                                                                                                                                                                         |
| ---------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `onBeforeCreate`       | none                                                                    | Put the code in your [`define*`](/concepts/extensions#per-feature-define-factories) function.                                                                                                                                      |
| `onCreate`             | [`defineMountHandler`](/references/core#definemounthandler)             | Runs after the editor is mounted, and again after [`editor.setContent()`](/references/core#setcontent).                                                                                                                            |
| `onUpdate`             | [`defineDocChangeHandler`](/references/core#definedocchangehandler)     | Does not run after [`editor.setContent()`](/references/core#setcontent).                                                                                                                                                           |
| `onSelectionUpdate`    | [`defineUpdateHandler`](/references/core#defineupdatehandler)           | Runs on every state update, but not after [`editor.setContent()`](/references/core#setcontent). Compare [`view.state.selection`](/references/pm/state#selection-1) with [`prevState.selection`](/references/pm/state#selection-1). |
| `onTransaction`        | [`defineUpdateHandler`](/references/core#defineupdatehandler)           | Does not receive the transaction. To read it, use plugin state.                                                                                                                                                                    |
| `onFocus` and `onBlur` | [`defineFocusChangeHandler`](/references/core#definefocuschangehandler) | One handler runs for both events and receives the focus state. To get the DOM event, use [`defineDOMEventHandler`](/references/core#definedomeventhandler).                                                                        |
| `onDestroy`            | [`defineUnmountHandler`](/references/core#defineunmounthandler)         | Runs when the editor is unmounted, and also after [`editor.setContent()`](/references/core#setcontent).                                                                                                                            |
| `dispatchTransaction`  | none                                                                    | Use [`filterTransaction`](/references/pm/state#filtertransaction) or [`appendTransaction`](/references/pm/state#appendtransaction) in a ProseMirror plugin.                                                                        |

#### Setup and cleanup

If your extension starts something in `onCreate` and stops it in `onDestroy`, use the [`view`](/references/pm/state#view) function of a ProseMirror plugin:

```ts twoslash
import { definePlugin } from 'prosekit/core'
import { Plugin } from 'prosekit/pm/state'
import type { EditorView } from 'prosekit/pm/view'

export function defineScrollHandler(onScroll: (view: EditorView) => void) {
  return definePlugin(
    new Plugin({
      view: (view) => {
        const controller = new AbortController()
        window.addEventListener('scroll', () => onScroll(view), { signal: controller.signal })

        return {
          destroy: () => controller.abort(),
        }
      },
    }),
  )
}
```

[`view`](/references/pm/state#view) can run more than once. Create slow resources, such as a WebSocket connection, in your app and pass them in.

#### Extending an extension

ProseKit has no `.extend()`. To add an attribute, use [`defineNodeAttr`](/references/core#definenodeattr):

```ts twoslash
import { defineBasicExtension } from 'prosekit/basic'
import { defineNodeAttr, union } from 'prosekit/core'

const extension = union(
  defineBasicExtension(),
  defineNodeAttr({
    type: 'heading',
    attr: 'id',
    default: null as string | null,
    parseDOM: (element) => element.getAttribute('id'),
    toDOM: (value) => (value ? ['id', value] : null),
  }),
)
```

To change another part of a node or mark spec, such as [`toDOM`](/references/pm/model#todom), call [`defineNodeSpec`](/references/core#definenodespec) or [`defineMarkSpec`](/references/core#definemarkspec) with the same name. Set only the fields that you want to change. Put the new spec after the original extension in [`union(...)`](/references/core#union).

New [`parseDOM`](/references/pm/model#parsedom) rules are added to the original rules. To run your rule first, set [`priority: 51`](/references/pm/model#priority) in the rule.

## From Remirror

| Remirror                                                    | ProseKit                                                                                                                 |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `class FooExtension extends NodeExtension`                  | [`defineNodeSpec({ name, ... })`](/references/core#definenodespec)                                                       |
| `class FooExtension extends MarkExtension`                  | [`defineMarkSpec({ name, ... })`](/references/core#definemarkspec)                                                       |
| `class FooExtension extends PlainExtension`                 | a [`define*`](/concepts/extensions#per-feature-define-factories) factory that returns an extension                       |
| `new BoldExtension()`, `new ItalicExtension()`              | [`defineBold()`](/references/extensions/bold#definebold), [`defineItalic()`](/references/extensions/italic#defineitalic) |
| `[ext1, ext2, ext3]`                                        | [`union(ext1, ext2, ext3)`](/references/core#union)                                                                      |
| `useRemirror({ extensions, content })`                      | [`createEditor({ extension, defaultContent })`](/references/core#createeditor)                                           |
| `<Remirror manager={manager} state={state} onChange={...}>` | [`<ProseKit editor={editor}><div ref={editor.mount} />`](/references/react#prosekit)                                     |
| `useCommands().toggleBold()`                                | [`editor.commands.toggleBold()`](/extensions/bold#togglebold)                                                            |
| `useChainedCommands().toggleBold().toggleItalic().run()`    | call commands separately, or write a custom Command                                                                      |
| `commands.toggleBold.enabled()`                             | [`editor.commands.toggleBold.canExec()`](/references/core#commandaction)                                                 |
| `useActive().bold()`                                        | [`editor.marks.bold.isActive()`](/references/core#markaction)                                                            |
| `useActive().heading({ level: 1 })`                         | [`editor.nodes.heading.isActive({ level: 1 })`](/references/core#nodeaction)                                             |
| `useHelpers().getHTML()` / `getJSON()`                      | [`editor.getDocHTML()`](/references/core#getdochtml) / [`editor.getDocJSON()`](/references/core#getdocjson)              |
| `commands.setContent(html)`                                 | [`editor.setContent(html)`](/references/core#setcontent)                                                                 |
| `createKeymap()` (extension method)                         | [`defineKeymap({ ... })`](/references/core#definekeymap)                                                                 |
| `createInputRules()` (extension method)                     | [`defineInputRule(...)`](/references/extensions/input-rule#defineinputrule)                                              |
| `OnChangeJSON` / `useEditorEvent('docChanged')`             | [`useDocChange(handler)`](/references/react#usedocchange)                                                                |

**Remirror**

```tsx
import 'remirror/styles/all.css'

import { Remirror, useRemirror } from '@remirror/react'
import { BoldExtension, ItalicExtension, UnderlineExtension } from 'remirror/extensions'

function extensions() {
  return [
    new BoldExtension(),
    new ItalicExtension(),
    new UnderlineExtension(),
  ]
}

export function Editor() {
  const { manager, state } = useRemirror({
    extensions,
    content: '<p>Hello</p>',
    stringHandler: 'html',
  })

  return <Remirror manager={manager} initialContent={state} />
}
```

**ProseKit**

```tsx
'use client'

import 'prosekit/basic/style.css'

import { defineBasicExtension } from 'prosekit/basic'
import { createEditor } from 'prosekit/core'
import { ProseKit } from 'prosekit/react'
import { useMemo } from 'react'

export function Editor() {
  const editor = useMemo(() => {
    return createEditor({
      extension: defineBasicExtension(),
      defaultContent: '<p>Hello</p>',
    })
  }, [])

  return (
    <ProseKit editor={editor}>
      <div ref={editor.mount} />
    </ProseKit>
  )
}
```

### Sharp edges

- **No extension classes.** Remirror extensions are subclasses of `NodeExtension` / `MarkExtension` / `PlainExtension`, instantiated with `new` and wired through a `manager`. ProseKit extensions are plain values returned from [`define*`](/concepts/extensions#per-feature-define-factories) functions, composed with [`union(...)`](/references/core#union). Lifecycle methods like `createKeymap()` and `createInputRules()` become standalone [`defineKeymap({...})`](/references/core#definekeymap) and [`defineInputRule(...)`](/references/extensions/input-rule#defineinputrule) in the same [`union`](/references/core#union).
- **No manager / state split.** Remirror gives you `{ manager, state, onChange }` and you wire all three into `<Remirror>`. ProseKit gives you a single `editor` instance you mount into a DOM node via [`editor.mount`](/references/core#mount) (a callback ref) inside [`<ProseKit editor={editor}>`](/references/react#prosekit).
- **No `chain().run()`.** Each [`editor.commands.foo()`](/references/core#commands) call runs as its own transaction. To group several edits into one transaction, write a function that returns a ProseMirror [`Command`](/references/pm/state#command) and pass it to [`editor.exec(...)`](/references/core#exec).
- **`active` and `enabled` are methods on the editor, not React hooks.** Read them inline (e.g. [`editor.commands.toggleBold.canExec()`](/references/core#commandaction) or [`editor.marks.bold.isActive()`](/references/core#markaction)) and pull the booleans out through [`useEditorDerivedValue`](/frameworks/react#useeditorderivedvalue) when you want React to re-render on change.
- **Helpers live on the editor, not in `useHelpers()`.** [`editor.getDocHTML()`](/references/core#getdochtml) and [`editor.getDocJSON()`](/references/core#getdocjson) replace the Remirror helpers. There's no built-in `getText()`, so read [`editor.view.state.doc.textContent`](/references/pm/model#textcontent) if you need the plain string.
- **Subscribing to changes uses hooks, not components.** Replace `<OnChangeJSON onChange={...}>` with [`useDocChange`](/frameworks/react#usedocchange) (fires on document edits) or [`useStateUpdate`](/frameworks/react#usestateupdate) (fires on every state update, including selection changes).

## From plain ProseMirror

ProseKit is a thin layer over ProseMirror, so your existing schema, plugins, and commands keep working. Most migrations are about _replacing_ ad-hoc setup code with ProseKit primitives, not rewriting your editor from scratch.

### What ProseKit gives you on top of ProseMirror

- **Composition.** [`union(define*())`](/references/core#union) instead of hand-managing [`Schema`](/references/pm/model#schema-3), [`EditorState`](/references/pm/state#editorstate), and a plugin array.
- **Typed commands.** [`editor.commands.toggleBold()`](/extensions/bold#togglebold) instead of a loose [`dispatch(toggleMark(...))`](/references/pm/commands#togglemark).
- **Node/mark actions.** [`editor.marks.bold.isActive()`](/references/core#markaction) and [`editor.nodes.heading.isActive({ level: 1 })`](/references/core#nodeaction) without writing selection-walking helpers.
- **Per-event handlers.** [`defineKeyDownHandler`](/references/core#definekeydownhandler), [`definePasteHandler`](/references/core#definepastehandler), etc., instead of writing a [`Plugin`](/references/pm/state#plugin) for each.
- **A consistent extension model.** Every feature (your custom ones included) ships as a [`union(...)`](/references/core#union) of small parts.

### Reusing what you have

#### Existing plugins

Wrap any [`Plugin`](/references/pm/state#plugin) you already have with [`definePlugin`](/references/core#defineplugin) and add it with [`union`](/references/core#union):

```ts twoslash
import { definePlugin } from 'prosekit/core'
import { Plugin, PluginKey } from 'prosekit/pm/state'

const myPlugin = definePlugin(
  new Plugin({
    key: new PluginKey('my-plugin'),
    state: {
      init: () => 0,
      apply: (_, value) => value + 1,
    },
  }),
)
```

#### Existing schema specs

[`defineNodeSpec`](/references/core#definenodespec) and [`defineMarkSpec`](/references/core#definemarkspec) accept the exact same options as ProseMirror's [`NodeSpec`](/references/pm/model#nodespec) / [`MarkSpec`](/references/pm/model#markspec). If you have a [`Schema`](/references/pm/model#schema-3) factory today, port one type at a time:

```ts twoslash
import { defineNodeSpec } from 'prosekit/core'

const fancyParagraph = defineNodeSpec({
  name: 'fancyParagraph',
  content: 'inline*',
  group: 'block',
  parseDOM: [{ tag: 'p.fancy' }],
  toDOM: () => ['p', { class: 'fancy' }, 0],
})
```

#### Existing commands

A ProseMirror [`Command`](/references/pm/state#command) is just a `(state, dispatch?, view?) => boolean`. You can pass yours directly to [`editor.exec(...)`](/references/core#exec):

```ts twoslash
import { defineBasicExtension } from 'prosekit/basic'
import { createEditor } from 'prosekit/core'
import type { Command } from 'prosekit/pm/state'

declare const myExistingCommand: Command

const editor = createEditor({ extension: defineBasicExtension() })
editor.exec(myExistingCommand)
```

To expose it as a named action ([`editor.commands.myThing()`](/references/core#commands)), wrap it in a [`defineCommands`](/references/core#definecommands):

```ts twoslash
import { defineCommands } from 'prosekit/core'
import type { Command } from 'prosekit/pm/state'
declare const myExistingCommand: Command

defineCommands({
  myThing: () => myExistingCommand,
})
```

### Re-exports of the underlying packages

[`prosekit/pm/*`](/references/pm) re-exports the standard ProseMirror packages, so you can drop the direct `prosemirror-state` / `prosemirror-model` dependencies if you want a single import root. The re-exports are type-compatible with the originals, and using both side-by-side works.

### Sharp edges

- **[`createEditor`](/references/core#createeditor) doesn't take a [`state`](/references/pm/state#editorstate) directly.** Pass your initial doc as [`defaultContent`](/references/core#defaultcontent) (JSON, HTML, or a DOM element).
- **[`editor.view`](/references/core#view) throws until you call [`editor.mount(...)`](/references/core#mount).** Use [`editor.mounted`](/references/core#mounted) to check before reading view-dependent state, and don't read [`view`](/references/core#view) during construction.
- **Plugins added via [`editor.use(...)`](/references/core#use)** persist until you call the returned dispose function. Don't [`use(...)`](/references/core#use) inside a command. Wire it from your component / setup code instead.

## See also

- [Concepts → Architecture](/concepts/architecture)
- [Concepts → The Editor](/concepts/editor)
- [Concepts → Extensions](/concepts/extensions)
- [Frameworks → React](/frameworks/react)
- [Custom extensions](/guides/custom-extensions)
