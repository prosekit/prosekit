import type { JSX } from '@solidjs/web'
import { AutocompleteEmpty } from 'prosekit/solid/autocomplete'

export default function SlashMenuEmpty(): JSX.Element {
  return (
    <AutocompleteEmpty class="CSS_AUTOCOMPLETE_MENU_ITEM">
      <span>No results</span>
    </AutocompleteEmpty>
  )
}
