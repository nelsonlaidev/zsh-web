import { sva } from 'styled-system/css'

import { useScreenSize } from '@/hooks/use-screen-size'
import { useWindowFocus } from '@/hooks/use-window-focus'

import { USERNAME } from '../zsh'
import { Controls } from './controls'

const titleBarStyles = sva({
  slots: ['root', 'title'],
  base: {
    root: {
      display: 'flex',
      position: 'relative',
      alignItems: 'center',
      height: 'titleBar',
      paddingInline: '3',
    },
    title: {
      pointerEvents: 'none',
      display: 'flex',
      inset: '0',
      position: 'absolute',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold',
    },
  },
  variants: {
    focused: {
      true: {
        root: { backgroundColor: 'titleBar.bg.focused' },
        title: { color: 'titleBar.text.focused' },
      },
      false: {
        root: { backgroundColor: 'titleBar.bg.unfocused' },
        title: { color: 'titleBar.text.unfocused' },
      },
    },
  },
})

export function TitleBar() {
  const { width, height } = useScreenSize()
  const isFocused = useWindowFocus()
  const styles = titleBarStyles({ focused: isFocused })

  return (
    <div className={styles.root}>
      <Controls />
      <div className={styles.title}>
        {USERNAME} — -zsh — {width}x{height}
      </div>
    </div>
  )
}
