import { returnTrue } from '@ocavue/utils'
import { Plugin, PluginKey } from '@prosekit/pm/state'
import { describe, expect, it, vi } from 'vitest'

import { insertText } from '../commands/insert-text.ts'
import { createEditor, type Editor } from '../editor/editor.ts'
import { union } from '../editor/union.ts'
import { withPriority } from '../editor/with-priority.ts'
import { defineDoc, defineParagraph, defineTestExtension, defineText, setupTestFromExtension } from '../testing/index.ts'
import type { Extension } from '../types/extension.ts'
import type { NodeJSON } from '../types/model.ts'
import { Priority } from '../types/priority.ts'

import { defineCommands } from './command.ts'
import { defineKeymap } from './keymap.ts'
import { defineNodeView } from './node-view.ts'
import { definePlugin } from './plugin.ts'

describe('plugin', () => {
  it('maintains plugin order in state based on priority', () => {
    const plugins = {
      a: new Plugin({ key: new PluginKey('a') }),
      b: new Plugin({ key: new PluginKey('b') }),
      c: new Plugin({ key: new PluginKey('c') }),
      d: new Plugin({ key: new PluginKey('d') }),
      e: new Plugin({ key: new PluginKey('e') }),
    }

    const extension1 = definePlugin(() => [plugins.a, plugins.d]) // default priority
    const extension2 = withPriority(definePlugin(plugins.b), Priority.highest)
    const extension3 = withPriority(definePlugin([plugins.c]), Priority.lowest)
    const extension4 = definePlugin(plugins.e) // default priority

    const { editor } = setupTestFromExtension(union(
      defineDoc(),
      defineParagraph(),
      defineText(),
      extension1,
      extension2,
      extension3,
      extension4,
    ))

    const pluginKeys = editor.state.plugins.map((plugin) => {
      for (const [key, value] of Object.entries(plugins)) {
        if (plugin === value) {
          return key
        }
      }
      return
    }).filter(Boolean)

    // The plugins with the highest priority should be listed
    // first in state. The plugins with the same priority should be listed in
    // the order of the extensions.
    expect(pluginKeys).toEqual([
      // Highest priority
      'b',

      // Default priority, added in the last extension
      'e',

      // Default priority, added as the second plugin in the first extension
      'd',

      // Default priority, added as the first plugin in the first extension
      'a',

      // Lowest priority
      'c',
    ])
  })

  it('calls handlers in priority order with highest priority first', () => {
    const callOrder: string[] = []

    const handleKeyDownA = vi.fn(() => {
      callOrder.push('a')
      return false
    })
    const handleKeyDownB = vi.fn(() => {
      callOrder.push('b')
      return false
    })
    const handleKeyDownC = vi.fn(() => {
      callOrder.push('c')
      return false
    })
    const handleKeyDownD = vi.fn(() => {
      callOrder.push('d')
      return false
    })
    const handleKeyDownE = vi.fn(() => {
      callOrder.push('e')
      return false
    })

    const plugins = {
      a: new Plugin({ props: { handleKeyDown: handleKeyDownA } }),
      b: new Plugin({ props: { handleKeyDown: handleKeyDownB } }),
      c: new Plugin({ props: { handleKeyDown: handleKeyDownC } }),
      d: new Plugin({ props: { handleKeyDown: handleKeyDownD } }),
      e: new Plugin({ props: { handleKeyDown: handleKeyDownE } }),
    }

    const extension1 = definePlugin(() => [plugins.a, plugins.d]) // default priority
    const extension2 = withPriority(definePlugin(plugins.b), Priority.highest)
    const extension3 = withPriority(definePlugin([plugins.c]), Priority.lowest)
    const extension4 = definePlugin(plugins.e) // default priority

    const { editor } = setupTestFromExtension(union(
      defineDoc(),
      defineParagraph(),
      defineText(),
      extension1,
      extension2,
      extension3,
      extension4,
    ))

    editor.view.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }))

    // All handlers should be called since none returns true
    expect(handleKeyDownA).toHaveBeenCalledTimes(1)
    expect(handleKeyDownB).toHaveBeenCalledTimes(1)
    expect(handleKeyDownC).toHaveBeenCalledTimes(1)
    expect(handleKeyDownD).toHaveBeenCalledTimes(1)
    expect(handleKeyDownE).toHaveBeenCalledTimes(1)

    // The event handlers of the plugins with the highest priority should be called first
    expect(callOrder).toEqual([
      // Highest priority
      'b',

      // Default priority, added in the last extension
      'e',

      // Default priority, added as the second plugin in the first extension
      'd',

      // Default priority, added as the first plugin in the first extension
      'a',

      // Lowest priority
      'c',
    ])
  })
})

describe('editor.use()', () => {
  const defaultContent: NodeJSON = {
    type: 'doc',
    content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Hello' }] }],
  }

  function setupEditor(extension: Extension = defineTestExtension()) {
    const editor = createEditor({ extension, defaultContent })
    editor.mount(document.body.appendChild(document.createElement('div')))
    return editor
  }

  function defineNoopCommand(): Extension {
    return defineCommands({ noop: () => returnTrue })
  }

  it('does not reconfigure the state when the extension adds no plugins', () => {
    const editor = setupEditor(union(defineTestExtension(), definePlugin(() => new Plugin({}))))
    const destroyPluginViews = vi.spyOn(editor.view as unknown as { destroyPluginViews: VoidFunction }, 'destroyPluginViews')
    const state = editor.state

    const dispose = editor.use(defineNoopCommand())
    expect(editor.commands).toHaveProperty('noop')
    expect(editor.state).toBe(state)

    dispose()
    expect(editor.state).toBe(state)
    expect(destroyPluginViews).not.toHaveBeenCalled()
  })

  it('calls a plugin factory only once', () => {
    const factory = vi.fn(() => new Plugin({}))
    const editor = setupEditor(union(defineTestExtension(), definePlugin(factory)))
    expect(factory).toHaveBeenCalledTimes(1)

    for (let i = 0; i < 3; i++) {
      const dispose = editor.use(defineNoopCommand())
      dispose()
    }
    expect(factory).toHaveBeenCalledTimes(1)
  })

  it('does not parse the default content again', () => {
    const editor = setupEditor()
    const nodeFromJSON = vi.spyOn(editor.schema, 'nodeFromJSON')

    const dispose = editor.use(defineNoopCommand())
    dispose()
    expect(nodeFromJSON).not.toHaveBeenCalled()
  })

  it('keeps the state of plugins created by a factory', () => {
    const counterSpec = {
      state: {
        init: () => 0,
        apply: (_tr: unknown, value: number) => value + 1,
      },
    }
    const editor = setupEditor(union(defineTestExtension(), definePlugin(() => new Plugin(counterSpec))))
    const getCount = () => editor.state.plugins.find((plugin) => plugin.spec === counterSpec)?.getState(editor.state) as number | undefined

    editor.exec(insertText({ text: 'a' }))
    editor.exec(insertText({ text: 'b' }))
    expect(getCount()).toBe(2)

    const dispose = editor.use(definePlugin(new Plugin({})))
    expect(getCount()).toBe(2)
    dispose()
    expect(getCount()).toBe(2)
  })

  it('calls a plugin factory again after the extension is removed and added', () => {
    const factory = vi.fn(() => new Plugin({}))
    const extension = definePlugin(factory)
    const editor = setupEditor()

    const dispose = editor.use(extension)
    expect(factory).toHaveBeenCalledTimes(1)

    dispose()
    editor.use(extension)
    expect(factory).toHaveBeenCalledTimes(2)
  })

  it('creates separate plugins for editors that share an extension', () => {
    const spec = {}
    const factory = vi.fn(() => new Plugin(spec))
    const extension = union(defineTestExtension(), definePlugin(factory))
    const findPlugin = (editor: Editor) => editor.state.plugins.find((plugin) => plugin.spec === spec)

    const editor1 = setupEditor(extension)
    const editor2 = setupEditor(extension)

    expect(factory).toHaveBeenCalledTimes(2)
    expect(findPlugin(editor1)).toBeDefined()
    expect(findPlugin(editor1)).not.toBe(findPlugin(editor2))
  })

  it('does not reconfigure the state when the extension adds a keymap', () => {
    const editor = setupEditor(union(defineTestExtension(), definePlugin(() => new Plugin({}))))
    const state = editor.state

    const dispose = editor.use(defineKeymap({ F8: returnTrue }))
    expect(editor.state).toBe(state)

    dispose()
    expect(editor.state).toBe(state)
  })

  it('keeps other factory plugins when a node view is added', () => {
    const spec = {}
    const editor = setupEditor(union(defineTestExtension(), definePlugin(() => new Plugin(spec))))
    const findPlugin = () => editor.state.plugins.find((plugin) => plugin.spec === spec)
    const plugin = findPlugin()
    const state = editor.state

    editor.use(defineNodeView({ name: 'paragraph', constructor: () => ({ dom: document.createElement('p') }) }))
    expect(editor.state).not.toBe(state)
    expect(findPlugin()).toBe(plugin)
  })
})
