import { UiShowcase } from '@/widgets/ui-showcase'
import { PageTitle } from '@/shared/ui/page-title'

export function ComponentsPage() {
  return (
    <div className="space-y-5">
      <PageTitle title="组件与设计系统" subtitle="可直接用于 AI 原型搭建" />
      <UiShowcase />
    </div>
  )
}
