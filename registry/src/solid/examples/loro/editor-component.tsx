import 'prosekit/basic/style.css'
import 'prosekit/basic/typography.css'
import 'prosekit/extensions/loro/style.css'

import type { JSX } from '@solidjs/web'
import type { CursorAwareness, LoroDocType } from 'loro-prosemirror'
import { createEditor } from 'prosekit/core'
import { ProseKit } from 'prosekit/solid'

import { Toolbar } from '../../ui/toolbar/index.ts'

import { defineExtension } from './extension.ts'

export default function EditorComponent(props: {
  loro: LoroDocType
  awareness: CursorAwareness
}): JSX.Element {
  const extension = defineExtension(props.loro, props.awareness)
  const editor = createEditor({ extension })

  return (
    <ProseKit editor={editor}>
      <div class="CSS_EDITOR_VIEWPORT">
        <Toolbar />
        <div class="CSS_EDITOR_SCROLLING">
          <div ref={editor.mount} class="CSS_EDITOR_CONTENT"></div>
        </div>
      </div>
    </ProseKit>
  )
}
