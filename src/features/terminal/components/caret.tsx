import { cva } from 'styled-system/css'

import { useWindowFocus } from '@/hooks/use-window-focus'

const caretVariants = cva({
  base: {
    zIndex: 'caret',
    position: 'absolute',
    border: 'caret',
    width: 'caretWidth',
    height: 'caretHeight',
  },
  variants: {
    focused: {
      true: { backgroundColor: 'terminal.caret' },
      false: { backgroundColor: 'transparent' },
    },
  },
})

export function Caret() {
  const isWindowFocused = useWindowFocus()

  return <span className={caretVariants({ focused: isWindowFocused })} />
}
