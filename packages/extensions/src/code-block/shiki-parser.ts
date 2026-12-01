import type { Parser } from 'prosemirror-highlight'
import { createParser } from 'prosemirror-highlight/shiki'
import type { CodeOptionsMultipleThemes, CodeOptionsSingleTheme } from 'shiki'

import type { ShikiBundledLanguage, ShikiBundledTheme } from './shiki-bundle.ts'
import { createOrGetHighlighter, type HighlighterOptions } from './shiki-highlighter.ts'

/**
 * The theme options given to Shiki's `codeToTokens`: a single theme, or
 * multiple themes.
 *
 * @internal
 */
export type ShikiParserThemeOptions =
  | CodeOptionsSingleTheme<ShikiBundledTheme>
  | CodeOptionsMultipleThemes<ShikiBundledTheme>

/**
 * @internal
 */
export function createLazyParser(
  highlighterOptions: HighlighterOptions,
  themeOptions: ShikiParserThemeOptions = { theme: highlighterOptions.themes[0] },
): Parser {
  let parser: Parser | undefined

  return function lazyParser(options) {
    const language = (options.language || '') as ShikiBundledLanguage
    const { highlighter, promise } = createOrGetHighlighter({
      ...highlighterOptions,
      langs: [language],
    })

    if (!highlighter) {
      return promise
    }

    if (!parser) {
      parser = createParser(highlighter, themeOptions)
    }
    return parser(options)
  }
}
