import { createServerFn } from '@tanstack/react-start'

import { prisma } from '@/db'
import { getSession } from '@/lib/auth.functions'
import { findSubject } from '@/lib/subjects'

// The user id always comes from the session, never from the browser
async function requireUserId() {
  const session = await getSession()
  if (!session) throw new Error('Unauthorized')
  return session.user.id
}

export const getPins = createServerFn({ method: 'GET' }).handler(async () => {
  const rows = await prisma.pinnedSubject.findMany({
    where: { userId: await requireUserId() },
    orderBy: { createdAt: 'asc' },
  })

  return rows.map((row) => row.subject)
})

export const setPin = createServerFn({ method: 'POST' })
  .validator((data: { subject: string; pinned: boolean }) => {
    if (!findSubject(data.subject)) throw new Error('Unknown subject')
    return data
  })
  .handler(async ({ data }) => {
    const userId = await requireUserId()

    if (data.pinned) {
      await prisma.pinnedSubject.createMany({
        data: [{ userId, subject: data.subject }],
        skipDuplicates: true,
      })
    } else {
      await prisma.pinnedSubject.deleteMany({ where: { userId, subject: data.subject } })
    }
  })

export const getOnboarded = createServerFn({ method: 'GET' }).handler(async () => {
  const user = await prisma.user.findUnique({
    where: { id: await requireUserId() },
    select: { onboardedAt: true },
  })

  return Boolean(user?.onboardedAt)
})

export const completeOnboarding = createServerFn({ method: 'POST' })
  .validator((data: { subjects: string[] }) => ({
    subjects: data.subjects.filter((slug) => findSubject(slug)),
  }))
  .handler(async ({ data }) => {
    const userId = await requireUserId()

    await prisma.$transaction([
      prisma.pinnedSubject.createMany({
        data: data.subjects.map((subject) => ({ userId, subject })),
        skipDuplicates: true,
      }),
      prisma.user.update({ where: { id: userId }, data: { onboardedAt: new Date() } }),
    ])
  })
