import { defineNodeViewComponent, defineNodeViewFactory, type Extension } from '@prosekit/core'
import type { CoreNodeViewUserOptions } from '@prosemirror-adapter/core'
import {
  AbstractSolidNodeView,
  buildSolidNodeViewCreator,
  type NodeViewContextProps,
  type SolidRendererResult,
} from '@prosemirror-adapter/solid'
import { Portal, type JSX } from '@solidjs/web'
import { createComponent, type Component } from 'solid-js'

export interface SolidNodeViewProps extends NodeViewContextProps {}

export type SolidNodeViewComponent = Component<SolidNodeViewProps>

/**
 * Options for {@link defineSolidNodeView}.
 */
export interface SolidNodeViewOptions extends CoreNodeViewUserOptions<SolidNodeViewComponent> {
  /**
   * The name of the node type.
   */
  name: string
}

class ProseKitSolidNodeView extends AbstractSolidNodeView<SolidNodeViewComponent> {
  render = (): JSX.Element => {
    const UserComponent = this.component
    const getProps: () => SolidNodeViewProps = this.context
    const props: SolidNodeViewProps = {
      contentRef: this.contentRef,
      view: this.view,
      getPos: this.getPos,
      setAttrs: this.setAttrs,
      get node() {
        return getProps().node
      },
      get selected() {
        return getProps().selected
      },
      get decorations() {
        return getProps().decorations
      },
      get innerDecorations() {
        return getProps().innerDecorations
      },
    }
    return createComponent(Portal, {
      mount: this.dom,
      get children() {
        return createComponent(UserComponent, props)
      },
    })
  }
}

/**
 * @internal
 */
export function defineSolidNodeViewFactory(
  renderSolidRenderer: SolidRendererResult['renderSolidRenderer'],
  removeSolidRenderer: SolidRendererResult['removeSolidRenderer'],
): Extension {
  const factory = buildSolidNodeViewCreator(renderSolidRenderer, removeSolidRenderer, ProseKitSolidNodeView)
  return defineNodeViewFactory<SolidNodeViewOptions>({
    group: 'solid',
    factory,
  })
}

/**
 * Defines a node view using a Solid component.
 */
export function defineSolidNodeView(options: SolidNodeViewOptions): Extension {
  return defineNodeViewComponent<SolidNodeViewOptions>({
    group: 'solid',
    name: options.name,
    args: options,
  })
}
