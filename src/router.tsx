import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query'

import { getContext } from './integrations/tanstack-query/root-provider'

import { deLocalizeUrl, localizeUrl } from "./paraglide/runtime.js";

export function getRouter() {
  const context = getContext()

  const router = createTanStackRouter({
    routeTree,
    rewrite: {
      input: ({ url }) => {
        const next = deLocalizeUrl(url)

        if (
          next.hostname.startsWith('dashboard.') &&
          next.pathname !== '/api' &&
          !next.pathname.startsWith('/api/') &&
          next.pathname !== '/dashboard' &&
          !next.pathname.startsWith('/dashboard/')
        ) {
          next.pathname = `/dashboard${next.pathname === '/' ? '' : next.pathname}`
        }

        return next
      },

      output: ({ url }) => {
        if (url.pathname === '/api' || url.pathname.startsWith('/api/')) return url

        if (
          url.pathname === '/dashboard' ||
          url.pathname.startsWith('/dashboard/')
        ) {
          if (!url.hostname.startsWith('dashboard.')) {
            if (url.hostname === 'localhost' || url.hostname === '127.0.0.1') {
              url.hostname = 'dashboard.localhost'
            } else {
              const baseURL = new URL(import.meta.env.VITE_BASE_DOMAIN)
              url.hostname = `dashboard.${baseURL.hostname}`
            }
          }

          url.pathname = url.pathname.replace(/^\/dashboard/, '') || '/'
        }

        return localizeUrl(url)
      },
    },
    context,
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
  })

  setupRouterSsrQueryIntegration({ router, queryClient: context.queryClient })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
