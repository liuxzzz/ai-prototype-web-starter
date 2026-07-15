import { useRouteError } from 'react-router-dom'
import { StateView } from '@/shared/ui/state-view'

export function RouteErrorBoundary() {
  const error: unknown = useRouteError()
  const description = error instanceof Error ? error.message : '请返回后重试'

  return (
    <div className="grid min-h-[60vh] place-items-center p-6">
      <StateView type="exception" title="路由加载失败" description={description} />
    </div>
  )
}
