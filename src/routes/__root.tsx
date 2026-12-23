import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import TanStackQueryDevtools from '../integrations/tanstack-query/devtools'

import { getLocale } from '#/paraglide/runtime'
import { m } from '#/paraglide/messages'

import '@fontsource-variable/inclusive-sans';
import '@fontsource/young-serif';
import '@fontsource-variable/chiron-goround-tc';
import '@fontsource/karla-tamil-upright';

import appCss from '../styles.css?url'

import { ThemeProvider } from '@/components/ThemeProvider'

import type { QueryClient } from '@tanstack/react-query'
import PrimeProvider from '#/components/PrimeProvider'
import { getThemeFn } from '#/lib/theme.functions'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  beforeLoad: async () => {
    const theme = await getThemeFn()
    // Other redirect strategies are possible; see
    // https://github.com/TanStack/router/tree/main/examples/react/i18n-paraglide#offline-redirect
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', getLocale())
    }
    return {
      theme,
    }
  },

  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Kbat.my',
      },
      {
        name: 'description',
        content: m.ui_home_description()
      }
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
    scripts: [
      {
        children: `
          (() => {
            const match = document.cookie.match(
              /(?:^|; )theme=(light|dark|system)(?:;|$)/
            );

            const theme = match ? match[1] : 'system';

            const dark =
              theme === 'dark' ||
              (theme === 'system' &&
                window.matchMedia('(prefers-color-scheme: dark)').matches);

            const resolvedTheme = dark ? 'dark' : 'light';
            const root = document.documentElement;

            root.classList.toggle('dark', dark);
            root.classList.toggle('light', !dark);

            root.setAttribute('data-theme', resolvedTheme);
            root.style.colorScheme = resolvedTheme;
          })();
        `,
      },
    ],
  }),
  component: RootComponent,
  shellComponent: RootDocument,
})

function RootComponent() {
  const { theme } = Route.useRouteContext()

  return (
    <ThemeProvider initialTheme={theme}>
      <Outlet />
    </ThemeProvider>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={getLocale()}
      suppressHydrationWarning
    >
      <head>
        <HeadContent />
      </head>
      <body>
        <PrimeProvider>
          {children}
          <TanStackDevtools
            config={{
              position: 'bottom-right',
            }}
            plugins={[
              {
                name: 'Tanstack Router',
                render: <TanStackRouterDevtoolsPanel />,
              },
              TanStackQueryDevtools,
            ]}
          />
          <Scripts />
        </PrimeProvider>
      </body>
    </html>
  )
}
