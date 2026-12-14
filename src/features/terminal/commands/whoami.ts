import type { Output } from '../key-handlers/types'

import { USERNAME } from '../zsh'

export function whoami(output: Output) {
  output(USERNAME)
}
