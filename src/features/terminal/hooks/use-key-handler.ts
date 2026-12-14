import { useEffect } from 'react'

import { handleKey } from '../key-handlers/key-handler'
import { useTerminalContext } from '../terminal-context'

export function useKeyHandler() {
  const context = useTerminalContext()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      void handleKey(context, e)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [context])
}
