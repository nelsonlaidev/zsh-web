import type { Output } from '../key-handlers/types'
import type { TerminalContextValue } from '../terminal-context'

import * as path from '@zenfs/core/path'
import * as fs from '@zenfs/core/promises'

import { getFsError } from '../get-fs-error'
import { HOME } from '../zsh'

export async function cd(context: TerminalContextValue, args: string[], output: Output) {
  const { pwd, setPwd } = context

  if (args.length === 0 || args[0] === '~') {
    setPwd(HOME)

    return
  }

  if (args.length > 1) {
    output('cd: too many arguments')

    return
  }

  const target = args[0]

  if (!target) return

  const normalizedPath = path.isAbsolute(target) ? path.normalize(target) : path.resolve(pwd, target)

  try {
    const stats = await fs.stat(normalizedPath)

    if (!stats.isDirectory()) {
      output(`cd: not a directory: ${target}`)

      return
    }

    setPwd(normalizedPath)
  } catch (error) {
    const fsError = getFsError(error)

    if (fsError?.code === 'ENOENT') {
      output(`cd: no such file or directory: ${target}`)
    }
  }
}
