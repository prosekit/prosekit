import type { Extension } from '@prosekit/core'
import type { CodeOptionsMultipleThemes, SpecialLanguage } from 'shiki'

import { defineCodeBlockHighlight } from './code-block-highlight.ts'
import type { ShikiBundledLanguage, ShikiBundledTheme } from './shiki-bundle.ts'
import type { ShikiHighlighterOptions } from './shiki-highlighter-chunk.ts'
import { createLazyParser, type ShikiParserThemeOptions } from './shiki-parser.ts'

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
   * - A list of themes to pre-load. The first theme in the list will be used
   *   to render the code block.
   * - A map of color names to themes, e.g. `{ light: 'github-light', dark:
   *   'github-dark' }`, to render [multiple
   *   themes](https://shiki.style/guide/dual-themes). The tokens get the color
   *   of the `defaultColor` theme, and the colors of the other themes in CSS
   *   variables (`--shiki-dark`) that your CSS can switch to.
   *
   * @default ['one-dark-pro']
   */
  themes?: ShikiBundledTheme[] | Partial<Record<string, ShikiBundledTheme>>

  /**
   * With a map of `themes`, the theme rendered by default (the inline
   * `color`). See Shiki's
   * [`defaultColor`](https://shiki.style/guide/dual-themes#without-default-color).
   *
   * @default 'light'
   */
  defaultColor?: CodeOptionsMultipleThemes['defaultColor']

  /**
   * With a map of `themes`, the prefix of the CSS variables holding the colors
   * of the other themes.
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
 * With a map of `themes`, these are the colors of the `defaultColor` theme, and
 * the code block elements also get the colors of the other themes, e.g.
 * `--shiki-dark` and `--shiki-dark-bg`.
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
  let themeList: ShikiBundledTheme[]
  let themeOptions: ShikiParserThemeOptions
  if (Array.isArray(themes)) {
    themeList = themes
    themeOptions = { theme: themes[0] }
  } else {
    themeList = Object.values(themes).filter((theme) => theme != null)
    themeOptions = { themes }
    if (defaultColor !== undefined) themeOptions.defaultColor = defaultColor
    if (cssVariablePrefix !== undefined) themeOptions.cssVariablePrefix = cssVariablePrefix
  }
  const parser = createLazyParser({ themes: themeList, langs, ...rest }, themeOptions)
  return defineCodeBlockHighlight({ parser, nodeTypes })
}
