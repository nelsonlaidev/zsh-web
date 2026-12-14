import type { Content, PendingInput, TerminalContextValue } from '../terminal-context'

import { useMemo, useState } from 'react'
import { uid } from 'uid'

import { TerminalContext } from '../terminal-context'
import { HOME } from '../zsh'

type TerminalProviderProps = {
  children: React.ReactNode
}

export function TerminalProvider(props: TerminalProviderProps) {
  const { children } = props
  const [pwd, setPwd] = useState(HOME)
  const [showLastLoginMessage, setShowLastLoginMessage] = useState(true)
  const [input, setInput] = useState('')
  const [caretPosition, setCaretPosition] = useState(0)
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [content, setContent] = useState<Content>([])
  const [pendingInput, setPendingInput] = useState<PendingInput | null>(null)

  const context = useMemo<TerminalContextValue>(
    () => ({
      pwd,
      setPwd,
      showLastLoginMessage,
      setShowLastLoginMessage,
      input,
      setInput,
      caretPosition,
      setCaretPosition,
      historyIndex,
      setHistoryIndex,
      content,
      setContent,
      appendContent: (element) => {
        setContent((prev) => [
          ...prev,
          {
            id: uid(),
            element,
          },
        ])
      },
      pendingInput,
      setPendingInput,
    }),
    [caretPosition, content, historyIndex, input, pendingInput, pwd, showLastLoginMessage],
  )

  return <TerminalContext value={context}>{children}</TerminalContext>
}
