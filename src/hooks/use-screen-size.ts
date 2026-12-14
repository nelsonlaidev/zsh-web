import { useSyncExternalStore } from 'react'

function subscribe(onResize: () => void) {
  window.addEventListener('resize', onResize)
  return () => {
    window.removeEventListener('resize', onResize)
  }
}

let cachedScreenSize = { width: 0, height: 0 }

function getSnapshot() {
  const current = { width: window.innerWidth, height: window.innerHeight }

  if (current.width !== cachedScreenSize.width || current.height !== cachedScreenSize.height) {
    cachedScreenSize = current
  }

  return cachedScreenSize
}

function getServerSnapshot() {
  return cachedScreenSize
}

export function useScreenSize() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
