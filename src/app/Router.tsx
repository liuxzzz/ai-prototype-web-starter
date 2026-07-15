import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { ComponentsPage } from '@/pages/components'
import { HomePage } from '@/pages/home'
import { NotFoundPage } from '@/pages/not-found'
import { PrototypeSectionPage } from '@/pages/prototype-section'
import { RootLayout } from './layouts/RootLayout'
import { RouteErrorBoundary } from './providers/RouteErrorBoundary'

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/works', element: <PrototypeSectionPage section="works" /> },
      { path: '/talents', element: <PrototypeSectionPage section="talents" /> },
      { path: '/me', element: <PrototypeSectionPage section="profile" /> },
      { path: '/components', element: <ComponentsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
