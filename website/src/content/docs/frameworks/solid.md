---
title: Solid
description: Use ProseKit with Solid
sidebar:
  order: 50
---

ProseKit has first-class support for [Solid](https://github.com/solidjs/solid) via [`prosekit/solid`](/references/solid).

[`prosekit/solid`](/references/solid) requires Solid 2. Install `solid-js` and `@solidjs/web` in your project.

## Provider

[`<ProseKit editor={editor}>`](/references/solid#prosekit) provides context to its descendants. The component itself does not render any DOM, it only forwards children. Always wrap any UI that calls [`useEditor()`](/references/solid#useeditor) in this provider.

```tsx twoslash
// @jsx: react-jsx
// @jsxImportSource: @solidjs/web
import 'prosekit/basic/style.css'
import 'prosekit/basic/typography.css'

import type { JSX } from '@solidjs/web'
import { defineBasicExtension } from 'prosekit/basic'
import { createEditor } from 'prosekit/core'
import { ProseKit } from 'prosekit/solid'

export default function Editor(): JSX.Element {
  const extension = defineBasicExtension()
  const editor = createEditor({ extension })

  return (
    <ProseKit editor={editor}>
      <div ref={editor.mount} class="editor" />
    </ProseKit>
  )
}
```

## Hooks

### `useEditor`

```ts-tags
useEditor(options?: {
  update?: boolean
}): () => Editor
```

Returns an accessor [`() => Editor`](/references/core#editor). Call it inside JSX or effects.

```tsx
import type { JSX } from '@solidjs/web'
import { useEditor } from 'prosekit/solid'

export function BoldButton(): JSX.Element {
  const editor = useEditor()
  return (
    <button onClick={() => editor().commands.toggleBold()}>
      Bold
    </button>
  )
}
```

### `useEditorDerivedValue`

```ts-tags
useEditorDerivedValue(
  derive: (editor: Editor) => Derived,
  options?: { editor?: Editor },
): () => Derived
```

Returns an accessor that re-runs `derive` on every editor state change.

### `useExtension`, `useKeymap`, `useDocChange`, `useStateUpdate`

Same options shape as [React](/frameworks/react). All four return `void` and bind to the calling component's lifecycle.

## Custom node and mark views

```tsx
import type { JSX } from '@solidjs/web'
import { defineSolidNodeView, type SolidNodeViewProps } from 'prosekit/solid'

function ImageView(props: SolidNodeViewProps): JSX.Element {
  const src = () => String(props.node.attrs.src ?? '')
  return <img src={src()} alt={String(props.node.attrs.alt ?? '')} />
}

const extension = defineSolidNodeView({
  name: 'image',
  component: ImageView,
})
```

[`defineSolidMarkView`](/references/solid#definesolidmarkview) is the mark equivalent.

## See also

- [The Editor concept page](/concepts/editor)
- [Components](/components/overview)
- [`prosekit/solid` reference](/references/solid)
- [Minimal example](/examples/minimal?framework=solid)
- [Full-featured example](/examples/full?framework=solid)
