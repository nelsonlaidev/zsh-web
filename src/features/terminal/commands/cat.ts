import type { Output } from '../key-handlers/types'
import type { TerminalContextValue } from '../terminal-context'

import * as path from '@zenfs/core/path'
import * as fs from '@zenfs/core/promises'

import { getFsError } from '../get-fs-error'

export async function cat(context: TerminalContextValue, args: string[], output: Output) {
  const { pwd } = context

  // Read one file at a time to preserve output order and limit memory use.
  /* oxlint-disable no-await-in-loop */
  for (const arg of args) {
    const filePath = path.resolve(pwd, arg)

    try {
      const target = await fs.stat(filePath)

      if (target.isDirectory()) {
        output(`cat: ${arg}: Is a directory`)
        continue
      }

      const content = await fs.readFile(filePath, 'utf-8')
      output(content)
    } catch (error) {
      const fsError = getFsError(error)

      if (fsError?.code === 'ENOENT') {
        output(`cat: ${arg}: No such file or directory`)
      }
    }
  }
  /* oxlint-enable no-await-in-loop */
}
