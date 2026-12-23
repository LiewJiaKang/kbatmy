import { Bookmark, BookmarkFill } from '@primeicons/react'
import { Button } from '@primereact/ui/button'

import { usePins } from '@/lib/pins'

export default function PinButton({ subject }: { subject: string }) {
  const { pins, isBusy, toggle } = usePins()
  const pinned = pins.includes(subject)

  return (
    <Button
      variant="text"
      iconOnly
      disabled={isBusy}
      aria-pressed={pinned}
      aria-label={pinned ? 'Unpin subject' : 'Pin subject'}
      onClick={() => toggle(subject)}
    >
      {pinned ? <BookmarkFill /> : <Bookmark />}
    </Button>
  )
}
