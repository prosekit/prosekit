import type { HostElement } from '@aria-ui/core'
import { defineMountHandler, defineUpdateHandler, union, type Editor, type UpdateHandler } from '@prosekit/core'

import { useEditorExtension } from './use-editor-extension.ts'

/**
 * @internal
 */
export function useEditorUpdateEvent(
  host: HostElement,
  getEditor: () => Editor | null,
  handler: UpdateHandler,
): void {
  const extension = union(
    defineMountHandler((view) => handler(view, view.state)),
    defineUpdateHandler(handler),
  )
  useEditorExtension(host, getEditor, extension)
}
