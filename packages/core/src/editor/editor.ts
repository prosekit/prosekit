import { isDeepEqual, isShallowEqual } from '@ocavue/utils'
import type { ProseMirrorNode, Schema } from '@prosekit/pm/model'
import { EditorState, type Command, type Plugin, type Selection, type Transaction } from '@prosekit/pm/state'
import { EditorView, type DirectEditorProps, type EditorProps } from '@prosekit/pm/view'

import { ProseKitError } from '../error.ts'
import { defineDefaultState } from '../extensions/default-state.ts'
import type { BaseExtension } from '../facets/base-extension.ts'
import { subtractFacetNode, unionFacetNode, type FacetNode } from '../facets/facet-node.ts'
import type { PluginFactory, StatePayload } from '../facets/state.ts'
import type { CommandAction, CommandCreator } from '../types/extension-command.ts'
import type {
  Extension,
  ExtractCommandActions,
  ExtractMarkActions,
  ExtractMarkNames,
  ExtractNodeActions,
  ExtractNodeNames,
} from '../types/extension.ts'
import type { NodeJSON, SelectionJSON } from '../types/model.ts'
import { assert } from '../utils/assert.ts'
import { getEditorContentDoc, getEditorSelection } from '../utils/editor-content.ts'
import { htmlFromNode, jsonFromNode, type DOMDocumentOptions } from '../utils/parse.ts'

import { createMarkActionsRaw, createNodeActionsRaw, type MarkAction, type NodeAction } from './action.ts'
import { union } from './union.ts'

export interface EditorOptions<E extends Extension> {
  /**
   * The extension to use when creating the editor.
   */
  extension: E

  /**
   * The starting document to use when creating the editor. It can be a
   * ProseMirror node JSON object, an HTML string, or a DOM element instance.
   */
  defaultContent?: NodeJSON | string | Element

  /**
   * A JSON object representing the starting selection to use when creating the
   * editor. It's only used when `defaultContent` is also provided.
   */
  defaultSelection?: SelectionJSON
}

export interface getDocHTMLOptions extends DOMDocumentOptions {}

/**
 * @internal
 */
export function setupEditorExtension<E extends Extension>(
  options: EditorOptions<E>,
): E {
  if (options.defaultContent) {
    return union(
      options.extension,
      defineDefaultState(options),
    ) as Extension as E
  }
  return options.extension
}

export function createEditor<E extends Extension>(
  options: EditorOptions<E>,
): Editor<E> {
  const extension = setupEditorExtension(options)
  const instance = new EditorInstance(extension)
  return new Editor(instance)
}

/**
 * An internal class to make TypeScript generic type easier to use.
 *
 * @internal
 */
export class EditorInstance {
  view: EditorView | null = null
  schema: Schema
  nodes: Record<string, NodeAction>
  marks: Record<string, MarkAction>
  commands: Record<string, CommandAction> = {}

  private tree: FacetNode
  private factoryPlugins = new Map<PluginFactory, readonly Plugin[]>()
  private directEditorProps: DirectEditorProps

  constructor(extension: Extension) {
    this.tree = (extension as BaseExtension).getIsolatedTree()

    const payload = this.tree.getRootOutput()
    const schema = payload.schema

    assert(schema, 'Schema must be defined')

    this.schema = schema

    const state = EditorState.create({
      schema,
      ...payload.state?.getInitialState?.({ schema }),
      plugins: this.resolvePlugins(payload.state),
    })

    if (payload.commands) {
      for (const [name, commandCreator] of Object.entries(payload.commands)) {
        this.defineCommand(name, commandCreator)
      }
    }

    this.nodes = createNodeActionsRaw(state.schema, this.getState)
    this.marks = createMarkActionsRaw(state.schema, this.getState)

    this.directEditorProps = { state, ...payload.view }
  }

  public getState = (): EditorState => {
    return this.view?.state || this.directEditorProps.state
  }

  private getDoc(): ProseMirrorNode {
    return this.getState().doc
  }

  private getProp<PropName extends keyof EditorProps>(propName: PropName): Partial<EditorProps>[PropName] {
    return this.view?.someProp(propName) ?? this.directEditorProps[propName]
  }

  public updateState(state: EditorState): void {
    if (this.view) {
      this.view.updateState(state)
    } else {
      this.directEditorProps.state = state
    }
  }

  private dispatch = (tr: Transaction): void => {
    if (this.view) {
      this.view.dispatch(tr)
    } else {
      this.directEditorProps.state = this.directEditorProps.state.apply(tr)
    }
  }

  public setContent(
    content: NodeJSON | string | Element | ProseMirrorNode,
    selection?: SelectionJSON | Selection | 'start' | 'end',
  ): void {
    const doc = getEditorContentDoc(this.schema, content)
    doc.check()
    const sel = getEditorSelection(doc, selection || 'start')

    const oldState = this.getState()
    if (doc.eq(oldState.doc) && (!selection || sel.eq(oldState.selection))) {
      return
    }

    const newState = EditorState.create({
      doc,
      selection: sel,
      plugins: oldState.plugins,
    })
    this.updateState(newState)
  }

  public replaceContent(
    content: NodeJSON | string | Element | ProseMirrorNode,
    selection?: SelectionJSON | 'start' | 'end',
  ): void {
    const doc = getEditorContentDoc(this.schema, content)
    doc.check()

    const { doc: oldDoc, tr } = this.getState()
    const docChanged = !doc.eq(oldDoc)
    if (!docChanged && !selection) {
      return
    }

    if (docChanged) {
      tr.replaceWith(0, oldDoc.content.size, doc.content)
    }
    tr.setSelection(getEditorSelection(tr.doc, selection || 'start'))
    this.dispatch(tr)
  }

  /**
   * Return a JSON object representing the editor's current document.
   */
  public getDocJSON = (): NodeJSON => {
    const state = this.getState()
    return jsonFromNode(state.doc)
  }

  /**
   * Return an HTML string representing the editor's current document.
   */
  public getDocHTML = (options?: getDocHTMLOptions): string => {
    const serializer = this.getProp('clipboardSerializer')
    const DOMSerializer = serializer ? { fromSchema: () => serializer } : undefined
    const doc = this.getDoc()
    return htmlFromNode(doc, { ...options, DOMSerializer })
  }

  private resolvePlugins(payload: StatePayload | undefined): Plugin[] {
    const schema = this.schema
    const oldFactoryPlugins = this.factoryPlugins
    const newFactoryPlugins = new Map<PluginFactory, readonly Plugin[]>()

    const callFactory = (factory: PluginFactory): readonly Plugin[] => {
      let plugins = newFactoryPlugins.get(factory) ?? oldFactoryPlugins.get(factory)
      plugins ||= [factory({ schema })].flat()
      newFactoryPlugins.set(factory, plugins)
      return plugins
    }

    const plugins = payload?.getPlugins?.({ schema, callFactory }) ?? []
    this.factoryPlugins = newFactoryPlugins
    return [...plugins]
  }

  private updateExtension(extension: Extension, add: boolean): void {
    if (this.view?.isDestroyed) {
      console.warn('[prosekit] Unable to update extensions because the editor view is destroyed but not unmounted.')
      return
    }

    const tree = add
      ? (extension as BaseExtension).getIsolatedTree()
      : (extension as BaseExtension).getTree()
    const payload = tree.getRootOutput()

    if (payload?.schema) {
      throw new ProseKitError('Schema cannot be changed')
    }

    if (payload?.view) {
      throw new ProseKitError('View cannot be changed')
    }

    const oldPayload = this.tree.getRootOutput()

    this.tree = add
      ? unionFacetNode(this.tree, tree)
      : subtractFacetNode(this.tree, tree)

    const newPayload = this.tree.getRootOutput()

    if (newPayload.state !== oldPayload.state) {
      const oldState = this.getState()
      const newPlugins = this.resolvePlugins(newPayload.state)

      if (!isShallowEqual(oldState.plugins, newPlugins)) {
        this.updateState(oldState.reconfigure({ plugins: newPlugins }))
      }
    }

    if (
      newPayload?.commands
      && !isDeepEqual(oldPayload?.commands, newPayload?.commands)
    ) {
      const commands = newPayload.commands
      const names = Object.keys(commands)
      for (const name of names) {
        this.defineCommand(name, commands[name])
      }
    }
  }

  public use(extension: Extension): VoidFunction {
    this.updateExtension(extension, true)
    return () => this.updateExtension(extension, false)
  }

  public mount(place: HTMLElement): void {
    if (this.view) {
      // If the editor is already mounted to the same DOM element, do nothing
      if (this.view.dom === place) return
      // If the editor is already mounted to a different element, throw an error
      throw new ProseKitError('Editor is already mounted')
    }
    this.view = new EditorView({ mount: place }, this.directEditorProps)
  }

  public unmount(): void {
    // If the editor is not mounted, do nothing
    if (!this.view) return

    this.directEditorProps.state = this.view.state
    try {
      this.view.destroy()
    } finally {
      this.view = null
    }
  }

  get mounted(): boolean {
    return !!this.view && !this.view.isDestroyed
  }

  public get assertView(): EditorView {
    if (!this.view) {
      throw new ProseKitError('Editor is not mounted')
    }
    return this.view
  }

  exec(command: Command): boolean {
    const state = this.getState()
    return command(state, this.dispatch, this.view ?? undefined)
  }

  canExec(command: Command): boolean {
    const state = this.getState()
    return command(state, undefined, this.view ?? undefined)
  }

  public defineCommand<Args extends any[] = any[]>(
    name: string,
    commandCreator: CommandCreator<Args>,
  ): void {
    const action: CommandAction<Args> = (...args: Args) => {
      const command = commandCreator(...args)
      return this.exec(command)
    }

    const canExec = (...args: Args) => {
      const command = commandCreator(...args)
      return this.canExec(command)
    }

    action.canExec = canExec

    this.commands[name] = action as CommandAction
  }

  public removeCommand(name: string): void {
    delete this.commands[name]
  }
}

export class Editor<E extends Extension = any> {
  private instance: EditorInstance

  /**
   * @internal
   */
  constructor(instance: EditorInstance) {
    if (!(instance instanceof EditorInstance)) {
      throw new TypeError('Invalid EditorInstance')
    }
    this.instance = instance
  }

  /**
   * Whether the editor is mounted.
   */
  get mounted(): boolean {
    return this.instance.mounted
  }

  /**
   * The editor view.
   */
  get view(): EditorView {
    return this.instance.assertView
  }

  /**
   * The editor schema.
   */
  get schema(): Schema<ExtractNodeNames<E>, ExtractMarkNames<E>> {
    return this.instance.schema
  }

  /**
   * The editor's current state.
   */
  get state(): EditorState {
    return this.instance.getState()
  }

  /**
   * Whether the editor is focused.
   */
  get focused(): boolean {
    return this.instance.view?.hasFocus() ?? false
  }

  /**
   * Mount the editor to the given HTML element. Pass `null` or `undefined` to
   * unmount the editor. When an element is passed, this method returns a
   * function to unmount the editor.
   */
  mount = (place: HTMLElement | null | undefined): void | VoidFunction => {
    if (place) {
      this.instance.mount(place)
      return this.unmount
    } else {
      this.instance.unmount()
    }
  }

  /**
   * Unmount the editor. This is equivalent to `mount(null)`.
   */
  unmount = (): void => {
    this.instance.unmount()
  }

  /**
   * Focus the editor.
   */
  focus = (): void => {
    this.instance.view?.focus()
  }

  /**
   * Blur the editor.
   */
  blur = (): void => {
    this.instance.view?.dom.blur()
  }

  /**
   * Register an extension to the editor. Return a function to unregister the
   * extension.
   */
  use = (extension: Extension): VoidFunction => {
    return this.instance.use(extension)
  }

  /**
   * Update the editor's state.
   *
   * @remarks
   *
   * This is an advanced method. Use it only if you have a specific reason to
   * directly manipulate the editor's state.
   */
  updateState = (state: EditorState): void => {
    this.instance.updateState(state)
  }

  /**
   * Load a document into the editor and set the selection. This clears the undo
   * history. To make an edit that the user can undo, use {@link replaceContent}.
   *
   * @param content - The new document to set. It can be one of the following:
   *   - A ProseMirror node instance
   *   - A ProseMirror node JSON object
   *   - An HTML string
   *   - A DOM element instance
   * @param selection - Optional. Specifies the new selection. It can be one of the following:
   *   - A ProseMirror selection instance
   *   - A ProseMirror selection JSON object
   *   - The string "start" (to set selection at the beginning, default value)
   *   - The string "end" (to set selection at the end)
   */
  setContent = (
    content: ProseMirrorNode | NodeJSON | string | Element,
    selection?: SelectionJSON | Selection | 'start' | 'end',
  ): void => {
    return this.instance.setContent(content, selection)
  }

  /**
   * Replace the editor's document as an edit that the user can undo. To load
   * another document, use {@link setContent}.
   *
   * @param content - The new document to set. It can be one of the following:
   *   - A ProseMirror node instance
   *   - A ProseMirror node JSON object
   *   - An HTML string
   *   - A DOM element instance
   * @param selection - Optional. Specifies the new selection. It can be one of the following:
   *   - A ProseMirror selection JSON object
   *   - The string "start" (to set selection at the beginning, default value)
   *   - The string "end" (to set selection at the end)
   *
   * @example
   *
   * ```ts
   * // JSON
   * editor.replaceContent({
   *   type: 'doc',
   *   content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Hello' }] }],
   * })
   *
   * // HTML
   * editor.replaceContent('<p>Hello</p>')
   * ```
   */
  replaceContent = (
    content: ProseMirrorNode | NodeJSON | string | Element,
    selection?: SelectionJSON | 'start' | 'end',
  ): void => {
    return this.instance.replaceContent(content, selection)
  }

  /**
   * Return a JSON object representing the editor's current document.
   */
  public getDocJSON = (): NodeJSON => {
    return this.instance.getDocJSON()
  }

  /**
   * Return an HTML string representing the editor's current document.
   */
  public getDocHTML = (options?: getDocHTMLOptions): string => {
    return this.instance.getDocHTML(options)
  }

  /**
   * Execute the given command. Return `true` if the command was successfully
   * executed, otherwise `false`.
   */
  exec = (command: Command): boolean => {
    return this.instance.exec(command)
  }

  /**
   * Check if the given command can be executed. Return `true` if the command
   * can be executed, otherwise `false`.
   */
  canExec = (command: Command): boolean => {
    return this.instance.canExec(command)
  }

  /**
   * All {@link CommandAction}s defined by the editor.
   */
  get commands(): ExtractCommandActions<E> {
    return this.instance.commands as ExtractCommandActions<E>
  }

  /**
   * All {@link NodeAction}s defined by the editor.
   */
  get nodes(): ExtractNodeActions<E> {
    return this.instance.nodes as ExtractNodeActions<E>
  }

  /**
   * All {@link MarkAction}s defined by the editor.
   */
  get marks(): ExtractMarkActions<E> {
    return this.instance.marks as ExtractMarkActions<E>
  }
}
