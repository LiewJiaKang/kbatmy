import { createFileRoute } from '@tanstack/react-router'
import { m } from '#/paraglide/messages'

export const Route = createFileRoute(
  '/_protected/_dashboard/dashboard/$subject/question-bank',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <p>
      {m.ui_question_bank_placeholder()}
    </p>
  )
}
