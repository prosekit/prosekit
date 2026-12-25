import type { Editor, Extension } from '@prosekit/core'
import { createContext, useContext, type Context } from 'solid-js'

const editorContext = createContext<Editor | null>(null)

/**
 * @internal
 */
export function useEditorContext<E extends Extension>(): Editor<E> | null {
  return useContext(editorContext)
}

/**
 * @internal
 */
export const EditorContextProvider: Context<Editor | null> = editorContext
