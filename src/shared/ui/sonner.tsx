import type { CSSProperties } from 'react'
import { Toaster as Sonner, type ToasterProps } from 'sonner'
import { AlertTriangle, CheckCircle2, Info, Loader2, XCircle } from 'lucide-react'

/**
 * 全局 toast 容器（shadcn new-york · sonner）。
 * 项目仅亮色（globals.css `color-scheme: light`），故不接 next-themes，固定 `theme="light"`。
 * 样式统一消费 shared/config 语义令牌，与 Dialog/Popover 视觉对齐。
 */
function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      // 移动端两侧留出安全间距，避免贴边或溢出。
      mobileOffset={16}
      icons={{
        success: <CheckCircle2 className="size-5 text-success" />,
        error: <XCircle className="size-5 text-danger" />,
        warning: <AlertTriangle className="size-5 text-warning" />,
        info: <Info className="size-5 text-info" />,
        loading: <Loader2 className="size-5 animate-spin text-ink-secondary" />,
      }}
      // 桌面限制最大宽度，窄屏自动减去两侧安全间距。
      // 宽度随内容自适应（短文案窄、长文案撑到上限再换行）的实现见 globals.css 的 [data-sonner-toast] 覆盖。
      style={{ '--width': 'min(420px, calc(100vw - 32px))' } as CSSProperties}
      toastOptions={{
        classNames: {
          toast:
            'group toast group-[.toaster]:rounded-xl group-[.toaster]:bg-popover group-[.toaster]:text-popover-foreground group-[.toaster]:ring-1 group-[.toaster]:ring-foreground/10 group-[.toaster]:border-0 group-[.toaster]:shadow-modal',
          description: 'group-[.toast]:text-muted-foreground',
          actionButton: 'group-[.toast]:bg-primary group-[.toast]:text-primary-foreground',
          cancelButton: 'group-[.toast]:bg-muted group-[.toast]:text-muted-foreground',
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
