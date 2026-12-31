import { noop, returnTrue } from '@ocavue/utils'
import { undo } from '@prosekit/pm/history'
import { Plugin, PluginKey, TextSelection } from '@prosekit/pm/state'
import { describe, expect, it, vi } from 'vitest'

import { insertText } from '../commands/insert-text.ts'
import { wrap } from '../commands/wrap.ts'
import { defineCommands } from '../extensions/command.ts'
import { defineDocChangeHandler } from '../extensions/events/doc-change.ts'
import { defineUpdateHandler } from '../extensions/events/plugin-view.ts'
import { defineKeymap } from '../extensions/keymap.ts'
import { definePlugin } from '../extensions/plugin.ts'
import { defineTestExtension, setupTest } from '../testing/index.ts'
import type { NodeJSON } from '../types/model.ts'

import { createEditor, type Editor } from './editor.ts'

describe('createEditor', () => {
  it('can mount the editor', () => {
    const div = document.body.appendChild(document.createElement('div'))
    const extension = defineTestExtension()
    const editor = createEditor({ extension })
    editor.mount(div)
    expect(div.outerHTML).toMatchInlineSnapshot(
      `"<div contenteditable="true" translate="no" class="ProseMirror"><p><br class="ProseMirror-trailingBreak"></p></div>"`,
    )
  })

  it('can get and update state', () => {
    const extension = defineTestExtension()
    const editor = createEditor({ extension })

    const update = (text: string) => {
      const s1 = editor.state
      const s2 = s1.apply(s1.tr.insertText(text, 1))
      editor.updateState(s2)
      const s3 = editor.state

      expect(s3).toBe(s2)
      expect(s2).not.toEqual(s1)

      return s3
    }

    const expectStateEqual = (fn: VoidFunction) => {
      const s1 = editor.state
      fn()
      const s2 = editor.state
      expect(s1).toBe(s2)
    }

    const expectStateNotEqual = (fn: VoidFunction) => {
      const s1 = editor.state
      fn()
      const s2 = editor.state
      expect(s1).not.toEqual(s2)
    }

    // Initial state
    expect(editor.state).toBeDefined()
    expect(editor.state.doc.textContent).toMatchInlineSnapshot(`""`)

    // Update state before mounting
    expectStateNotEqual(() => update('1'))
    expect(editor.state.doc.textContent).toMatchInlineSnapshot(`"1"`)

    // Mount editor
    const div = document.body.appendChild(document.createElement('div'))
    expectStateEqual(() => editor.mount(div))
    expect(editor.state.doc.textContent).toMatchInlineSnapshot(`"1"`)

    // Update state after mounting
    expectStateNotEqual(() => update('2'))
    expect(editor.state.doc.textContent).toMatchInlineSnapshot(`"21"`)

    // Unmount editor
    expectStateEqual(() => editor.unmount())
    expect(editor.state.doc.textContent).toMatchInlineSnapshot(`"21"`)

    // Update state after unmounting
    expectStateNotEqual(() => update('3'))
    expect(editor.state.doc.textContent).toMatchInlineSnapshot(`"321"`)

    // Re-mount editor
    expectStateEqual(() => editor.mount(div))
    expect(editor.state.doc.textContent).toMatchInlineSnapshot(`"321"`)

    // Update state after re-mounting
    expectStateNotEqual(() => update('4'))
    expect(editor.state.doc.textContent).toMatchInlineSnapshot(`"4321"`)
  })

  it('can update document and selection', () => {
    const extension = defineTestExtension()
    const editor = createEditor({ extension })

    expect(editor.state.doc.textContent).toMatchInlineSnapshot(`""`)

    editor.setContent('foo')
    expect(editor.state.toJSON()).toMatchInlineSnapshot(`
      {
        "doc": {
          "content": [
            {
              "content": [
                {
                  "text": "foo",
                  "type": "text",
                },
              ],
              "type": "paragraph",
            },
          ],
          "type": "doc",
        },
        "selection": {
          "anchor": 1,
          "head": 1,
          "type": "text",
        },
      }
    `)

    editor.setContent(
      {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: 'bar' }],
          },
        ],
      },
      'end',
    )
    expect(editor.state.toJSON()).toMatchInlineSnapshot(`
      {
        "doc": {
          "content": [
            {
              "content": [
                {
                  "text": "bar",
                  "type": "text",
                },
              ],
              "type": "paragraph",
            },
          ],
          "type": "doc",
        },
        "selection": {
          "anchor": 4,
          "head": 4,
          "type": "text",
        },
      }
    `)
  })

  it('can refuse invalid document', () => {
    const extension = defineTestExtension()
    const editor = createEditor({ extension })

    const invalidDoc: NodeJSON = {
      type: 'doc',
      content: [{ type: 'text', text: 'bar aaa aa' }],
    }
    expect(() => editor.setContent(invalidDoc)).toThrow()
  })

  it('can replace the content as an edit', () => {
    const { editor, n } = setupTest()
    const handler = vi.fn()
    editor.use(defineDocChangeHandler(handler))
    editor.set(n.doc(n.paragraph('foo')))
    handler.mockClear()

    editor.replaceContent('<p>bar</p><p>baz</p>')
    expect(editor.getDocHTML()).toBe('<div><p>bar</p><p>baz</p></div>')
    expect(handler).toHaveBeenCalledTimes(1)

    expect(editor.exec(undo)).toBe(true)
    expect(editor.getDocHTML()).toBe('<div><p>foo</p></div>')
  })

  it('can set the selection when replacing the content', () => {
    const { editor, n } = setupTest()
    const doc = n.doc(n.paragraph('foo'))

    editor.replaceContent(doc)
    expect(editor.state.selection.toJSON()).toEqual({ type: 'text', anchor: 1, head: 1 })

    editor.replaceContent(doc, 'end')
    expect(editor.state.selection.toJSON()).toEqual({ type: 'text', anchor: 4, head: 4 })

    editor.replaceContent(doc, { type: 'text', anchor: 1, head: 3 })
    expect(editor.state.selection.toJSON()).toEqual({ type: 'text', anchor: 1, head: 3 })

    const newDoc = n.doc(n.paragraph('foobar'))
    editor.replaceContent(newDoc, TextSelection.create(newDoc, 2, 5))
    expect(editor.state.doc.textContent).toBe('foobar')
    expect(editor.state.selection.toJSON()).toEqual({ type: 'text', anchor: 2, head: 5 })
  })

  it('does not dispatch when the replaced content is the same', () => {
    const { editor, n } = setupTest()
    editor.set(n.doc(n.paragraph('foo')))
    const state = editor.state

    editor.replaceContent('<p>foo</p>')
    expect(editor.state).toBe(state)
  })

  it('can replace the content before mounting', () => {
    const editor = createEditor({ extension: defineTestExtension() })

    editor.replaceContent('<p>foo</p>')
    expect(editor.state.doc.textContent).toBe('foo')
  })

  it('can execute commands', () => {
    const { editor } = setupTest()

    expect(editor.exec(insertText({ text: 'foo' }))).toBe(true)
    expect(editor.state.doc.textContent).toBe('foo')

    expect(editor.commands.insertText({ text: 'bar' })).toBe(true)
    expect(editor.state.doc.textContent).toBe('foobar')

    expect(editor.exec(wrap({ type: 'paragraph' }))).toBe(false)
    expect(editor.commands.wrap({ type: 'paragraph' })).toBe(false)

    expect(editor.canExec(wrap({ type: 'paragraph' }))).toBe(false)
    expect(editor.commands.wrap.canExec({ type: 'paragraph' })).toBe(false)
  })

  it('can unmount the editor when the view throws on destroy', () => {
    const { editor } = setupTest()
    const view = editor.view
    vi.spyOn(view, 'destroy').mockImplementation(() => {
      throw new Error('destroy failed')
    })

    expect(() => editor.unmount()).toThrow('destroy failed')
    expect(editor.mounted).toBe(false)

    editor.mount(document.body.appendChild(document.createElement('div')))
    expect(editor.mounted).toBe(true)
    expect(editor.view).not.toBe(view)
  })

  it('can add an extension before the editor is mounted', () => {
    const editor = createEditor({ extension: defineTestExtension() })
    const key = new PluginKey('test')
    const plugin = new Plugin({ key })

    editor.use(definePlugin(plugin))
    editor.use(defineCommands({ noop: () => returnTrue }))
    expect(key.get(editor.state)).toBe(plugin)
    expect(editor.commands).toHaveProperty('noop')

    const state = editor.state
    editor.mount(document.body.appendChild(document.createElement('div')))
    expect(editor.state).toBe(state)
    expect(editor.view.state).toBe(state)
  })

  it('can remove an extension before the editor is mounted', () => {
    const editor = createEditor({ extension: defineTestExtension() })
    const key = new PluginKey('test')

    const dispose = editor.use(definePlugin(new Plugin({ key })))
    expect(key.get(editor.state)).toBeDefined()

    dispose()
    expect(key.get(editor.state)).toBeUndefined()

    editor.mount(document.body.appendChild(document.createElement('div')))
    expect(key.get(editor.state)).toBeUndefined()
  })

  it('does not share keymaps between editors that share an extension', () => {
    const extension = defineTestExtension()
    const editor1 = createEditor({ extension })
    const editor2 = createEditor({ extension })
    editor1.mount(document.body.appendChild(document.createElement('div')))
    editor2.mount(document.body.appendChild(document.createElement('div')))

    expect(editor1.schema).toBe(extension.schema)
    expect(editor2.schema).toBe(extension.schema)

    const press = (editor: Editor) => {
      editor.view.dom.dispatchEvent(new KeyboardEvent('keydown', { key: 'F9', bubbles: true, cancelable: true }))
    }
    const handler1 = vi.fn(returnTrue)
    const handler2 = vi.fn(returnTrue)

    editor1.use(defineKeymap({ F9: handler1 }))
    press(editor2)
    expect(handler1).not.toHaveBeenCalled()

    editor2.use(defineKeymap({ F9: handler2 }))
    press(editor1)
    expect(handler1).toHaveBeenCalledTimes(1)
    expect(handler2).not.toHaveBeenCalled()
  })

  it('does not share handlers between editors that use the same extension', () => {
    const editor1 = createEditor({ extension: defineTestExtension() })
    const editor2 = createEditor({ extension: defineTestExtension() })
    editor1.mount(document.body.appendChild(document.createElement('div')))
    editor2.mount(document.body.appendChild(document.createElement('div')))

    const shared = defineUpdateHandler(noop)
    editor1.use(shared)
    editor2.use(shared)

    const handler1 = vi.fn()
    editor1.use(defineUpdateHandler(handler1))
    handler1.mockClear()

    editor2.exec(insertText({ text: 'a' }))
    expect(handler1).not.toHaveBeenCalled()

    editor1.exec(insertText({ text: 'a' }))
    expect(handler1).toHaveBeenCalled()
  })

  it('can remove an extension after the editor is unmounted', () => {
    const { editor } = setupTest()
    const key = new PluginKey('test')

    const plugin1 = new Plugin({ key })
    const dispose1 = editor.use(definePlugin(plugin1))
    expect(key.get(editor.state)).toBe(plugin1)

    editor.unmount()
    dispose1()
    expect(key.get(editor.state)).toBeUndefined()

    editor.mount(document.body.appendChild(document.createElement('div')))
    expect(key.get(editor.state)).toBeUndefined()

    const plugin2 = new Plugin({ key })
    editor.use(definePlugin(plugin2))
    expect(key.get(editor.state)).toBe(plugin2)
  })

  it('warns when updating extensions on a destroyed view', () => {
    const { editor } = setupTest()
    const warn = vi.spyOn(console, 'warn').mockImplementation(noop)
    const key = new PluginKey('test')
    const plugin = new Plugin({ key })

    const dispose = editor.use(definePlugin(plugin))
    editor.view.destroy()
    dispose()

    expect(warn).toHaveBeenCalledOnce()
    expect(key.get(editor.state)).toBe(plugin)
    warn.mockRestore()
  })
})
