import { isElementLike } from '@ocavue/utils'
import { defineClipboardSerializer, type PlainExtension } from '@prosekit/core'
import { joinListElements, listToDOM, normalizeTaskListElements } from 'prosemirror-flat-list'

/**
 * @internal
 */
export function defineListSerializer(): PlainExtension {
  return defineClipboardSerializer({
    serializeFragmentWrapper: (fn) => {
      return (...args) => {
        const dom = fn(...args)
        return normalizeTaskListElements(joinListElements(dom))
      }
    },
    serializeNodeWrapper: (fn) => {
      return (...args) => {
        const dom = fn(...args)
        return isElementLike(dom)
          ? normalizeTaskListElements(joinListElements(dom))
          : dom
      }
    },
    nodesFromSchemaWrapper: (fn) => {
      return (...args) => {
        const nodes = fn(...args)
        return {
          ...nodes,
          list: (node) => listToDOM({ node, nativeList: true }),
        }
      }
    },
  })
}
