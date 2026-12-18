import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'zsh-web',
    entrypoint: './src/server.ts',
    compatibilityDate: '2026-12-18',
    compatibilityFlags: ['nodejs_compat'],
    observability: {
      enabled: true,
    },
  },
})
