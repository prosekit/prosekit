import { defineMarkViewComponent, defineMarkViewFactory, type Extension } from '@prosekit/core'
import type { CoreMarkViewUserOptions } from '@prosemirror-adapter/core'
import {
  AbstractSolidMarkView,
  buildSolidMarkViewCreator,
  type MarkViewContextProps,
  type SolidRendererResult,
} from '@prosemirror-adapter/solid'
import { Portal, type JSX } from '@solidjs/web'
import { createComponent, type Component } from 'solid-js'

export interface SolidMarkViewProps extends MarkViewContextProps {}

export type SolidMarkViewComponent = Component<SolidMarkViewProps>

/**
 * Options for {@link defineSolidMarkView}.
 */
export interface SolidMarkViewOptions extends CoreMarkViewUserOptions<SolidMarkViewComponent> {
  /**
   * The name of the mark type.
   */
  name: string
}

class ProseKitSolidMarkView extends AbstractSolidMarkView<SolidMarkViewComponent> {
  render = (): JSX.Element => {
    const UserComponent = this.component
    const getProps: () => SolidMarkViewProps = this.context
    const props: SolidMarkViewProps = {
      contentRef: this.contentRef,
      view: this.view,
      get mark() {
        return getProps().mark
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
export function defineSolidMarkViewFactory(
  renderSolidRenderer: SolidRendererResult['renderSolidRenderer'],
  removeSolidRenderer: SolidRendererResult['removeSolidRenderer'],
): Extension {
  const factory = buildSolidMarkViewCreator(renderSolidRenderer, removeSolidRenderer, ProseKitSolidMarkView)
  return defineMarkViewFactory<SolidMarkViewOptions>({
    group: 'solid',
    factory,
  })
}

/**
 * Defines a mark view using a Solid component.
 */
export function defineSolidMarkView(options: SolidMarkViewOptions): Extension {
  return defineMarkViewComponent<SolidMarkViewOptions>({
    group: 'solid',
    name: options.name,
    args: options,
  })
}
