import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import { AppErrorBoundary } from '@/app/providers/AppErrorBoundary'
import { QueryProvider } from '@/app/providers/QueryProvider'
import { AppRouter } from '@/app/Router'
import '@/shared/styles/globals.css'

const container = document.getElementById('root')
if (!container) throw new Error('#root not found')

createRoot(container).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <AppErrorBoundary>
        <QueryProvider>
          <AppRouter />
        </QueryProvider>
      </AppErrorBoundary>
    </MotionConfig>
  </StrictMode>,
)
