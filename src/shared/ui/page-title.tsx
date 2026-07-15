import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

export interface PageTitleProps {
  /** 页面主标题 */
  title: ReactNode
  /** 标题右侧的灰色副标题 */
  subtitle?: ReactNode
  /**
   * 吸顶：随页面滚动固定在视口顶部（`sticky top-0`）。滚动容器是 window 层。
   * 配同色画布底 `bg-surface-canvas` 遮挡下方滚动内容；`z-20` 压过页面内容、
   * 低于侧栏(z-40)/弹层(z-50)，与 wizard 顶栏(`sticky top-0 z-20`)同惯例。
   * 默认 false 保持组件布局中立（定位由各页按需开启）。
   */
  sticky?: boolean
  /**
   * 外层容器附加类：各页据自身布局自控上下间距（如 pb-2 / pb-5）。
   * 组件不内置默认垂直 padding，避免与页面 flex gap 叠加破坏既有节奏。
   */
  className?: string
}

/**
 * 统一页面标题。纯展示组件，只负责排版与语义令牌消费。
 */
export function PageTitle({ title, subtitle, sticky, className }: PageTitleProps) {
  return (
    <div
      className={cn(
        'flex items-baseline gap-3 pt-3 pb-2',
        sticky && 'sticky top-0 z-20 bg-surface-canvas',
        className,
      )}
    >
      <h1 className="text-page-title font-semibold text-ink-heading">{title}</h1>
      {subtitle ? <span className="text-sm text-muted-foreground">{subtitle}</span> : null}
    </div>
  )
}
