import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { ComponentsPage } from '@/pages/components'
import { HomePage } from '@/pages/home'
import { NotFoundPage } from '@/pages/not-found'
import { RootLayout } from './layouts/RootLayout'
import { RouteErrorBoundary } from './providers/RouteErrorBoundary'

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/components', element: <ComponentsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
