export type PaginationItem = number | 'ellipsis'

export function getPaginationRange({
  page,
  pageCount,
  siblingCount = 1,
}: {
  page: number
  pageCount: number
  siblingCount?: number
}): PaginationItem[] {
  if (pageCount <= 0) return []
  const visibleCount = siblingCount * 2 + 5
  if (pageCount <= visibleCount) return Array.from({ length: pageCount }, (_, index) => index + 1)

  const current = Math.min(Math.max(page, 1), pageCount)
  const left = Math.max(2, current - siblingCount)
  const right = Math.min(pageCount - 1, current + siblingCount)
  const items: PaginationItem[] = [1]

  if (left > 2) items.push('ellipsis')
  for (let value = left; value <= right; value += 1) items.push(value)
  if (right < pageCount - 1) items.push('ellipsis')
  items.push(pageCount)
  return items
}
