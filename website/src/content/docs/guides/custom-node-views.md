---
title: Custom node views
description: Render a node with a framework component when toDOM isn't enough
sidebar:
  order: 65
---

Most nodes render fine via the [`toDOM`](/references/pm/model#todom) you wrote in their spec. Reach for a **node view** when you need:

- Interactive content inside the node (buttons, inputs).
- Live data (an embed that fetches metadata).
- Per-instance state ProseMirror's selection model can't express.

See [Concepts → Views](/concepts/views) for the full mental model; this guide is the cookbook.

## Pick the right wrapper

Every framework integration ships a `define<Framework>NodeView`:

| Framework | Wrapper                                                           |
| --------- | ----------------------------------------------------------------- |
| React     | [`defineReactNodeView`](/references/react#definereactnodeview)    |
| Vue       | [`defineVueNodeView`](/references/vue#definevuenodeview)          |
| Preact    | [`definePreactNodeView`](/references/preact#definepreactnodeview) |
| Svelte    | [`defineSvelteNodeView`](/references/svelte#definesveltenodeview) |
| Solid     | [`defineSolidNodeView`](/references/solid#definesolidnodeview)    |

If you don't use any of these frameworks, use the framework-agnostic [`defineNodeView`](/references/core#definenodeview) which takes a ProseMirror [`NodeViewConstructor`](/references/pm/view#nodeviewconstructor).

## Recipe: a clickable image

```tsx
import { union } from 'prosekit/core'
import { defineImage } from 'prosekit/extensions/image'
import { defineReactNodeView, type ReactNodeViewProps } from 'prosekit/react'

function ImageView(props: ReactNodeViewProps) {
  const src = String(props.node.attrs.src ?? '')
  return (
    <img
      src={src}
      alt={String(props.node.attrs.alt ?? '')}
      data-selected={props.selected ? '' : undefined}
    />
  )
}

export function defineCustomImage() {
  return union(
    defineImage(),
    defineReactNodeView({
      name: 'image',
      component: ImageView,
    }),
  )
}
```

The [`selected`](/references/react#selected) prop comes from the editor selection. Use it to highlight the node when the user clicks on it.

## Updating attributes

[`props.setAttrs(partial)`](/references/react#setattrs) updates the node attributes. Combine with the [Resizable](/components/resizable) component to persist drag-resize state:

```tsx
import type { ReactNodeViewProps } from 'prosekit/react'
import { ResizableHandle, ResizableRoot } from 'prosekit/react/resizable'

function ResizableImageView(props: ReactNodeViewProps) {
  return (
    <ResizableRoot
      width={Number(props.node.attrs.width ?? 480)}
      onResizeEnd={({ width }) => props.setAttrs({ width })}
    >
      <img src={String(props.node.attrs.src ?? '')} />
      <ResizableHandle />
    </ResizableRoot>
  )
}
```

## Editable content

If your node has editable content, pass [`props.contentRef`](/references/react#contentref-1) as the `ref` of the element that should hold it. This example adds a button to a `callout` node:

```tsx
import { defineNodeSpec, union } from 'prosekit/core'
import { defineReactNodeView, type ReactNodeViewProps } from 'prosekit/react'

function CalloutView(props: ReactNodeViewProps) {
  return (
    <div data-tone={props.node.attrs.tone}>
      <button contentEditable={false} onClick={() => props.setAttrs({ tone: 'warning' })}>
        Warning
      </button>
      <div ref={props.contentRef} />
    </div>
  )
}

export function defineCallout() {
  return union(
    defineNodeSpec({
      name: 'callout',
      group: 'block',
      content: 'block+',
      attrs: { tone: { default: 'info' } },
      parseDOM: [
        {
          tag: 'div[data-callout]',
          getAttrs: (element) => ({ tone: element.getAttribute('data-tone') ?? 'info' }),
        },
      ],
      toDOM: (node) => ['div', { 'data-callout': '', 'data-tone': node.attrs.tone }, 0],
    }),
    defineReactNodeView({
      name: 'callout',
      component: CalloutView,
    }),
  )
}
```

- Set `contentEditable={false}` on the parts that users should not edit.
- To hide the content, use CSS. Keep the element with [`contentRef`](/references/react#contentref-1) rendered.
- The content is wrapped in a `<div>`, or in a `<span>` for an inline node. To use another tag, set [`contentAs`](/references/react#contentas-1), for example `contentAs: 'code'`.
- In React and Vue, a node view component cannot provide a value to the node views nested inside it. Provide the value above `<ProseKit>` ([React](/references/react#prosekit), [Vue](/references/vue#prosekit)) instead, with React context or Vue `provide()`.

## More examples

- [code-block-themes](/examples/code-block-themes): a code block that lets you pick a syntax highlighting theme from a dropdown
- [image-view](/examples/image-view): custom image node views with resize support.
