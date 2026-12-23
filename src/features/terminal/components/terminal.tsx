import { Fragment } from 'react'
import { css } from 'styled-system/css'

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
      <div
        className={css({
          minHeight: 'terminalMinHeight',
          padding: '1',
          fontFamily: 'mono',
          lineHeight: 'terminal',
          overflowWrap: 'break-word',
          '& *': {
            whiteSpace: 'pre-wrap',
          },
        })}
      >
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
