import { useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle } from '@/shared/ui/dialog'

/**
 * 通用视频预览弹窗。传 onPrev/onNext 时启用左右与键盘切换。
 */
export function VideoPlayerDialog({
  src,
  poster,
  caption,
  onPrev,
  onNext,
  onClose,
}: {
  src: string
  poster: string
  /** 底部说明文案 */
  caption?: string
  /** 上一个；为空表示已到边界，按钮禁用、←键无效 */
  onPrev?: () => void
  /** 下一个；为空表示已到边界，按钮禁用、→键无效 */
  onNext?: () => void
  onClose: () => void
}) {
  const navigable = Boolean(onPrev || onNext)

  // 键盘 ←/→ 切换（仅在可切换时挂载）
  useEffect(() => {
    if (!navigable) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        onPrev?.()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        onNext?.()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigable, onPrev, onNext])

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        overlayClassName="bg-black/70"
        className="w-[calc(100vw-2rem)] max-w-5xl border-0 bg-transparent p-0 shadow-none ring-0 pad:w-auto"
      >
        <DialogTitle className="sr-only">视频预览</DialogTitle>

        <div className="relative flex flex-col items-center gap-3">
          {/* 左切换 */}
          {navigable && (
            <button
              type="button"
              aria-label="上一个"
              onClick={onPrev}
              disabled={!onPrev}
              className="absolute top-1/2 left-2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/60 disabled:cursor-not-allowed disabled:opacity-30 pad:-left-14 pad:bg-white/20 pad:hover:bg-white/30"
            >
              <ChevronLeft className="size-6" />
            </button>
          )}

          <video
            key={src}
            src={src}
            poster={poster}
            autoPlay
            loop
            controls
            playsInline
            className="max-h-[80vh] max-w-full rounded-xl bg-black"
          />

          {/* 右切换 */}
          {navigable && (
            <button
              type="button"
              aria-label="下一个"
              onClick={onNext}
              disabled={!onNext}
              className="absolute top-1/2 right-2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/60 disabled:cursor-not-allowed disabled:opacity-30 pad:-right-14 pad:bg-white/20 pad:hover:bg-white/30"
            >
              <ChevronRight className="size-6" />
            </button>
          )}

          {/* 底部说明 */}
          {caption && (
            <span className="rounded-pill bg-black/50 px-4 py-1.5 text-sm text-white">
              {caption}
            </span>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
