import * as React from 'react'

import { cn } from '@/shared/lib/cn'

import emptyLarge from '@/shared/assets/state/empty-large.svg'
import emptyMini from '@/shared/assets/state/empty-mini.svg'
import searchLarge from '@/shared/assets/state/search-large.svg'
import searchMini from '@/shared/assets/state/search-mini.svg'
import exceptionLarge from '@/shared/assets/state/exception-large.svg'
import exceptionMini from '@/shared/assets/state/exception-mini.svg'

export type StateViewType = 'empty' | 'search' | 'exception'
export type StateViewSize = 'large' | 'middle' | 'small' | 'mini'

/** 各类型默认标题（可被 title 覆盖） */
const TITLES: Record<StateViewType, string> = {
  empty: '数据为空',
  search: '搜索失败',
  exception: '出现异常',
}

/**
 * 插画资产：large 几何同时供 large/middle/small 缩放（同一图形不同 viewBox）；
 * mini 为简化版，单独入库。SVG 经 <img> 隔离加载，内部 var(--fill-0) 取 fallback 灰度。
 */
const ILLUSTRATIONS: Record<StateViewType, { large: string; mini: string }> = {
  empty: { large: emptyLarge, mini: emptyMini },
  search: { large: searchLarge, mini: searchMini },
  exception: { large: exceptionLarge, mini: exceptionMini },
}

/** 尺寸梯度：容器宽 + 插画框为组件自有 layout 尺寸；颜色/字号一律语义 token 类 */
const SIZE_STYLES: Record<
  StateViewSize,
  { root: string; illustration: string; textGroup: string; title: string; description: string }
> = {
  large: {
    root: 'w-[200px]',
    illustration: 'h-[140px] w-[168px]',
    textGroup: 'gap-2',
    title: 'text-base font-medium text-ink',
    description: 'text-sm text-ink-tertiary',
  },
  middle: {
    root: 'w-[180px]',
    illustration: 'h-[98px] w-[117.6px]',
    textGroup: 'gap-2',
    title: 'text-base font-medium text-ink',
    description: 'text-xs text-ink-tertiary',
  },
  small: {
    root: 'w-[160px]',
    illustration: 'h-20 w-24',
    textGroup: 'gap-2',
    title: 'text-sm font-medium text-ink',
    description: 'text-xs text-ink-tertiary',
  },
  mini: {
    root: 'w-[140px]',
    illustration: 'h-10 w-12',
    textGroup: 'gap-1',
    title: 'text-sm font-medium text-ink-secondary',
    description: 'text-xs text-ink-tertiary',
  },
}

export interface StateViewProps extends Omit<React.ComponentProps<'div'>, 'title'> {
  /** 状态类型，决定默认插画与标题 */
  type: StateViewType
  /** 尺寸档位，默认 large */
  size?: StateViewSize
  /** 覆盖默认标题 */
  title?: React.ReactNode
  /** 覆盖默认描述；传 null 隐藏描述 */
  description?: React.ReactNode | null
  /** 操作区插槽（按钮/链接等），文案与行为由调用方提供；未传则不渲染 */
  action?: React.ReactNode
  /** 覆盖默认插画 */
  illustration?: React.ReactNode
}

function StateView({
  type,
  size = 'large',
  title,
  description,
  action,
  illustration,
  className,
  ...props
}: StateViewProps) {
  const styles = SIZE_STYLES[size]
  const resolvedTitle = title ?? TITLES[type]
  const resolvedDescription =
    description === undefined
      ? size === 'mini'
        ? '请稍后重试或联系客服'
        : '系统繁忙，请稍后重试或联系客服'
      : description

  return (
    <div
      data-slot="state-view"
      className={cn('flex flex-col items-center text-center gap-4', styles.root, className)}
      {...props}
    >
      <div className={cn('shrink-0', styles.illustration)}>
        {illustration ?? (
          <img
            alt=""
            aria-hidden
            src={size === 'mini' ? ILLUSTRATIONS[type].mini : ILLUSTRATIONS[type].large}
            className="block size-full"
          />
        )}
      </div>
      <div className={cn('flex w-full flex-col items-center', styles.textGroup)}>
        <p className={cn('w-full wrap-anywhere', styles.title)}>{resolvedTitle}</p>
        {resolvedDescription !== null && (
          <p className={cn('w-full wrap-anywhere', styles.description)}>{resolvedDescription}</p>
        )}
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </div>
  )
}

export { StateView }
