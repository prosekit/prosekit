import type { JSX } from '@solidjs/web'
import type { NodeJSON } from 'prosekit/core'
import { createComponent, Loading } from 'solid-js'

import { loaders } from './loaders.gen.ts'

interface ExampleProps {
  initialContent?: NodeJSON
}

interface Props {
  story: string
  exampleProps?: ExampleProps
}

export function SolidRenderer(props: Props): JSX.Element {
  const Example = loaders[props.story as keyof typeof loaders]
  if (!Example) {
    console.warn(`[SolidRenderer] No example found for story ${props.story}`)
    return null
  }
  return createComponent(Loading, {
    get children() {
      return createComponent(Example, props.exampleProps ?? {})
    },
  })
}
