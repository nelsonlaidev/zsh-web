import { css } from 'styled-system/css'

import { DB_NAME } from '../zsh'

function deleteIndexedDB() {
  indexedDB.deleteDatabase(DB_NAME)
}

export function Debug() {
  return (
    <div className={css({ zIndex: 'debug', position: 'fixed', bottom: '2', right: '2' })}>
      <button type='button' onClick={deleteIndexedDB}>
        Delete IndexedDB
      </button>
    </div>
  )
}
