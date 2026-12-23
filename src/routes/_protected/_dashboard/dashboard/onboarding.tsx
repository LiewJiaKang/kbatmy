import { Button } from '@primereact/ui/button'
import { useQueryClient } from '@tanstack/react-query'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'

import { completeOnboarding } from '@/lib/pins.functions'
import { SUBJECT_GROUPS, toSlug } from '@/lib/subjects'

export const Route = createFileRoute('/_protected/_dashboard/dashboard/onboarding')({
  component: Onboarding,
})

const CORE = ['Bahasa Melayu', 'Bahasa Inggeris', 'Matematik', 'Sejarah'].map(toSlug)

function Onboarding() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [picked, setPicked] = useState<string[]>(CORE)
  const [saving, setSaving] = useState(false)

  const toggle = (slug: string) =>
    setPicked((list) => (list.includes(slug) ? list.filter((item) => item !== slug) : [...list, slug]))

  // Skipping saves an empty list, so the student isn't asked again
  const save = async (subjects: string[]) => {
    setSaving(true)
    try {
      await completeOnboarding({ data: { subjects } })
      await queryClient.invalidateQueries({ queryKey: ['pins'] })
      await navigate({ to: '/dashboard' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="m-4 flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">Which subjects do you take?</h1>

      {SUBJECT_GROUPS.map((group) => (
        <section key={group.label} className="flex flex-col gap-2">
          <h2 className="text-sm text-muted-color">{group.label}</h2>
          <div className="flex flex-wrap gap-2">
            {group.items.map((name) => {
              const slug = toSlug(name)
              const selected = picked.includes(slug)

              return (
                <Button
                  key={slug}
                  size="small"
                  rounded
                  severity={selected ? undefined : 'secondary'}
                  variant={selected ? undefined : 'outlined'}
                  aria-pressed={selected}
                  onClick={() => toggle(slug)}
                >
                  {name}
                </Button>
              )
            })}
          </div>
        </section>
      ))}

      <div className="flex justify-end gap-2">
        <Button variant="text" disabled={saving} onClick={() => save([])}>
          Skip
        </Button>
        <Button disabled={saving} onClick={() => save(picked)}>
          Save
        </Button>
      </div>
    </div>
  )
}
