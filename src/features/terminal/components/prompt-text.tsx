import { splitStringAtIndex } from '@/lib/split-string-at-index'

import { useTerminalContext } from '../terminal-context'
import { Caret } from './caret'

export function PromptText() {
  const { input, caretPosition } = useTerminalContext()
  const [beforeCaretText, afterCaretText] = splitStringAtIndex(input, caretPosition)

  return (
    <>
      <span>{beforeCaretText}</span>
      <Caret />
      <span>{afterCaretText}</span>
    </>
  )
}
