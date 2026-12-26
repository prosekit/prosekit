import { describe, expect, it } from 'vitest'
import { keyboard } from 'vitest-browser-commands/playwright'

import { setupTest } from '../testing/index.ts'
import { inputText } from '../testing/keyboard.ts'

describe('defineLinkCommands', () => {
  const { editor, n, m } = setupTest()
  const href = 'https://example.com'
  const doc1 = n.doc(n.p('<a>foo<b> bar'))
  const doc2 = n.doc(n.p(m.link({ href }, '<a>foo<b>'), ' bar'))
  const doc3 = n.doc(n.p(m.link({ href }, 'f<a>oo'), ' bar'))

  it('should add a link', () => {
    editor.set(doc1)
    editor.commands.addLink({ href })
    expect(editor.view.state.doc.toJSON()).toEqual(doc2.toJSON())
  })

  it('should remove a link', () => {
    editor.set(doc1)
    editor.commands.removeLink()
    expect(editor.view.state.doc.toJSON()).toEqual(doc1.toJSON())
  })

  it('should toggle a link', () => {
    editor.set(doc1)
    editor.commands.toggleLink({ href })
    expect(editor.view.state.doc.toJSON()).toEqual(doc2.toJSON())
    editor.commands.toggleLink({ href })
    expect(editor.view.state.doc.toJSON()).toEqual(doc1.toJSON())
  })

  it('should expand the selection to cover the link', () => {
    editor.set(doc3)
    expect(editor.view.state.selection.empty).toBe(true)
    editor.commands.expandLink()
    expect(editor.view.state.selection.empty).toBe(false)
    expect(editor.view.state.doc.toJSON()).toEqual(doc2.toJSON())
  })
})

describe('defineLinkInputRule', () => {
  it('should insert a link after pressing Space', async () => {
    const { editor } = setupTest()
    await inputText('https://example.com')
    expect(editor.view.state.doc.toString()).toMatchInlineSnapshot(
      `"doc(paragraph("https://example.com"))"`,
    )
    await inputText(' ')
    expect(editor.view.state.doc.toString()).toMatchInlineSnapshot(
      `"doc(paragraph(link("https://example.com"), " "))"`,
    )
  })

  it('should handle a link before a period', async () => {
    const { editor } = setupTest()
    await inputText('https://example.com')
    expect(editor.view.state.doc.toString()).toMatchInlineSnapshot(
      `"doc(paragraph("https://example.com"))"`,
    )
    await inputText('.')
    expect(editor.view.state.doc.toString()).toMatchInlineSnapshot(
      `"doc(paragraph("https://example.com."))"`,
    )
    await inputText(' ')
    expect(editor.view.state.doc.toString()).toMatchInlineSnapshot(
      `"doc(paragraph(link("https://example.com"), ". "))"`,
    )
  })
})

describe('automatic link boundaries', () => {
  it.each(['Space', 'Enter'])('keeps surrounding text outside the link on %s', async (key) => {
    const { editor } = setupTest()
    await inputText('mail me@www.example.com then https://user@example.com/path (see https://example.com/A_(B))')
    await keyboard.press(key)
    const paragraph = editor.view.dom.querySelector('p')!
    expect(Array.from(paragraph.querySelectorAll('a'), (a) => [a.textContent, a.getAttribute('href')])).toEqual([
      ['https://user@example.com/path', 'https://user@example.com/path'],
      ['https://example.com/A_(B)', 'https://example.com/A_(B)'],
    ])
  })
})

describe('defineLinkEnterRule', () => {
  it('should insert a link after pressing Enter', async () => {
    const { editor } = setupTest()
    await inputText('https://example.com')
    expect(editor.view.state.doc.toString()).toMatchInlineSnapshot(
      `"doc(paragraph("https://example.com"))"`,
    )
    await keyboard.press('Enter')
    expect(editor.view.state.doc.toString()).toMatchInlineSnapshot(
      `"doc(paragraph(link("https://example.com")), paragraph)"`,
    )
  })
})
