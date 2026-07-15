import { describe, expect, it } from 'vitest'
import { getPaginationRange } from './pagination'

describe('getPaginationRange', () => {
  it('shows every page for short ranges', () => {
    expect(getPaginationRange({ page: 2, pageCount: 5 })).toEqual([1, 2, 3, 4, 5])
  })

  it('keeps the edges and collapses a long range', () => {
    expect(getPaginationRange({ page: 10, pageCount: 20 })).toEqual([
      1,
      'ellipsis',
      9,
      10,
      11,
      'ellipsis',
      20,
    ])
  })

  it('returns an empty range when no page exists', () => {
    expect(getPaginationRange({ page: 1, pageCount: 0 })).toEqual([])
  })
})
