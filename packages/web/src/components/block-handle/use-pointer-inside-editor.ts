import { createSignal, type HostElement } from '@aria-ui/core'
import { useGlobalEventListener } from '@aria-ui/utils'
import { isElementLike } from '@ocavue/utils'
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
    const target = event.target
    state.set(!view || !isElementLike(target) || view.dom.contains(target) || host.contains(target))
  })
  return state.get
}
