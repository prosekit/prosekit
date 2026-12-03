<script lang="ts">
import { union, type Editor } from '@prosekit/core'
import { useSvelteRenderer } from '@prosemirror-adapter/svelte'
import { queueExtension } from '@prosekit/web'
import { getAllContexts, onDestroy } from 'svelte'
import { defineSvelteMarkViewFactory } from '../../extensions/svelte-mark-view.ts'
import { defineSvelteNodeViewFactory } from '../../extensions/svelte-node-view.ts'

export let editor: Editor

const { renderSvelteRenderer, removeSvelteRenderer } = useSvelteRenderer()
const context = getAllContexts()

const extension = union([
  defineSvelteMarkViewFactory(renderSvelteRenderer, removeSvelteRenderer, context),
  defineSvelteNodeViewFactory(renderSvelteRenderer, removeSvelteRenderer, context),
])

// The editor is usually mounted by a child of this component, so it's not
// mounted yet. Adding the node view factories now lets the editor render the
// document with the Svelte node views right away, instead of rendering it a
// second time when they are added after mounting. If the editor is already
// mounted, adding them would render Svelte components synchronously, so queue
// them instead.
onDestroy(editor.mounted ? queueExtension(editor, extension) : editor.use(extension))
</script>

<slot />
