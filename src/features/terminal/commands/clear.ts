import type { TerminalContextValue } from '../terminal-context'

export function clear(context: TerminalContextValue) {
  const { setContent, setShowLastLoginMessage } = context

  setContent([])
  setShowLastLoginMessage(false)
}
