import { useState } from 'react'
import { cn } from '@/shared/lib/cn'

/** 通用错误详情披露：默认显示摘要，按需展开技术详情。 */
export function ErrorDetailDisclosure({
  message,
  detail,
  tone = 'light',
  className,
}: {
  message: string | null
  detail: string | null
  tone?: 'dark' | 'light'
  className?: string
}) {
  const [expanded, setExpanded] = useState(false)
  if (!message && !detail) return null
  const textColor = tone === 'dark' ? 'text-white/80' : 'text-ink-tertiary'
  const toggleColor =
    tone === 'dark' ? 'text-white/90 hover:text-white' : 'text-ink-secondary hover:text-ink'
  return (
    <div className={cn('flex flex-col items-center gap-0.5', className)}>
      {message && (
        <p className={cn('line-clamp-2 wrap-anywhere text-xs leading-snug', textColor)}>
          {message}
        </p>
      )}
      {detail && (
        <>
          {expanded && (
            <p
              className={cn(
                'max-h-40 overflow-y-auto wrap-anywhere text-xs leading-snug',
                textColor,
              )}
            >
              {detail}
            </p>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setExpanded((v) => !v)
            }}
            className={cn('shrink-0 text-xs font-medium underline underline-offset-2', toggleColor)}
          >
            {expanded ? '收起' : '更多'}
          </button>
        </>
      )}
    </div>
  )
}
