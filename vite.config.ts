import { fileURLToPath } from 'node:url'

import pandacss from '@pandacss/vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { varlockVitePlugin } from '@varlock/vite-integration'
import viteReact from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
    alias: {
      buffer: fileURLToPath(import.meta.resolve('buffer/')),
    },
  },
  plugins: [varlockVitePlugin(), pandacss(), devtools(), tanstackStart(), nitro(), viteReact({ compiler: true })],
})
