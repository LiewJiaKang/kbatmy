import { BookmarkFill, ChevronDown, ChevronRight } from '@primeicons/react'
import { Sidebar } from '@primereact/ui/sidebar'
import { useState } from 'react'

import { usePins } from '@/lib/pins'
import { findSubject } from '@/lib/subjects'

type Props = {
  current: string | undefined
  onSelect: (name: string) => void
}

export default function PinnedSubjects({ current, onSelect }: Props) {
  const { pins } = usePins()
  const [open, setOpen] = useState(true)
  if (pins.length === 0) return null

  return (
    <Sidebar.Group>
      <Sidebar.GroupLabel>
        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-between"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          Pinned ({pins.length})
          {open ? <ChevronDown /> : <ChevronRight />}
        </button>
      </Sidebar.GroupLabel>
      <Sidebar.GroupContent className={open ? undefined : 'hidden!'}>
        <Sidebar.Menu>
          {pins.map((slug) => {
            const name = findSubject(slug)
            if (!name) return null

            return (
              <Sidebar.MenuItem key={slug}>
                <Sidebar.MenuButton isActive={current === name} aria-label={name} onClick={() => onSelect(name)}>
                  <BookmarkFill />
                  <span className="truncate">{name}</span>
                </Sidebar.MenuButton>
              </Sidebar.MenuItem>
            )
          })}
        </Sidebar.Menu>
      </Sidebar.GroupContent>
    </Sidebar.Group>
  )
}
