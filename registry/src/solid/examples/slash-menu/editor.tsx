import 'prosekit/basic/style.css'
import 'prosekit/basic/typography.css'

import type { JSX } from '@solidjs/web'
import { createEditor } from 'prosekit/core'
import { ProseKit } from 'prosekit/solid'

import { SlashMenu } from '../../ui/slash-menu/index.ts'

import { defineExtension } from './extension.ts'

export default function Editor(): JSX.Element {
  const extension = defineExtension()
  const editor = createEditor({ extension })

  return (
    <ProseKit editor={editor}>
      <div class="CSS_EDITOR_VIEWPORT">
        <div class="CSS_EDITOR_SCROLLING">
          <div ref={editor.mount} class="CSS_EDITOR_CONTENT"></div>
          <SlashMenu />
        </div>
      </div>
    </ProseKit>
  )
}
