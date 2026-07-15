import { useEffect, useMemo, useRef, useState } from 'react'

export interface UsePageScaleOptions {
  /** 设计基准宽度，默认 1776（sidebar 80 + content 1640 + padding 28×2） */
  designWidth?: number
}

/** 检测是否为移动端/平板（非 PC） */
function isMobile(): boolean {
  return /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
}

/** 读取 body 上的 CSS zoom（无缩放时为 1）。SSR 回落 1。 */
export function getPageZoom(): number {
  if (typeof document === 'undefined') return 1
  return parseFloat(document.body.style.zoom) || 1
}

type PopperPadding = number | Partial<Record<'top' | 'right' | 'bottom' | 'left', number>>

/**
 * Floating UI 偏移量在 body zoom + popper wrapper 修正下会被二次放大；
 * 业务传入设计稿 px，此处乘 zoom 得到传给 Radix 的值。
 */
export function scalePopperOffset(px: number, zoom = getPageZoom()): number {
  return px * zoom
}

export function scalePopperPadding(padding: PopperPadding, zoom = getPageZoom()): PopperPadding {
  if (typeof padding === 'number') return padding * zoom
  const scaled: Partial<Record<'top' | 'right' | 'bottom' | 'left', number>> = {}
  for (const key of ['top', 'right', 'bottom', 'left'] as const) {
    const value = padding[key]
    if (value != null) scaled[key] = value * zoom
  }
  return scaled
}

/** 订阅 page zoom 变化（resize / orientation / pagezoomchange）。 */
export function usePageZoom(): number {
  const [zoom, setZoom] = useState(getPageZoom)

  useEffect(() => {
    const sync = () => setZoom(getPageZoom())
    window.addEventListener('pagezoomchange', sync)
    window.addEventListener('resize', sync)
    return () => {
      window.removeEventListener('pagezoomchange', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])

  return zoom
}

/**
 * PC 端页面同比缩放 hook。
 *
 * 方案：CSS `zoom` 在 `<body>`。
 * - `zoom` 不创建新的 containing block → `position: fixed` 元素仍相对视口定位
 * - `zoom` 是继承属性 → body 设置后所有后代（含 Portal 弹窗）自动继承
 * - Portal 弹窗遮罩 `inset:0` 覆盖视口，渲染正常（不会出现 `transform: scale()` 的黑遮罩问题）
 *
 * 桌面 PC（UA 检测）永远不缩放，即使用户缩小浏览器窗口。
 * 移动端/平板：视口 < 设计宽度时等比缩小，>= 设计宽度时不缩放。
 */
export function usePageScale(options?: UsePageScaleOptions): { zoom: number } {
  const { designWidth = 1776 } = options ?? {}

  const mobile = useMemo(() => isMobile(), [])
  const prevZoom = useRef(1)

  // 仅移动端计算 zoom；桌面 PC 始终为 1
  const vw = mobile ? window.innerWidth : designWidth
  const zoom = !mobile || vw >= designWidth ? 1 : vw / designWidth

  // 用于触发 resize 后的重渲染（zoom 计算依赖 window.innerWidth）
  const [, forceRender] = useState(0)

  useEffect(() => {
    if (!mobile) return

    const html = document.documentElement
    const body = document.body

    function apply() {
      if (zoom >= 1) {
        // 完全清除缩放样式
        body.style.zoom = ''
        body.style.width = ''
        body.style.marginLeft = ''
        body.style.marginRight = ''
        html.style.overflowX = ''
        return
      }

      body.style.zoom = String(zoom)
      body.style.width = `${designWidth}px`
      body.style.marginLeft = `${(window.innerWidth - designWidth * zoom) / 2}px`
      body.style.marginRight = '0'
      // 仅隐藏横向滚动条（body 1776px 在未 zoom 时 > 视口），保留纵向滚动
      html.style.overflowX = 'hidden'
    }

    apply()

    if (prevZoom.current !== zoom) {
      prevZoom.current = zoom
      window.dispatchEvent(new CustomEvent('pagezoomchange'))
    }
  }, [zoom, mobile, designWidth])

  // 修正 Radix 所有 Portal 浮动元素（Popover/DropdownMenu/Tooltip 等）在 body zoom 下的定位。
  // 根因：body zoom 下 getBoundingClientRect() 返回 zoom 后坐标 → Floating UI
  // 以此设 wrapper transform，但 transform 的 CSS px 又被 body zoom 二次缩放。
  // 修正：wrapper zoom = 1/zoom（抵消定位偏差）+ 内容 zoom = zoom（恢复页面级缩放）。
  //
  // 同时修正 Safari / WebKit 兼容性：Tailwind v4 preflight 设了 -webkit-text-size-adjust: 100%
  // 会阻止 CSS zoom 缩放字号（WebKit Bug #272339 / #272351，Safari < 18.x 未修复）。
  // 此处 override 为 auto，让 zoom 对字号也生效。
  useEffect(() => {
    if (!mobile || zoom >= 1) return

    const styleId = 'page-scale-fix'
    let el = document.getElementById(styleId)
    if (!el) {
      el = document.createElement('style')
      el.id = styleId
      document.head.appendChild(el)
    }
    el.textContent = [
      // Radix popper 定位修正
      '[data-radix-popper-content-wrapper]{zoom:',
      String(1 / zoom),
      '!important}',
      '[data-radix-popper-content-wrapper]>[data-side]{zoom:',
      String(zoom),
      '!important}',
      // Safari WebKit 兼容：允许 CSS zoom 缩放字号（覆盖 Tailwind preflight 的 100%）
      'html{-webkit-text-size-adjust:auto!important;text-size-adjust:auto!important}',
    ].join('')

    return () => {
      const s = document.getElementById(styleId)
      if (s) s.remove()
    }
  }, [zoom, mobile])

  // resize / orientation 变化时重新计算 zoom
  useEffect(() => {
    if (!mobile) return

    let raf = 0
    function onResize() {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        forceRender((n) => n + 1)
      })
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
      cancelAnimationFrame(raf)
    }
  }, [mobile])

  return { zoom }
}
