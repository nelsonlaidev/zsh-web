import { configure, fs } from '@zenfs/core'
import { IndexedDB } from '@zenfs/dom'

import { DB_NAME, HOME } from './zsh'

export async function initFileSystem() {
  await configure({
    mounts: {
      '/': {
        backend: IndexedDB,
        storeName: DB_NAME,
      },
    },
  })

  if (!fs.existsSync('initialized')) {
    fs.writeFileSync('initialized', 'true')
    fs.writeFileSync('terminal-history', '[]')
    fs.mkdirSync(HOME, { recursive: true })
  }
}

export function getCommandHistory() {
  return JSON.parse(fs.readFileSync('terminal-history', 'utf-8')) as string[]
}

export function writeCommandHistory(command: string) {
  const history = getCommandHistory()
  const newHistory = [command, ...history]

  fs.writeFileSync('terminal-history', JSON.stringify(newHistory))
}
