import type { ProseMirrorNode, ResolvedPos } from '@prosekit/pm/model'
import type { EditorState, Transaction } from '@prosekit/pm/state'
import { StepMap } from '@prosekit/pm/transform'
import type { ProsemirrorNode } from 'prosemirror-flat-list'

function getSpanTextRanges($from: ResolvedPos, $to: ResolvedPos) {
  const nodeRange = $from.blockRange($to)
  if (!nodeRange) {
    return []
  }

  const stack: Array<[start: number, node: ProseMirrorNode]> = []
  let start = nodeRange.start

  for (let i = nodeRange.startIndex; i < nodeRange.endIndex; i++) {
    const child = nodeRange.parent.child(i)
    stack.push([start, child])
    start += child.nodeSize
  }

  const ranges: Array<[number, number]> = []

  while (stack.length > 0) {
    const [start, node] = stack.pop()!
    if (node.type.spec.code) {
      continue
    }

    if (node.type.isTextblock) {
      ranges.push([start + 1, start + 1 + node.content.size])
      continue
    }

    node.forEach((child, offset) => {
      stack.push([start + offset + 1, child])
    })
  }

  return ranges
}

function getInlineTextRange(
  $from: ResolvedPos,
  $to: ResolvedPos,
): [number, number] {
  return [$from.start(), $to.end()]
}

function getTextRanges(
  doc: ProsemirrorNode,
  from: number,
  to: number,
): Array<[number, number]> {
  const $from = doc.resolve(from)
  const $to = doc.resolve(to)

  if ($from.sameParent($to) && $from.parent.isTextblock) {
    return [getInlineTextRange($from, $to)]
  } else {
    const nodeRange = $from.blockRange($to)
    if (!nodeRange) {
      return []
    }

    return getSpanTextRanges($from, $to)
  }
}

function getMapRanges(
  transactions: readonly Transaction[],
  oldState: EditorState,
  newState: EditorState,
): Array<[number, number]> {
  const map = transactions
    .flatMap((tr) => tr.mapping.maps)
    .reduce((acc, stepMap) => acc.compose(stepMap), StepMap.empty)

  const ranges: Array<[number, number]> = [
    [map.map(oldState.selection.from), map.map(oldState.selection.to)],
    [newState.selection.from, newState.selection.to],
  ]

  map.forEach((_oldStart, _oldEnd, newStart, newEnd) => {
    ranges.push([newStart, newEnd])
  })

  return ranges
}

export function getCheckRanges(
  transactions: readonly Transaction[],
  oldState: EditorState,
  newState: EditorState,
): Array<[number, number]> {
  const textRanges = new Map<number, [number, number]>()
  for (const [from, to] of getMapRanges(transactions, oldState, newState)) {
    for (const range of getTextRanges(newState.doc, from, to)) {
      textRanges.set(range[0], range)
    }
  }
  return [...textRanges.values()]
}
