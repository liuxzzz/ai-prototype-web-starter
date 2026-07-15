import { ArrowRight, Blocks, Layers3, Palette, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'

const foundations = [
  {
    icon: Layers3,
    title: 'FSD 六层',
    description: 'app、pages、widgets、features、entities、shared，依赖方向清晰。',
  },
  {
    icon: Blocks,
    title: 'shadcn/ui',
    description: '保留通用控件与状态组件，让 AI 直接组合，不重复造轮子。',
  },
  {
    icon: Palette,
    title: '语义令牌',
    description: '品牌色、字号、圆角、阴影、断点和动效集中管理。',
  },
]

export function HomePage() {
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-xl border bg-card px-5 py-10 shadow-sm pad:px-10 pad:py-14 pc:px-16 pc:py-20">
        <div className="absolute -top-24 -right-20 size-72 rounded-full bg-brand/10 blur-3xl" />
        <div className="relative max-w-3xl">
          <Badge variant="secondary" className="mb-5">
            <Sparkles />
            AI 原型脚手架
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight text-ink-heading pad:text-4xl pc:text-5xl pc:leading-tight">
            把想法交给 AI，
            <br className="hidden pad:block" />
            从可靠的 Web 基础开始。
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-ink-secondary pad:text-lg">
            一个没有业务包袱的 React 19 + TypeScript + Tailwind v4 原型仓库，保留成熟的 UI 视觉与
            FSD 结构。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/components">
                浏览组件 <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a
                href="https://github.com/liuxzzz/ai-prototype-web-starter"
                target="_blank"
                rel="noreferrer"
              >
                查看 GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 pad:grid-cols-2 pc:grid-cols-3">
        {foundations.map(({ icon: Icon, title, description }) => (
          <article
            key={title}
            className="rounded-xl border bg-card p-5 transition-shadow hover:shadow-card pad:p-6"
          >
            <div className="mb-4 grid size-10 place-items-center rounded-lg bg-brand/10 text-brand">
              <Icon className="size-5" />
            </div>
            <h2 className="text-lg font-medium text-ink-heading">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-ink-secondary">{description}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
