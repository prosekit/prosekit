import { StepMap } from '@prosekit/pm/transform'
import { describe, expect, it } from 'vitest'

import { composeStepMaps } from './compose-step-maps.ts'

function collectRanges(map: StepMap): number[][] {
  const ranges: number[][] = []
  map.forEach((oldStart, oldEnd, newStart, newEnd) => {
    ranges.push([oldStart, oldEnd, newStart, newEnd])
  })
  return ranges
}

describe('composeStepMaps', () => {
  it('returns an empty step map for no step maps', () => {
    expect(composeStepMaps([])).toBe(StepMap.empty)
  })

  it('maps from the first document to the last one', () => {
    const maps = [new StepMap([10, 0, 5]), new StepMap([2, 3, 0]), new StepMap([30, 0, 1])]
    expect(collectRanges(composeStepMaps(maps))).toEqual([
      [2, 5, 2, 2],
      [10, 10, 7, 12],
      [28, 28, 30, 31],
    ])
  })
})
