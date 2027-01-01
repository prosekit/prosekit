import {
  addMark,
  defineCommands,
  defineMarkSpec,
  expandMark,
  removeMark,
  toggleMark,
  union,
  type Extension,
  type PlainExtension,
  type Union,
} from '@prosekit/core'
import { InputRule } from '@prosekit/pm/inputrules'

import { defineEnterRule } from '../enter-rule/index.ts'
import { defineInputRule } from '../input-rule/index.ts'
import { defineMarkRule } from '../mark-rule/index.ts'

import { defineLinkPasteRule } from './link-paste-rule.ts'
import { getLinkHref, LINK_ENTER_RE, LINK_INPUT_RE, LINK_MARK_RE } from './link-regex.ts'
import type { LinkAttrs } from './link-types.ts'

export { defineLinkPasteRule }
export type { LinkAttrs }

/**
 * @internal
 */
export type LinkSpecExtension = Extension<{
  Marks: {
    link: LinkAttrs
  }
}>

/**
 * @internal
 */
export function defineLinkSpec(): LinkSpecExtension {
  return defineMarkSpec<'link', LinkAttrs>({
    name: 'link',
    inclusive: false,
    attrs: {
      href: { validate: 'string' },
      target: { default: null, validate: 'string|null' },
      rel: { default: null, validate: 'string|null' },
    },
    parseDOM: [
      {
        tag: 'a[href]',
        getAttrs: (dom: HTMLElement) => {
          return {
            href: dom.getAttribute('href') || '',
            target: dom.getAttribute('target') || null,
            rel: dom.getAttribute('rel') || null,
          }
        },
      },
    ],
    toDOM(node) {
      const { href, target, rel } = node.attrs as LinkAttrs
      return ['a', { href, target, rel }, 0]
    },
  })
}

/**
 * @internal
 */
export type LinkCommandsExtension = Extension<{
  Commands: {
    addLink: [attrs: LinkAttrs]
    removeLink: []
    toggleLink: [attrs: LinkAttrs]
    expandLink: []
  }
}>

export function defineLinkCommands(): LinkCommandsExtension {
  return defineCommands({
    addLink: (attrs: LinkAttrs) => addMark({ type: 'link', attrs }),
    removeLink: () => removeMark({ type: 'link' }),
    toggleLink: (attrs: LinkAttrs) => toggleMark({ type: 'link', attrs }),
    expandLink: () => expandMark({ type: 'link' }),
  })
}

/**
 * The input rule behind {@link defineLinkInputRule}.
 *
 * @internal
 */
export const linkInputRule: InputRule = /* @__PURE__ */ new InputRule(LINK_INPUT_RE, (state, match, from) => {
  const href = getLinkHref(match)
  if (!href) return null

  const mark = state.schema.marks.link.create({ href })
  return state.tr.addMark(from, from + href.length, mark).insertText(' ')
})

/**
 * Apply link marks after pressing Space.
 *
 * @internal
 */
export function defineLinkInputRule(): PlainExtension {
  return defineInputRule(linkInputRule)
}

/**
 * Apply link marks after typing Enter.
 *
 * @internal
 */
export function defineLinkEnterRule(): PlainExtension {
  return defineEnterRule({
    regex: LINK_ENTER_RE,
    handler: ({ state, from, match }) => {
      const href = getLinkHref(match)
      if (!href) return null

      const mark = state.schema.marks.link.create({ href })
      const tr = state.tr.addMark(from, from + href.length, mark)
      return tr.docChanged ? tr : null
    },
  })
}

/**
 * Apply and remove link marks to the text during typing.
 *
 * @internal
 */
export function defineLinkMarkRule(): PlainExtension {
  return defineMarkRule({
    regex: LINK_MARK_RE,
    type: 'link',
    attrs: (match) => ({ href: match[1] }),
  })
}

/**
 * @internal
 */
export type LinkExtension = Union<[LinkSpecExtension, LinkCommandsExtension]>

export function defineLink(): LinkExtension {
  return union(
    defineLinkSpec(),
    defineLinkCommands(),
    defineLinkInputRule(),
    defineLinkEnterRule(),
    defineLinkPasteRule(),
  )
}
