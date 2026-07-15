/**
 * motion/react 动画预设：transition 对象 / variants / stagger 工具。
 * 全部由 shared/config 的动效令牌组装，页面只消费这里的预设。
 */
import type { Transition, Variants } from 'motion/react'
import { motion as motionTokens } from '@/shared/config/design-tokens'

/** transition 对象（进出基调） */
export const transitions = {
  /** 通用过渡（进出对称） */
  base: { duration: motionTokens.duration.base, ease: motionTokens.ease.standard },
  /** 入场（decelerate，收尾平滑） */
  enter: { duration: motionTokens.duration.base, ease: motionTokens.ease.out },
  /** 退场（accelerate，快速离场） */
  exit: { duration: motionTokens.duration.fast, ease: motionTokens.ease.in },
} satisfies Record<string, Transition>

/** 通用淡入+轻位移（位移仅 8px，克制基调）。配合 variants 名 initial/animate/exit 使用。 */
export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: transitions.enter },
  exit: { opacity: 0, y: 8, transition: transitions.exit },
}

/** 路由/页面切换：仅入场（按 location keyed remount 触发），淡入+极小 y，快可中断。 */
export const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: transitions.enter,
} as const

/**
 * 列表/瀑布流入场 stagger 延迟（秒）：按 index 递增、到 cap 后封顶恒定。
 * 卡片用稳定 key，仅新挂载项入场（已挂载项不重播）：首屏 / 切 Tab 整批新挂载 → index 0..cap 逐项级联；
 * 无限滚动分页追加项 index 已超 cap → 统一恒定小延迟（cap*step≈0.15s）整批淡入、不再逐项级联，
 * 既保留首屏级联观感又避免长列表产生巨大延迟。
 */
export const staggerDelay = (index: number, step = 0.03, cap = 5): number =>
  Math.min(index, cap) * step

/** 多步骤流程切换：方向感知滑入与淡入。 */
export const stepTransition: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 24 : -24 }),
  center: { opacity: 1, x: 0, transition: transitions.enter },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -24 : 24, transition: transitions.exit }),
}
