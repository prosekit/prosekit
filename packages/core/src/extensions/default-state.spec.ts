import { describe, expect, it } from 'vitest'

import { createEditor } from '../editor/editor.ts'
import { defineTestExtension } from '../testing/index.ts'
import { inputText } from '../testing/keyboard.ts'

import type { DefaultStateOptions } from './default-state.ts'

describe('defineDefaultState', () => {
  const docJSON = {
    type: 'doc',
    content: [
      { type: 'paragraph', content: [{ type: 'text', text: 'docJSON' }] },
    ],
  }
  const docHTMLString = '<p>docHTMLString</p>'
  const docHTMLElement = document.createElement('p')
  docHTMLElement.innerHTML = 'docHTMLElement'

  it('can set the default document', () => {
    const run = (options: DefaultStateOptions): string => {
      const extension = defineTestExtension()
      const editor = createEditor({ extension, ...options })
      return editor.state.doc.toString()
    }

    expect(run({ defaultContent: docJSON })).toContain('docJSON')
    expect(run({ defaultContent: docHTMLString })).toContain('docHTMLString')
    expect(run({ defaultContent: docHTMLElement })).toContain('docHTMLElement')
  })

  it('can set the default selection', () => {
    const extension = defineTestExtension()
    const editor = createEditor({
      extension,
      defaultContent: docJSON,
      defaultSelection: {
        anchor: 4,
        head: 1,
        type: 'text',
      },
    })

    expect(editor.state.selection.toJSON()).toEqual({
      anchor: 4,
      head: 1,
      type: 'text',
    })
    expect(editor.state.selection.content().content.toString()).toEqual(
      '<paragraph("doc")>',
    )
  })

  it('keeps the marks of the first inserted text', async () => {
    const editor = createEditor({
      extension: defineTestExtension(),
      defaultContent: {
        type: 'doc',
        content: [
          { type: 'paragraph', content: [{ type: 'text', text: 'bold', marks: [{ type: 'bold' }] }] },
        ],
      },
      defaultSelection: { type: 'text', anchor: 3, head: 3 },
    })
    expect(editor.state.storedMarks).toBeNull()

    editor.mount(document.body.appendChild(document.createElement('div')))
    editor.focus()
    await inputText('x')

    expect(editor.getDocJSON().content).toEqual([
      { type: 'paragraph', content: [{ type: 'text', text: 'boxld', marks: [{ type: 'bold' }] }] },
    ])
  })
})
