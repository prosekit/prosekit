import type { JSX } from '@solidjs/web'
import { createSignal } from 'solid-js'

import { UserMenu } from '../../ui/user-menu/index.ts'

import { useUserQuery } from './use-user-query.ts'

export default function UserMenuDynamic(): JSX.Element {
  const [query, setQuery] = createSignal('')
  const [open, setOpen] = createSignal(false)

  const { loading, users } = useUserQuery(query, open)

  return (
    <UserMenu
      users={users()}
      loading={loading()}
      onQueryChange={setQuery}
      onOpenChange={setOpen}
    />
  )
}
