import { defineMountHandler, defineUpdateHandler, ProseKitError, union, type Editor, type Extension } from '@prosekit/core'
import { createSignal, onSettled } from 'solid-js'

import { useEditorContext } from '../contexts/editor-context.ts'

/**
 * Retrieves the editor instance from the nearest ProseKit component.
 */
export function useEditor<E extends Extension = any>(options?: {
  /**
   * Whether to update the component when the editor is mounted or editor state
   * is updated.
   *
   * @default false
   */
  update?: boolean
}): () => Editor<E> {
  const update = options?.update ?? false

  const editor = useEditorContext<E>()
  if (!editor) {
    throw new ProseKitError(
      'useEditor must be used within the ProseKit component',
    )
  }

  if (!update) {
    return () => editor
  }

  const [version, setVersion] = createSignal(0, { ownedWrite: true })
  const forceUpdate = () => setVersion((version) => version + 1)

  const extension = union(
    defineMountHandler(forceUpdate),
    defineUpdateHandler(forceUpdate),
  )
  onSettled(() => editor.use(extension))

  return () => {
    version()
    return editor
  }
}
