import type { Schema } from '@prosekit/pm/model'
import type { DirectEditorProps } from '@prosekit/pm/view'

import type { CommandCreators } from '../types/extension-command.ts'

import { Facet } from './facet.ts'
import type { StatePayload } from './state.ts'

export type RootPayload = {
  schema?: Schema | null
  commands?: CommandCreators
  state?: StatePayload
  view?: Omit<DirectEditorProps, 'state'>
}

export type RootOutput = RootPayload

function rootReducer(inputs: RootPayload[]): RootOutput {
  let schema: Schema | undefined
  let commands: CommandCreators | undefined
  let state: StatePayload | undefined
  let view: Omit<DirectEditorProps, 'state'> | undefined

  for (const input of inputs) {
    schema = input.schema || schema
    commands = input.commands || commands
    state = input.state || state
    view = input.view || view
  }

  return { schema, state, commands, view }
}

export const rootFacet: Facet<RootPayload, RootOutput> = new Facet<
  RootPayload,
  RootOutput
>(null, true, rootReducer)
