import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getPaginationRange } from '@/shared/lib/pagination'
import { cn } from '@/shared/lib/cn'

/**
 * 通用分页组件（受控；Figma node 1847:3649「分页」）。
 * 「共N条」+ 上一页 + 页码（首尾固定 + 当前页两侧 + 省略号）+ 下一页。
 * 页码区间算法位于 shared/lib，组件只负责交互与渲染。
 *
 * total<=0 不渲染；只有一页（pageCount<=1）只显示「共N条」，不渲染翻页控件。
 * 页码切换走 onChange，由调用方持有 page（URL search params / 本地态）。
 */
export interface PaginationProps {
  /** 当前页（1 基） */
  page: number
  /** 数据总条数 */
  total: number
  /** 每页条数 */
  pageSize: number
  /** 翻页回调（受控） */
  onChange: (page: number) => void
  /** 当前页两侧各显示多少页，默认 1 */
  siblingCount?: number
  className?: string
}

export function Pagination({
  page,
  total,
  pageSize,
  onChange,
  siblingCount = 1,
  className,
}: PaginationProps) {
  if (total <= 0 || pageSize <= 0) return null
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const items = getPaginationRange({ page, pageCount, siblingCount })

  const go = (next: number) => {
    const clamped = Math.min(Math.max(1, next), pageCount)
    if (clamped !== page) onChange(clamped)
  }

  return (
    <nav
      aria-label="分页"
      className={cn('flex flex-wrap items-center justify-center gap-2', className)}
    >
      <span className="text-sm text-ink-secondary">共{total}条</span>

      {pageCount > 1 && (
        <>
          <ArrowButton dir="prev" disabled={page <= 1} onClick={() => go(page - 1)} />
          {items.map((it, i) =>
            it === 'ellipsis' ? (
              <span
                key={`ellipsis-${i}`}
                aria-hidden
                className="grid size-8 place-items-center text-sm text-ink-tertiary"
              >
                …
              </span>
            ) : (
              <PageButton key={it} value={it} active={it === page} onClick={() => go(it)} />
            ),
          )}
          <ArrowButton dir="next" disabled={page >= pageCount} onClick={() => go(page + 1)} />
        </>
      )}
    </nav>
  )
}

function PageButton({
  value,
  active,
  onClick,
}: {
  value: number
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-label={`第 ${value} 页`}
      aria-current={active ? 'page' : undefined}
      onClick={onClick}
      className={cn(
        'inline-flex size-8 items-center justify-center rounded-[2px] text-sm font-semibold tabular-nums transition-colors',
        active ? 'bg-brand/10 text-brand' : 'text-ink-tertiary hover:bg-fill-rest hover:text-ink',
      )}
    >
      {value}
    </button>
  )
}

function ArrowButton({
  dir,
  disabled,
  onClick,
}: {
  dir: 'prev' | 'next'
  disabled: boolean
  onClick: () => void
}) {
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={dir === 'prev' ? '上一页' : '下一页'}
      onClick={onClick}
      className={cn(
        'inline-flex size-8 items-center justify-center rounded-[2px] text-ink-secondary transition-colors',
        'hover:bg-fill-rest hover:text-ink',
        'disabled:cursor-not-allowed disabled:text-ink-tertiary disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-ink-tertiary',
      )}
    >
      <Icon className="size-3.5" />
    </button>
  )
}
