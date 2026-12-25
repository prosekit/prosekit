import 'prosekit/basic/style.css'
import 'prosekit/basic/typography.css'

import type { JSX } from '@solidjs/web'
import { defineBasicExtension } from 'prosekit/basic'
import { createEditor } from 'prosekit/core'
import { ProseKit } from 'prosekit/solid'

import { InlineMenu } from '../../ui/inline-menu/index.ts'

import ExtensionComponent from './extension-component.tsx'

export default function EditorComponent(props: {
  placeholder: string
}): JSX.Element {
  const extension = defineBasicExtension()
  const editor = createEditor({ extension })

  return (
    <ProseKit editor={editor}>
      <div class="CSS_EDITOR_VIEWPORT">
        <div class="CSS_EDITOR_SCROLLING">
          <div ref={editor.mount} class="CSS_EDITOR_CONTENT"></div>
          <InlineMenu />
        </div>
      </div>
      <ExtensionComponent placeholder={props.placeholder} />
    </ProseKit>
  )
}
