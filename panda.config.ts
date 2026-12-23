import { defineConfig } from '@pandacss/dev'
import basePreset from '@pandacss/preset-base'
import pandaPreset from '@pandacss/preset-panda'

export default defineConfig({
  preflight: true,
  presets: [basePreset, pandaPreset],
  strictTokens: true,
  include: ['./src/**/*.{ts,tsx}'],
  exclude: [],
  outdir: 'styled-system',
  globalFontface: {
    'SF Mono': [
      {
        src: "url('/fonts/SF-Mono-Regular.otf') format('opentype')",
        fontWeight: 400,
        fontDisplay: 'swap',
      },
      {
        src: "url('/fonts/SF-Mono-Medium.otf') format('opentype')",
        fontWeight: 500,
        fontDisplay: 'swap',
      },
      {
        src: "url('/fonts/SF-Mono-Semibold.otf') format('opentype')",
        fontWeight: 600,
        fontDisplay: 'swap',
      },
      {
        src: "url('/fonts/SF-Mono-Bold.otf') format('opentype')",
        fontWeight: 700,
        fontDisplay: 'swap',
      },
    ],
    'SF Pro Display': [
      {
        src: "url('/fonts/SF-Pro-Display-Regular.otf') format('opentype')",
        fontWeight: 400,
        fontDisplay: 'swap',
      },
      {
        src: "url('/fonts/SF-Pro-Display-Medium.otf') format('opentype')",
        fontWeight: 500,
        fontDisplay: 'swap',
      },
      {
        src: "url('/fonts/SF-Pro-Display-Semibold.otf') format('opentype')",
        fontWeight: 600,
        fontDisplay: 'swap',
      },
      {
        src: "url('/fonts/SF-Pro-Display-Bold.otf') format('opentype')",
        fontWeight: 700,
        fontDisplay: 'swap',
      },
    ],
  },
  globalCss: {
    body: {
      backgroundColor: 'terminal.bg',
      fontFamily: 'sans',
      color: 'terminal.fg',
    },
  },
  theme: {
    extend: {
      tokens: {
        fonts: {
          sans: { value: "'SF Pro Display', system-ui, sans-serif" },
          mono: { value: "'SF Mono', monospace" },
        },
        colors: {
          terminal: {
            bg: { value: '#1e1e1e' },
            fg: { value: '#ffffff' },
            caret: { value: '#9d9d9d' },
          },
          titleBar: {
            bg: {
              focused: { value: '#38383b' },
              unfocused: { value: '#2b2a2c' },
            },
            text: {
              focused: { value: '#b6b5b6' },
              unfocused: { value: '#6d6c6d' },
            },
          },
          control: {
            close: { value: '#ff5f57' },
            minimize: { value: '#febc2e' },
            maximize: { value: '#28c840' },
            inactive: { value: '#4e4e51' },
            border: { value: 'rgba(0, 0, 0, 0.2)' },
          },
        },
        borders: {
          caret: { value: '1px solid {colors.terminal.caret}' },
          control: { value: '0.5px solid {colors.control.border}' },
        },
        sizes: {
          titleBar: { value: '2.5rem' },
          terminalMinHeight: { value: 'calc(100vh - {sizes.titleBar})' },
          caretHeight: { value: '1.375rem' },
          caretWidth: { value: '0.625rem' },
        },
        lineHeights: {
          terminal: { value: '1.5rem' },
        },
        zIndex: {
          caret: { value: -10 },
          debug: { value: 50 },
        },
      },
    },
  },
})
