import { union } from '@prosekit/core'
import { describe, expect, it } from 'vitest'

import { defineTestExtension, setupTestFromExtension } from '../testing/index.ts'

import { defineCodeBlockShiki, type CodeBlockShikiOptions } from './code-block-shiki.ts'

async function setupHighlighted(options: CodeBlockShikiOptions) {
  const extension = union(defineTestExtension(), defineCodeBlockShiki(options))
  const { editor, n } = setupTestFromExtension(extension)
  editor.set(n.doc(n.codeBlock({ language: 'javascript' }, 'const a = 1')))

  const tokens = () => Array.from(editor.view.dom.querySelectorAll<HTMLElement>('pre span.shiki'))
  await expect.poll(() => tokens().length, { timeout: 10_000 }).toBeGreaterThan(0)

  const pre = editor.view.dom.querySelector('pre')!
  const keyword = tokens().find((token) => token.textContent === 'const')!
  return { pre, keyword }
}

describe('defineCodeBlockShiki', () => {
  it('renders the first theme of a list', async () => {
    const { pre, keyword } = await setupHighlighted({ themes: ['github-light'] })

    expect(keyword.style.color).toBe('rgb(215, 58, 73)')
    expect(keyword.style.getPropertyValue('--shiki-dark')).toBe('')
    expect(pre.style.getPropertyValue('--prosemirror-highlight')).toBe('#24292e')
    expect(pre.style.getPropertyValue('--prosemirror-highlight-bg')).toBe('#fff')
  })

  it('renders multiple themes with CSS variables', async () => {
    const { pre, keyword } = await setupHighlighted({
      themes: { light: 'github-light', dark: 'github-dark' },
    })

    expect(keyword.style.color).toBe('rgb(215, 58, 73)')
    expect(keyword.style.getPropertyValue('--shiki-dark')).toBe('#F97583')
    expect(pre.style.getPropertyValue('--prosemirror-highlight')).toBe('#24292e')
    expect(pre.style.getPropertyValue('--prosemirror-highlight-bg')).toBe('#fff')
    expect(pre.style.getPropertyValue('--shiki-dark')).toBe('#e1e4e8')
    expect(pre.style.getPropertyValue('--shiki-dark-bg')).toBe('#24292e')
  })

  it('renders the `light-dark()` color function', async () => {
    const { pre, keyword } = await setupHighlighted({
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: 'light-dark()',
    })

    expect(keyword.style.color).toContain('light-dark(')
    expect(pre.style.getPropertyValue('--prosemirror-highlight')).toBe('light-dark(#24292e, #e1e4e8)')
    expect(pre.style.getPropertyValue('--prosemirror-highlight-bg')).toBe('light-dark(#fff, #24292e)')
  })

  it('accepts the default color and the prefix of the CSS variables', async () => {
    const { keyword } = await setupHighlighted({
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: 'dark',
      cssVariablePrefix: '--code-',
    })

    expect(keyword.style.color).toBe('rgb(249, 117, 131)')
    expect(keyword.style.getPropertyValue('--code-light')).toBe('#D73A49')
  })
})
