import type { JSX } from '@solidjs/web'
import { BlockHandleAdd, BlockHandleDraggable, BlockHandlePopup, BlockHandlePositioner, BlockHandleRoot } from 'prosekit/solid/block-handle'

interface Props {
  dir?: 'ltr' | 'rtl'
}

export default function BlockHandle(props: Props): JSX.Element {
  return (
    <BlockHandleRoot>
      <BlockHandlePositioner
        placement={props.dir === 'rtl' ? 'right' : 'left'}
        class="CSS_BLOCK_HANDLE_POSITIONER"
      >
        <BlockHandlePopup class="CSS_BLOCK_HANDLE_POPUP">
          <BlockHandleAdd class="CSS_BLOCK_HANDLE_ADD">
            <div class="CSS_ICON_PLUS" />
          </BlockHandleAdd>
          <BlockHandleDraggable class="CSS_BLOCK_HANDLE_DRAG">
            <div class="CSS_ICON_DRAG_HANDLE" />
          </BlockHandleDraggable>
        </BlockHandlePopup>
      </BlockHandlePositioner>
    </BlockHandleRoot>
  )
}
