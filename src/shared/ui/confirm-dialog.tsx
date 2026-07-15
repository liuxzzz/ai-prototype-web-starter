import { Button } from '@/shared/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/shared/ui/dialog'

export interface ConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** 居中标题 */
  title: string
  /** 居中正文（可选） */
  description?: string
  /** 确认按钮文案（品牌主色实心 · Button variant=default） */
  confirmText?: string
  /** 取消按钮文案（浅灰底 · Button variant=secondary） */
  cancelText?: string
  /**
   * 异步确认态（如批量删除）。一旦传入该 prop 即进入受控异步模式：
   * 点确认后**不自动关闭**，转圈 + 禁用按钮 + 拦截关闭（X / Esc / 点遮罩），
   * 由父级在请求成功后置 `open=false` 关闭（失败则保持打开可重试）。
   * 不传则为同步模式：点确认即关（原行为）。
   */
  confirming?: boolean
  onConfirm: () => void
}
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmText = '确定',
  cancelText = '取消',
  confirming,
  onConfirm,
}: ConfirmDialogProps) {
  const isAsync = confirming !== undefined
  return (
    <Dialog
      open={open}
      // 异步确认进行中拦截一切关闭，避免删除中途闪关
      onOpenChange={(next) => {
        if (!confirming) onOpenChange(next)
      }}
    >
      <DialogContent className="gap-0 overflow-hidden rounded-lg p-0 sm:max-w-[470px]">
        {/* 头部：居中标题（关闭按钮由 DialogContent 内置渲染，对齐登录弹窗 top-2 right-2） */}
        <div className="flex items-center justify-center px-8 pt-8 pb-4">
          <DialogTitle className="wrap-anywhere text-lg text-ink">{title}</DialogTitle>
        </div>

        {description ? (
          <DialogDescription className="wrap-anywhere px-8 py-4 text-center text-sm leading-5 text-ink-secondary">
            {description}
          </DialogDescription>
        ) : null}
        <div className="flex items-center justify-center gap-6 px-8 pt-4 pb-8">
          <Button
            variant="secondary"
            size="lg"
            className="px-6"
            disabled={confirming}
            onClick={() => onOpenChange(false)}
          >
            {cancelText}
          </Button>
          <Button
            variant="default"
            size="lg"
            className="px-6"
            loading={confirming}
            onClick={() => {
              onConfirm()
              // 同步模式点完即关；异步模式交由父级在成功后关闭
              if (!isAsync) onOpenChange(false)
            }}
          >
            {confirmText}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
