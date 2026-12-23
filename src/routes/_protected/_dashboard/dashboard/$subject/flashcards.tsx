import { createFileRoute } from '@tanstack/react-router'
import { m } from '#/paraglide/messages'

export const Route = createFileRoute(
  '/_protected/_dashboard/dashboard/$subject/flashcards',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <p>{m.ui_flashcards_placeholder()}</p>
}
