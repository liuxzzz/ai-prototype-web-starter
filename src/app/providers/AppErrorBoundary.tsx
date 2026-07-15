import { Component, type ErrorInfo, type PropsWithChildren, type ReactNode } from 'react'
import { Button } from '@/shared/ui/button'
import { StateView } from '@/shared/ui/state-view'

type ErrorBoundaryState = { status: 'ready' } | { status: 'failed'; error: Error }

export class AppErrorBoundary extends Component<PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { status: 'ready' }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { status: 'failed', error }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Unhandled render error', error, info)
  }

  render(): ReactNode {
    if (this.state.status === 'failed') {
      return (
        <main className="grid min-h-screen place-items-center bg-surface-canvas p-6">
          <StateView
            type="exception"
            title="页面暂时无法显示"
            description={this.state.error.message}
            action={<Button onClick={() => window.location.reload()}>重新加载</Button>}
          />
        </main>
      )
    }
    return this.props.children
  }
}
