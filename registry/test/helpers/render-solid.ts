import { render } from '@solidjs/web'
import { SolidRenderer } from 'prosekit-registry/solid/renderer'
import type { NodeJSON } from 'prosekit/core'
import { createComponent } from 'solid-js'

import { registerCleanupFunction, runCleanupFunctions } from './render-cleanup'

let disposeExample: VoidFunction | undefined

registerCleanupFunction(() => {
  disposeExample?.()
  disposeExample = undefined
})

export async function renderSolidExample(story: string, initialContent?: NodeJSON) {
  await runCleanupFunctions()
  const container = document.body.appendChild(document.createElement('div'))

  const dispose = render(
    () => createComponent(SolidRenderer, { story, exampleProps: initialContent ? { initialContent } : {} }),
    container,
  )
  disposeExample = () => {
    dispose()
    container.remove()
  }

  return { container }
}
