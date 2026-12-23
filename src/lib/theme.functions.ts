import { createServerFn } from '@tanstack/react-start'
import { getCookie } from '@tanstack/react-start/server'

export type Theme = 'light' | 'dark' | 'system'

export const getThemeFn = createServerFn({
  method: 'GET',
}).handler((): Theme => {
  const theme = getCookie('theme')

  if (theme === 'light' || theme === 'dark' || theme === 'system') {
    return theme
  }

  return 'system'
})
