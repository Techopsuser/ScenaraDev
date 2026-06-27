import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/session'

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params

  const solution = await db.solution.findUnique({ where: { id }, include: { scenario: true } })
  if (!solution) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const scenario = solution.scenario
  if (scenario.authorId !== user.id) {
    return NextResponse.json({ error: 'Only the scenario author can accept solutions' }, { status: 403 })
  }

  await db.$transaction([
    db.solution.updateMany({ where: { scenarioId: scenario.id, isAccepted: true }, data: { isAccepted: false } }),
    db.solution.update({ where: { id }, data: { isAccepted: true } }),
    db.scenario.update({ where: { id: scenario.id }, data: { status: 'solved' } }),
  ])

  // award the solution author
  try {
    const ach = await db.achievement.findUnique({ where: { slug: 'accepted-solution' } })
    if (ach) {
      await db.userAchievement.create({ data: { userId: solution.authorId, achievementId: ach.id } })
      await db.activity.create({ data: { userId: solution.authorId, type: 'achievement', detail: ach.name, xpAwarded: ach.xpReward } })
    }
  } catch {}

  return NextResponse.json({ ok: true })
}
