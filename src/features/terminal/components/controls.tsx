import { css, cva } from 'styled-system/css'

import { useWindowFocus } from '@/hooks/use-window-focus'

const CONTROL_INTENTS = ['close', 'minimize', 'maximize'] as const

const controlButtonVariants = cva({
  base: {
    borderRadius: 'full',
    width: '3',
    height: '3',
  },
  variants: {
    intent: {
      close: { backgroundColor: 'control.close' },
      minimize: { backgroundColor: 'control.minimize' },
      maximize: { backgroundColor: 'control.maximize' },
      inactive: { backgroundColor: 'control.inactive' },
    },
    focused: {
      true: { border: 'control' },
    },
  },
})

export function Controls() {
  const isFocused = useWindowFocus()

  return (
    <div className={css({ display: 'flex', gap: '2', alignItems: 'center' })}>
      {CONTROL_INTENTS.map((intent) => (
        <button
          key={intent}
          type='button'
          className={controlButtonVariants({ intent: isFocused ? intent : 'inactive', focused: isFocused })}
        />
      ))}
    </div>
  )
}
