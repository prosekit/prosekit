import 'prosekit/basic/style.css'
import 'prosekit/basic/typography.css'

import type { JSX } from '@solidjs/web'
import { createEditor, type NodeJSON } from 'prosekit/core'
import { ProseKit } from 'prosekit/solid'

import { sampleContent } from '../../sample/sample-doc-word-counter.ts'
import { WordCounter } from '../../ui/word-counter/index.ts'

import { defineExtension } from './extension.ts'

interface EditorProps {
  initialContent?: NodeJSON
}

export default function Editor(props: EditorProps): JSX.Element {
  const defaultContent = props.initialContent ?? sampleContent
  const extension = defineExtension()
  const editor = createEditor({ extension, defaultContent })

  return (
    <ProseKit editor={editor}>
      <div class="CSS_EDITOR_VIEWPORT">
        <div class="CSS_EDITOR_SCROLLING">
          <div ref={editor.mount} class="CSS_EDITOR_CONTENT"></div>
          <WordCounter />
        </div>
      </div>
    </ProseKit>
  )
}
