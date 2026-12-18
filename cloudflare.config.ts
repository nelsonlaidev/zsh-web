import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'zsh-web',
    compatibilityDate: '2026-12-18',
    entrypoint: '@tanstack/react-start/server-entry',
    observability: {
      enabled: true,
    },
  },
})
