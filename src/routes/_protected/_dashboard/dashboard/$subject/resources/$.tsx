import { createFileRoute } from '@tanstack/react-router'
import { resolveMdx } from '@/lib/mdx'

export const Route = createFileRoute('/_protected/_dashboard/dashboard/$subject/resources/$')({
  ssr: false,

  loader: async ({ params }) => {
    return resolveMdx(`${params.subject}/${params._splat ?? ''}`)
  },

  component: DynamicPage,
})

function DynamicPage() {
  const module = Route.useLoaderData()
  const Content = module.default

  return (
    <article className="mx-auto mt-4 prose prose-neutral lg:prose-xl dark:prose-invert prose-img:rounded-md prose-a:text-primary">
      <Content />
    </article>
  )
}
