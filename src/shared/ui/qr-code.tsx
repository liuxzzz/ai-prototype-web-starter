import { useState, type CSSProperties, type ReactNode } from 'react'
import { Loader2 } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { cn } from '@/shared/lib/cn'

interface QrCodeBaseProps {
  size?: number
  label?: string
  className?: string
}

export type QrCodeProps =
  | (QrCodeBaseProps & { state: 'loading' })
  | (QrCodeBaseProps & { state: 'error'; message?: string })
  | (QrCodeBaseProps & {
      state: 'ready'
      value: string
      src?: string
      logoSrc?: string
      level?: 'L' | 'M' | 'Q' | 'H'
    })

function QrFrame({
  size,
  className,
  children,
}: {
  size: number
  className?: string
  children: ReactNode
}) {
  const style: CSSProperties = { width: size, height: size }
  return (
    <div className={cn('inline-flex rounded-xl border bg-white p-1', className)}>
      <div style={style} className="grid place-items-center overflow-hidden">
        {children}
      </div>
    </div>
  )
}

function ReadyQrCode({
  src,
  value,
  size,
  level,
  logoSrc,
  label,
  className,
}: Extract<QrCodeProps, { state: 'ready' }> & { size: number; label: string }) {
  const [imageFailed, setImageFailed] = useState(false)

  if (src && !imageFailed) {
    return (
      <QrFrame size={size} className={className}>
        <img
          src={src}
          alt={label}
          className="block size-full object-contain"
          onError={() => setImageFailed(true)}
        />
      </QrFrame>
    )
  }

  const logoSize = size * 0.2
  return (
    <QrFrame size={size} className={className}>
      <QRCodeSVG
        value={value}
        size={size}
        level={level}
        marginSize={2}
        bgColor="#ffffff"
        fgColor="#000000"
        imageSettings={
          logoSrc ? { src: logoSrc, height: logoSize, width: logoSize, excavate: true } : undefined
        }
        role="img"
        aria-label={label}
      />
    </QrFrame>
  )
}

/** 通用二维码组件，用判别联合显式区分加载、错误和成功状态。 */
export function QrCode(props: QrCodeProps) {
  const size = props.size ?? 240
  const label = props.label ?? '二维码'

  if (props.state === 'loading') {
    return (
      <QrFrame size={size} className={props.className}>
        <Loader2 className="size-8 animate-spin text-ink-tertiary" aria-label="二维码生成中" />
      </QrFrame>
    )
  }

  if (props.state === 'error') {
    return (
      <QrFrame size={size} className={props.className}>
        <span className="px-4 text-center text-sm text-muted-foreground">
          {props.message ?? '二维码不可用，请刷新重试'}
        </span>
      </QrFrame>
    )
  }

  return (
    <ReadyQrCode
      key={props.src ?? props.value}
      {...props}
      size={size}
      label={label}
      level={props.level ?? 'M'}
    />
  )
}
