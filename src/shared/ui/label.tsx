'use client'

import * as React from 'react'
import { Label as LabelPrimitive } from 'radix-ui'

import { cn } from '@/shared/lib/cn'

interface LabelProps extends React.ComponentProps<typeof LabelPrimitive.Root> {
  /** 必填项：文本前加红色星号 `*`（Figma「Label / 手机号」node 9:1694 必填变体） */
  required?: boolean
  /** 选填项：文本后加灰色「（选填）」后缀；与 required 互斥 */
  optional?: string
}

/**
 * 表单字段标签。对齐 Figma「Label / 手机号」(node 9:1694)：
 * 14/20 常规字重 + 次级文本色，必填红星前缀、选填「（选填）」后缀。
 */
function Label({ className, required, optional, children, ...props }: LabelProps) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        'flex items-center gap-1 text-sm text-ink-secondary select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
        className,
      )}
      {...props}
    >
      {required && (
        <span aria-hidden className="text-xs text-brand">
          *
        </span>
      )}
      {children}
      {optional && <span className="font-normal text-ink-tertiary">{optional}</span>}
    </LabelPrimitive.Root>
  )
}

export { Label }
