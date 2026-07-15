import { Bell } from 'lucide-react'
import { cn } from '@/shared/lib/cn'

/**
 * 黄色提醒条（Figma 38:4704）：铃铛 + 居中文案，浅黄底 + 橙字（warning 语义色）。
 * 纯展示，文案由调用方传入；圆角/出血等布局差异用 `className` 覆盖（默认 rounded-lg 内嵌）。
 */
export function NoticeBanner({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'flex items-center justify-center gap-1.5 rounded-lg bg-warning-surface px-4 py-2 text-sm text-warning',
        className,
      )}
    >
      <Bell className="size-4 shrink-0" />
      <span>{children}</span>
    </div>
  )
}
