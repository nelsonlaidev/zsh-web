import { createFileRoute } from '@tanstack/react-router'

import { Debug } from '@/features/terminal/components/debug'
import { Terminal } from '@/features/terminal/components/terminal'
import { TerminalProvider } from '@/features/terminal/components/terminal-provider'

export const Route = createFileRoute('/_main/')({
  ssr: false,
  loader: async () => {
    const { initFileSystem } = await import('@/features/terminal/fs')
    await initFileSystem()
  },
  staleTime: Infinity,
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <TerminalProvider>
      <Terminal />
      {import.meta.env.DEV ? <Debug /> : null}
    </TerminalProvider>
  )
}
