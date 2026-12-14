import { createContext, use } from 'react'

export type Content = Array<{
  id: string
  element: React.ReactElement
}>

export type PendingInput = {
  text: string
  resolve: (value: string) => void
}

export type TerminalContextValue = {
  pwd: string
  setPwd: React.Dispatch<React.SetStateAction<string>>
  showLastLoginMessage: boolean
  setShowLastLoginMessage: React.Dispatch<React.SetStateAction<boolean>>
  input: string
  setInput: React.Dispatch<React.SetStateAction<string>>
  caretPosition: number
  setCaretPosition: React.Dispatch<React.SetStateAction<number>>
  historyIndex: number
  setHistoryIndex: React.Dispatch<React.SetStateAction<number>>
  content: Content
  setContent: React.Dispatch<React.SetStateAction<Content>>
  appendContent: (element: React.ReactElement) => void
  pendingInput: PendingInput | null
  setPendingInput: (prompt: PendingInput | null) => void
}

export const TerminalContext = createContext<TerminalContextValue | undefined>(undefined)
TerminalContext.displayName = 'TerminalContext'

export function useTerminalContext(): TerminalContextValue {
  const context = use(TerminalContext)

  if (!context) {
    throw new Error('useTerminalContext must be used within a TerminalProvider')
  }

  return context
}
