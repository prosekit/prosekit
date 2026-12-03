import { DefaultWeakMap } from '@ocavue/utils'
import type { Schema } from '@prosekit/pm/model'

type SchemaCallback<T> = (ctx: { schema: Schema }) => T

const results = new DefaultWeakMap<SchemaCallback<unknown>, WeakMap<Schema, unknown>>(
  () => new WeakMap(),
)

/**
 * Calls `callback` with the given schema, and caches the result. Calling it
 * again with the same callback and the same schema returns the cached result
 * without calling `callback` again.
 *
 * The facet tree caches the output of each facet node, but some outputs are
 * functions of the schema, which is only known at the root. Without this
 * cache, those functions would run again every time the root output is
 * recomputed (e.g. on every `editor.use()`), parsing the default content
 * again and creating new plugin instances.
 *
 * @internal
 */
export function callOncePerSchema<T>(callback: SchemaCallback<T>, schema: Schema): T {
  const cache = results.get(callback)
  if (cache.has(schema)) {
    return cache.get(schema) as T
  }
  const result = callback({ schema })
  cache.set(schema, result)
  return result
}
