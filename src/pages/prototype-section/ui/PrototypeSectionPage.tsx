import { PageTitle } from '@/shared/ui/page-title'

const sectionContent = {
  works: {
    title: '作品',
    description: '在这里搭建作品列表、项目管理与内容状态。',
  },
  talents: {
    title: '角色',
    description: '在这里搭建角色管理、形象配置与素材选择。',
  },
  profile: {
    title: '个人',
    description: '在这里搭建个人资料、账户设置与偏好配置。',
  },
} as const

type PrototypeSection = keyof typeof sectionContent

interface PrototypeSectionPageProps {
  section: PrototypeSection
}

export function PrototypeSectionPage({ section }: PrototypeSectionPageProps) {
  const content = sectionContent[section]

  return (
    <div className="space-y-5">
      <PageTitle title={content.title} subtitle={content.description} />
      <section className="rounded-xl border bg-card p-6 text-sm leading-6 text-ink-secondary shadow-sm">
        入口已就绪，可直接让 AI 在此继续生成对应业务原型。
      </section>
    </div>
  )
}
