import type { Mark, ProseMirrorNode, Schema } from '@prosekit/pm/model'
import type { EditorStateConfig, Plugin, Selection } from '@prosekit/pm/state'

import { defineFacet, type Facet } from './facet.ts'
import { rootFacet, type RootPayload } from './root.ts'

/**
 * A function that creates one or multiple plugins for an editor.
 *
 * @internal
 */
export type PluginFactory = (context: { schema: Schema }) => Plugin | Plugin[]

/**
 * @internal
 */
export interface InitialStateContext {
  schema: Schema
}

/**
 * @internal
 */
export interface PluginContext {
  schema: Schema

  /**
   * Returns the plugins that the given factory creates for the current editor.
   * The editor calls a factory once, and reuses its plugins until the factory
   * is removed from the editor.
   */
  callFactory: (factory: PluginFactory) => readonly Plugin[]
}

/**
 * @internal
 */
export type InitialStateConfig = Pick<EditorStateConfig, 'doc' | 'selection' | 'storedMarks'>

/**
 * @internal
 */
export interface StatePayload {
  /**
   * Returns the initial document, selection and stored marks. The editor calls
   * it once, when the editor is created.
   */
  getInitialState?: (ctx: InitialStateContext) => InitialStateConfig

  /**
   * Returns the plugins from higher to lower priority. The editor calls it
   * when the editor is created, and each time an extension that provides
   * plugins is added or removed.
   */
  getPlugins?: (ctx: PluginContext) => readonly Plugin[]
}

export const stateFacet: Facet<StatePayload, RootPayload> = defineFacet({
  reducer: (payloads: StatePayload[]): RootPayload => {
    // An array of state payloads from higher to lower priority. This matches
    // the order of plugins required by ProseMirror.
    const reversedPayloads = [...payloads].reverse()

    const getInitialState = (ctx: InitialStateContext): InitialStateConfig => {
      let doc: ProseMirrorNode | undefined
      let selection: Selection | undefined
      const markSet = new Set<Mark>()

      for (const payload of reversedPayloads) {
        const config = payload.getInitialState?.(ctx)
        if (!config) continue

        doc ||= config.doc
        selection ||= config.selection

        for (const mark of (config.storedMarks ?? [])) {
          markSet.add(mark)
        }
      }

      return { doc, selection, storedMarks: Array.from(markSet) }
    }

    const getPlugins = (ctx: PluginContext): Plugin[] => {
      const pluginSet = new Set<Plugin>()

      for (const payload of reversedPayloads) {
        for (const plugin of (payload.getPlugins?.(ctx) ?? [])) {
          pluginSet.add(plugin)
        }
      }

      return Array.from(pluginSet)
    }

    return { state: { getInitialState, getPlugins } }
  },
  singleton: true,
  parent: rootFacet,
})
