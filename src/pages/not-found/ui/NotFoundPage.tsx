import { Link } from 'react-router-dom'
import { Button } from '@/shared/ui/button'
import { StateView } from '@/shared/ui/state-view'

export function NotFoundPage() {
  return (
    <div className="grid min-h-[70vh] place-items-center">
      <StateView
        type="search"
        title="没有找到这个页面"
        description="检查地址，或返回脚手架首页。"
        action={
          <Button asChild>
            <Link to="/">返回首页</Link>
          </Button>
        }
      />
    </div>
  )
}
