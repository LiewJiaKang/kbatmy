import { getSession } from '@/lib/auth.functions'
import {
  createFileRoute,
  redirect,
  Outlet,
} from '@tanstack/react-router'

export const Route = createFileRoute('/_protected')({
  beforeLoad: async ({ location }) => {
    const session = await getSession()

    if (!session) {
      throw redirect({
        href: new URL(
          `/login?redirect=${encodeURIComponent(location.href)}`,
          import.meta.env.VITE_BASE_DOMAIN,
        ).toString(),
      })
    }

    return {
      user: session.user,
    }
  },

  component: () => <Outlet />,
})
