import { Button } from '@primereact/ui/button'
import { ButtonGroup } from '@primereact/ui/buttongroup'

import { Moon } from '@primeicons/react/moon'
import { Sun } from '@primeicons/react/sun'
import { Desktop } from '@primeicons/react/desktop'

import { useTheme } from '@/components/ThemeProvider'
import { m } from '#/paraglide/messages'

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  return (
    <ButtonGroup>
      <Button
        severity={theme === 'light' ? 'primary' : 'secondary'}
        iconOnly
        aria-label={m.ui_light_theme()}
        tooltip={m.ui_light()}
        onClick={() => setTheme('light')}
      >
        <Sun />
      </Button>

      <Button
        severity={theme === 'dark' ? 'primary' : 'secondary'}
        iconOnly
        aria-label={m.ui_dark_theme()}
        tooltip={m.ui_dark()}
        onClick={() => setTheme('dark')}
      >
        <Moon />
      </Button>

      <Button
        severity={theme === 'system' ? 'primary' : 'secondary'}
        iconOnly
        aria-label={m.ui_system_theme()}
        tooltip={m.ui_system()}
        onClick={() => setTheme('system')}
      >
        <Desktop />
      </Button>
    </ButtonGroup>
  )
}
