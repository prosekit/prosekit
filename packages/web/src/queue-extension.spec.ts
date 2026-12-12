import { createEditor, defineNodeSpec, definePlugin, union, type Editor } from '@prosekit/core'
import { EditorState, Plugin, PluginKey } from '@prosekit/pm/state'
import { describe, expect, it, vi } from 'vitest'

import { queueExtension } from './queue-extension.ts'

function setupEditor(): Editor {
  const extension = union(
    defineNodeSpec({ name: 'doc', content: 'block+', topNode: true }),
    defineNodeSpec({ name: 'paragraph', content: 'inline*', group: 'block' }),
    defineNodeSpec({ name: 'text', group: 'inline' }),
  )
  return createEditor({ extension })
}

function definePluginWithKey(key: PluginKey) {
  return definePlugin(new Plugin({ key }))
}

describe('queueExtension', () => {
  it('adds and removes an extension in a later task', async () => {
    const editor = setupEditor()
    const key = new PluginKey('test')

    const dispose = queueExtension(editor, definePluginWithKey(key))
    expect(key.get(editor.state)).toBeUndefined()
    await vi.waitFor(() => expect(key.get(editor.state)).toBeDefined())

    dispose()
    expect(key.get(editor.state)).toBeDefined()
    await vi.waitFor(() => expect(key.get(editor.state)).toBeUndefined())
  })

  it('does not add an extension that is disposed in the same task', async () => {
    const editor = setupEditor()
    const key1 = new PluginKey('test1')
    const key2 = new PluginKey('test2')

    const dispose1 = queueExtension(editor, definePluginWithKey(key1))
    dispose1()
    queueExtension(editor, definePluginWithKey(key2))

    await vi.waitFor(() => expect(key2.get(editor.state)).toBeDefined())
    expect(key1.get(editor.state)).toBeUndefined()
  })

  it('updates the state once for extensions queued in the same task', async () => {
    const editor = setupEditor()
    const keys = [new PluginKey('test1'), new PluginKey('test2'), new PluginKey('test3')]
    const reconfigure = vi.spyOn(EditorState.prototype, 'reconfigure')

    for (const key of keys) {
      queueExtension(editor, definePluginWithKey(key))
    }

    await vi.waitFor(() => expect(keys[2].get(editor.state)).toBeDefined())
    expect(keys[0].get(editor.state)).toBeDefined()
    expect(keys[1].get(editor.state)).toBeDefined()
    expect(reconfigure).toHaveBeenCalledTimes(1)

    reconfigure.mockRestore()
  })
})
