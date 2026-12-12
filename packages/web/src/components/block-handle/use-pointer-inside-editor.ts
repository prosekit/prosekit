import { createSignal, type HostElement } from '@aria-ui/core'
import { useGlobalEventListener } from '@aria-ui/utils'
import type { Editor } from '@prosekit/core'

import { getSafeEditorView } from '../../utils/get-safe-editor-view.ts'

/**
 * Whether the pointer is over the editor or the block handle. It is false when
 * the pointer is over another element, for example a dialog that covers the
 * editor.
 */
export function usePointerInsideEditor(host: HostElement, getEditor: () => Editor | null): () => boolean {
  const state = createSignal(true)
  useGlobalEventListener(host, 'pointerover', (event) => {
    const view = getSafeEditorView(getEditor())
    const path = event.composedPath()
    state.set(!view || path.includes(view.dom) || path.includes(host))
  })
  return state.get
}
