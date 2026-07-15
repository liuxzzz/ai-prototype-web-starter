import type { PropsWithChildren } from 'react'
import { Balloon, Book, Cone, Smile, type LucideIcon } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '@/shared/lib/cn'

const navigation: Array<{ label: string; to: string; icon: LucideIcon; end?: boolean }> = [
  { label: '模板', to: '/', icon: Cone, end: true },
  { label: '作品', to: '/works', icon: Book },
  { label: '角色', to: '/talents', icon: Smile },
  { label: '个人', to: '/me', icon: Balloon },
]

function BrandMark() {
  return (
    <div className="grid size-10 place-items-center rounded-xl bg-brand text-sm font-semibold text-ink-inverse shadow-card">
      AI
    </div>
  )
}

function NavItem({ label, to, icon: Icon, end }: (typeof navigation)[number]) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          'flex min-w-16 flex-col items-center gap-1 rounded-nav px-2 py-2 text-xs transition-colors',
          isActive
            ? 'bg-fill-selected font-medium text-brand'
            : 'text-ink-secondary hover:bg-fill-hover hover:text-ink',
        )
      }
    >
      <Icon className="size-5" />
      <span>{label}</span>
    </NavLink>
  )
}

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-surface-canvas">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-sidebar flex-col items-center gap-6 border-r bg-surface-sidebar py-4 pad:flex">
        <BrandMark />
        <nav aria-label="主导航" className="flex flex-col gap-2">
          {navigation.map((item) => (
            <NavItem key={item.to} {...item} />
          ))}
        </nav>
      </aside>

      <main className="min-h-screen pb-20 pad:pl-sidebar pad:pb-0">
        <div className="mx-auto w-full max-w-content px-4 py-5 pad:px-6 pad:py-8 pc:px-8">
          {children}
        </div>
      </main>

      <nav
        aria-label="移动端主导航"
        className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-around border-t bg-background/95 px-3 backdrop-blur pad:hidden"
      >
        {navigation.map((item) => (
          <NavItem key={item.to} {...item} />
        ))}
      </nav>
    </div>
  )
}
