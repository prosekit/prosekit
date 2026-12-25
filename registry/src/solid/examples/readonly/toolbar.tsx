import type { JSX } from '@solidjs/web'

import { Button } from '../../ui/button/index.ts'

import { useReadonly } from './use-readonly.ts'

export default function Toolbar(): JSX.Element {
  const { readonly, setReadonly } = useReadonly()

  return (
    <div class="CSS_TOOLBAR">
      <Button pressed={readonly()} onClick={() => setReadonly(true)}>
        Readonly
      </Button>

      <Button pressed={!readonly()} onClick={() => setReadonly(false)}>
        Editable
      </Button>
    </div>
  )
}
