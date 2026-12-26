import {
  defineCustomElement,
  defineProps,
  registerCustomElement,
  type HostElement,
  type HostElementConstructor,
  type PropsDeclaration,
  type State,
} from '@aria-ui/core'
import {
  ListboxItemPropsDeclaration,
  SelectEvent,
  setupListboxItem,
  type ListboxItemEvents,
  type ListboxItemProps,
} from '@aria-ui/elements/listbox'
import { useEventListener } from '@aria-ui/utils'

import { preventDefault } from '../../utils/prevent-default.ts'

export { SelectEvent }

export interface AutocompleteItemProps extends ListboxItemProps {
  /**
   * The value of the item, which will be matched against the query.
   *
   * If not provided, the value is the item's text content.
   *
   * @default ""
   */
  value: string

  /**
   * The text that is matched against the query, in place of `value`.
   *
   * @default ""
   */
  textValue: string
}

/** @internal */
export const AutocompleteItemPropsDeclaration: PropsDeclaration<AutocompleteItemProps> = /* @__PURE__ */ defineProps<AutocompleteItemProps>(
  ListboxItemPropsDeclaration,
)

export interface AutocompleteItemEvents extends ListboxItemEvents {}

/**
 * @internal
 */
export function setupAutocompleteItem(
  host: HostElement,
  props: State<AutocompleteItemProps>,
): void {
  setupListboxItem(host, props)

  // Prevent the editor from losing focus
  useEventListener(host, 'pointerdown', preventDefault)
  useEventListener(host, 'mousedown', preventDefault)
}

const AutocompleteItemElementBase: HostElementConstructor<AutocompleteItemProps> = defineCustomElement(
  setupAutocompleteItem,
  AutocompleteItemPropsDeclaration,
)

/**
 * `<prosekit-autocomplete-item>` custom element.
 *
 * Properties: {@link AutocompleteItemProps}
 *
 * Events: {@link AutocompleteItemEvents}
 *
 * Data attributes:
 *
 * | Attribute | Description |
 * | --- | --- |
 * | `data-highlighted` | Present when the item is the currently highlighted option |
 */
export class AutocompleteItemElement extends AutocompleteItemElementBase {}

/** @internal */
export function registerAutocompleteItemElement(): void {
  registerCustomElement('prosekit-autocomplete-item', AutocompleteItemElement)
}
