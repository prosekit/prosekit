import { Plugin } from '@prosekit/pm/state'

import { ProseKitError } from '../error.ts'
import { defineFacetPayload } from '../facets/facet-extension.ts'
import { defineFacet, type Facet } from '../facets/facet.ts'
import { stateFacet, type PluginContext, type PluginFactory, type StatePayload } from '../facets/state.ts'
import type { PlainExtension } from '../types/extension.ts'

/**
 * Adds a ProseMirror plugin to the editor.
 *
 * @param plugin - The ProseMirror plugin to add, or an array of plugins, or a
 * function that returns one or multiple plugins. Each editor calls the function
 * once, and reuses the returned plugins while the extension stays in the
 * editor.
 */
export function definePlugin(
  plugin: Plugin | Plugin[] | PluginFactory,
): PlainExtension {
  return definePluginPayload(plugin)
}

function definePluginPayload(payload: PluginPayload): PlainExtension {
  return defineFacetPayload(pluginFacet, [payload]) as PlainExtension
}

/**
 * A plugin, an array of plugins, or a function that returns them.
 *
 * The editor identifies a function by reference. It calls each function once
 * and reuses the returned plugins while the function stays in the editor. A
 * facet that needs different plugins must return a new function.
 *
 * @internal
 */
export type PluginPayload = Plugin | Plugin[] | PluginFactory

/**
 * @internal
 */
export const pluginFacet: Facet<PluginPayload, StatePayload> = defineFacet({
  reducer: (payloads): StatePayload => {
    const getPlugins = ({ callFactory }: PluginContext): Plugin[] => {
      // An array of plugins from lower to higher priority.
      const plugins: Plugin[] = []

      for (const payload of payloads) {
        if (payload instanceof Plugin) {
          plugins.push(payload)
        } else if (
          Array.isArray(payload)
          && payload.every((p) => p instanceof Plugin)
        ) {
          plugins.push(...payload)
        } else if (typeof payload === 'function') {
          plugins.push(...callFactory(payload))
        } else {
          throw new ProseKitError('Invalid plugin')
        }
      }

      // An array of plugins from higher to lower priority. This matches the
      // order of plugins required by ProseMirror.
      return plugins.reverse()
    }

    return { getPlugins }
  },
  parent: stateFacet,
})
