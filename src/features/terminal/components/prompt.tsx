import { css } from 'styled-system/css'

import { HOME, HOSTNAME, USERNAME } from '../zsh'

type PromptProps = {
  children: React.ReactNode
  pwd: string
}

export function Prompt(props: PromptProps) {
  const { children, pwd } = props

  let currentPath: string
  if (pwd === '/') {
    currentPath = '/'
  } else if (pwd === HOME) {
    currentPath = '~'
  } else {
    currentPath = pwd.split('/').pop() ?? ''
  }

  return (
    <div>
      <span>
        {USERNAME}@{HOSTNAME} {currentPath} %&nbsp;
      </span>
      <div className={css({ display: 'inline', wordBreak: 'break-all' })}>{children}</div>
    </div>
  )
}
