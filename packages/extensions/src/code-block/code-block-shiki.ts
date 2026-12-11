import type { Extension } from '@prosekit/core'
import type { CodeOptionsMultipleThemes, SpecialLanguage } from 'shiki'

import { defineCodeBlockHighlight } from './code-block-highlight.ts'
import type { ShikiBundledLanguage, ShikiBundledTheme } from './shiki-bundle.ts'
import type { ShikiHighlighterOptions } from './shiki-highlighter-chunk.ts'
import { createLazyParser } from './shiki-parser.ts'

/**
 * The options to configure the Shiki highlighter.
 */
export interface CodeBlockShikiOptions extends Omit<ShikiHighlighterOptions, 'themes' | 'langs' | 'engine'> {
  /**
   * ProseMirror node types to highlight.
   *
   * @default ['codeBlock', 'mathBlock']
   */
  nodeTypes?: string[]

  /**
   * The Shiki themes of the code blocks, either:
   *
   * - A list of themes to pre-load. The first theme in the list renders the
   *   code blocks.
   * - A map of color names to themes, e.g. `{ light: 'github-light', dark:
   *   'github-dark' }`, to render [multiple
   *   themes](https://shiki.style/guide/dual-themes).
   *
   * @default ['one-dark-pro']
   */
  themes?: ShikiBundledTheme[] | Partial<Record<string, ShikiBundledTheme>>

  /**
   * With a map of `themes`, the color name of the theme that sets the colors
   * of the code blocks. `'light-dark()'` uses the `light` and `dark` themes,
   * and follows the CSS `color-scheme` property. `false` sets no colors, only
   * the CSS variables of every theme.
   *
   * @default 'light'
   */
  defaultColor?: CodeOptionsMultipleThemes['defaultColor']

  /**
   * With a map of `themes`, the prefix of the CSS variables.
   *
   * @default '--shiki-'
   */
  cssVariablePrefix?: string

  /**
   * A list of Shiki languages to pre-load.
   *
   * @default ['text']
   */
  langs?: (ShikiBundledLanguage | SpecialLanguage)[]

  /**
   * The RegExp engine to use. By default, the JavaScript engine is used.
   */
  engine?: ShikiHighlighterOptions['engine']
}

/**
 * Adds syntax highlighting to code blocks using the [Shiki](https://github.com/shikijs/shiki) package.
 *
 * It will set two CSS variables on the code block elements:
 *
 * - `--prosemirror-highlight`: sets text color
 * - `--prosemirror-highlight-bg`: sets background color
 *
 * With a map of `themes`, the code block elements also get the colors of the
 * other themes, e.g. `--shiki-dark` and `--shiki-dark-bg`.
 *
 * @param options - The options to configure the Shiki highlighter.
 */
export function defineCodeBlockShiki({
  nodeTypes,
  themes = ['one-dark-pro'],
  langs = ['text'],
  defaultColor,
  cssVariablePrefix,
  ...rest
}: CodeBlockShikiOptions = {}): Extension {
  const parser = Array.isArray(themes)
    ? createLazyParser({ themes, langs, ...rest }, { theme: themes[0] })
    : createLazyParser(
      { themes: Object.values(themes).filter((theme) => theme != null), langs, ...rest },
      { themes, defaultColor, cssVariablePrefix },
    )
  return defineCodeBlockHighlight({ parser, nodeTypes })
}
