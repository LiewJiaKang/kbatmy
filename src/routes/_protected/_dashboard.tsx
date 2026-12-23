import { Outlet, createFileRoute } from '@tanstack/react-router'
import DashboardSidebar from '#/components/sidebar'

export const Route = createFileRoute('/_protected/_dashboard')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <DashboardSidebar>
      <Outlet />
    </DashboardSidebar>
  )
}
