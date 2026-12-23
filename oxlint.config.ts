import { defineConfig, pandacss, react } from '@nelsonlaidev/oxlint-config'

export default defineConfig({
  overrides: [react(), pandacss()],
})
