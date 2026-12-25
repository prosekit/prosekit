import 'prosekit/basic/style.css'
import 'prosekit/basic/typography.css'

import type { JSX } from '@solidjs/web'
import { createEditor, type NodeJSON } from 'prosekit/core'
import { ProseKit } from 'prosekit/solid'
import { createMemo } from 'solid-js'

import { sampleContent } from '../../sample/sample-doc-view-adapter.ts'

import { defineExtension } from './extension.ts'

interface EditorProps {
  initialContent?: NodeJSON
}

export default function Editor(props: EditorProps): JSX.Element {
  const defaultContent = () => props.initialContent ?? sampleContent
  const editor = createMemo(() => {
    return createEditor({ extension: defineExtension(), defaultContent: defaultContent() })
  })

  return (
    <ProseKit editor={editor()}>
      <div class="CSS_EDITOR_VIEWPORT">
        <div class="CSS_EDITOR_SCROLLING">
          <div ref={editor().mount} class="CSS_EDITOR_CONTENT"></div>
        </div>
      </div>
    </ProseKit>
  )
}
