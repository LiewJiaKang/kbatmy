import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'

import type { ReactNode } from 'react'

export type Theme = 'light' | 'dark' | 'system'

type ResolvedTheme = 'light' | 'dark'

type ThemeContextType = {
  theme: Theme
  resolvedTheme: ResolvedTheme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const COOKIE_NAME = 'theme'
const MEDIA_QUERY = '(prefers-color-scheme: dark)'

const ThemeContext = createContext<ThemeContextType | null>(null)

function getSystemTheme(): ResolvedTheme {
  return window.matchMedia(MEDIA_QUERY).matches ? 'dark' : 'light'
}

function applyTheme(theme: ResolvedTheme) {
  const root = document.documentElement

  root.classList.toggle('dark', theme === 'dark')
  root.classList.toggle('light', theme === 'light')

  root.dataset.theme = theme
  root.style.colorScheme = theme
}

function saveTheme(theme: Theme) {
  const maxAge = 60 * 60 * 24 * 365

  document.cookie = [
    `${COOKIE_NAME}=${theme}`,
    `Max-Age=${maxAge}`,
    'Path=/',
    'SameSite=Lax',
    ...(window.location.protocol === 'https:' ? ['Secure'] : []),
  ].join('; ')
}

export function ThemeProvider({
  children,
  initialTheme = 'system',
}: {
  children: ReactNode
  initialTheme?: Theme
}) {
  const [theme, setThemeState] = useState<Theme>(initialTheme)

  const [resolvedTheme, setResolvedTheme] =
    useState<ResolvedTheme>(
      initialTheme === 'dark' ? 'dark' : 'light',
    )

  const setTheme = useCallback((nextTheme: Theme) => {
    saveTheme(nextTheme)
    setThemeState(nextTheme)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(
      theme === 'dark'
        ? 'light'
        : theme === 'light'
          ? 'system'
          : 'dark',
    )
  }, [theme, setTheme])

  useEffect(() => {
    const media = window.matchMedia(MEDIA_QUERY)

    const updateTheme = () => {
      const resolved =
        theme === 'system' ? getSystemTheme() : theme

      setResolvedTheme(resolved)
      applyTheme(resolved)
    }

    updateTheme()

    media.addEventListener('change', updateTheme)

    return () => {
      media.removeEventListener('change', updateTheme)
    }
  }, [theme])

  return (
    <ThemeContext.Provider
      value={{ theme, resolvedTheme, setTheme, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }

  return context
}

