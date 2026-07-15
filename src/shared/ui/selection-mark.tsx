import { useId } from 'react'

/**
 * 通用卡片多选指示。
 * 放在 `relative overflow-hidden rounded-xl` 的封面内，自带绝对定位（`right-0 top-0`）。
 * 选中 / 未选**共用同一条折角 path**（左上、右下直角；右上随卡片圆角、左下为折角，二者圆角），
 * 仅填充/描边不同，保证两态外形与内层圆角完全一致：
 * - 选中：品牌红实底 + 白勾（`fill-primary` / `stroke-white`）。
 * - 未选：深色半透折角框（`fill-scrim-busy`）+ 4px 浅灰内描边（`stroke-line-muted`，
 *   经 clipPath 裁到形状内侧，等价旧 `border-4` 内边框，内层圆角随折角自然收口）。
 * 纯装饰：选中语义由卡片自身 aria 承载，故 `aria-hidden` + `pointer-events-none`。
 */
const FOLD_PATH = 'M36 9C36 4.02944 31.9706 0 27 0H0V24C0 30.6274 5.37258 36 12 36H18H36V9Z'

export function SelectionMark({ selected }: { selected: boolean }) {
  const clipId = useId()
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden
      className="pointer-events-none absolute right-[-1px]  top-[-1px] size-9"
    >
      {selected ? (
        <>
          <path d={FOLD_PATH} className="fill-primary" />
          <path
            d="M23.3307 14L15.9974 21.3333L12.6641 18"
            className="stroke-white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <>
          {/* 把描边裁到折角形状内侧：8px 居中描边 → 仅内侧 4px 可见，等价 border-4 内边框 */}
          <clipPath id={clipId}>
            <path d={FOLD_PATH} />
          </clipPath>
          <g clipPath={`url(#${clipId})`}>
            <path d={FOLD_PATH} className="fill-scrim-busy" />
            <path d={FOLD_PATH} fill="none" strokeWidth="8" className="stroke-line-muted" />
          </g>
        </>
      )}
    </svg>
  )
}
