import type { Output } from '../key-handlers/types'
import type { TerminalContextValue } from '../terminal-context'

export function pwd(context: TerminalContextValue, output: Output) {
  output(context.pwd)
}
