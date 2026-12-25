import { render } from '@solidjs/web'
import { SolidRenderer } from 'prosekit-registry/solid/renderer'
import type { NodeJSON } from 'prosekit/core'
import { createComponent } from 'solid-js'

import { registerCleanupFunction, runCleanupFunctions } from './render-cleanup'

const disposers = new Set<VoidFunction>()

function cleanup() {
  for (const dispose of disposers) {
    dispose()
  }
  disposers.clear()
}

registerCleanupFunction(cleanup)

export async function renderSolidExample(story: string, initialContent?: NodeJSON) {
  await runCleanupFunctions()
  const container = document.body.appendChild(document.createElement('div'))

  const dispose = render(
    () => {
      return createComponent(SolidRenderer, {
        story,
        exampleProps: initialContent ? { initialContent } : {},
      })
    },
    container,
  )
  disposers.add(() => {
    dispose()
    container.remove()
  })

  return { container }
}
