import { StepMap } from '@prosekit/pm/transform'

/**
 * Composes step maps that apply one after another into one step map.
 */
export function composeStepMaps(maps: readonly StepMap[]): StepMap {
  let current = maps
  // Compose in pairs. A left fold costs quadratic time in the number of steps.
  while (current.length > 1) {
    const pairs: StepMap[] = []
    for (let i = 0; i < current.length; i += 2) {
      pairs.push(i + 1 < current.length ? current[i].compose(current[i + 1]) : current[i])
    }
    current = pairs
  }
  return current[0] ?? StepMap.empty
}
