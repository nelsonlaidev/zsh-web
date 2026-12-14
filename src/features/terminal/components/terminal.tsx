import { Fragment } from 'react'

import { useKeyHandler } from '../hooks/use-key-handler'
import { useTerminalContext } from '../terminal-context'
import { LastLoginMessage } from './last-login-message'
import { Prompt } from './prompt'
import { PromptText } from './prompt-text'
import { TitleBar } from './title-bar'

export function Terminal() {
  const { pwd, showLastLoginMessage, content, pendingInput } = useTerminalContext()

  useKeyHandler()

  return (
    <>
      <TitleBar />
      <div className='min-h-[calc(100vh-40px)] p-1 font-mono leading-6 wrap-break-word **:whitespace-pre-wrap'>
        {showLastLoginMessage && <LastLoginMessage />}
        {content.map((line) => (
          <Fragment key={line.id}>{line.element}</Fragment>
        ))}
        {pendingInput ? (
          <div>
            {pendingInput.text}
            <PromptText />
          </div>
        ) : (
          <Prompt pwd={pwd}>
            <PromptText />
          </Prompt>
        )}
      </div>
    </>
  )
}
