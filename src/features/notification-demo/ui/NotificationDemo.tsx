import { Bell } from 'lucide-react'
import { notify } from '@/shared/lib/notify'
import { Button } from '@/shared/ui/button'

export function NotificationDemo() {
  return (
    <Button variant="outline" onClick={() => notify.success('原型交互已触发')}>
      <Bell data-icon="inline-start" />
      查看 Toast
    </Button>
  )
}
