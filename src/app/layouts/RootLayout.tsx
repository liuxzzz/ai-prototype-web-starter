import { Outlet } from 'react-router-dom'
import { AppShell } from '@/widgets/app-shell'
import { Toaster } from '@/shared/ui/sonner'

export function RootLayout() {
  return (
    <AppShell>
      <Outlet />
      <Toaster position="top-center" />
    </AppShell>
  )
}
