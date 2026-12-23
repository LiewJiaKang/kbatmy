import { createFileRoute, redirect } from '@tanstack/react-router'
import { getOnboarded } from '@/lib/pins.functions'

export const Route = createFileRoute('/_protected/_dashboard/dashboard/')({
  beforeLoad: async () => {
    if (!(await getOnboarded())) throw redirect({ to: '/dashboard/onboarding' })
  },
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
    </div>
  )
}
