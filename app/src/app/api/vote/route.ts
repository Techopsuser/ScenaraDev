import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/session'

export async function POST(req: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { scenarioId, solutionId, value } = await req.json()
  if (!scenarioId && !solutionId) return NextResponse.json({ error: 'Target required' }, { status: 400 })
  const v = value === 1 ? 1 : -1

  // upsert vote
  const existing = await db.vote.findFirst({
    where: { userId: user.id, scenarioId: scenarioId || null, solutionId: solutionId || null },
  })

  if (existing) {
    if (existing.value === v) {
      // toggle off
      await db.vote.delete({ where: { id: existing.id } })
      if (scenarioId) await db.scenario.update({ where: { id: scenarioId }, data: { upvotes: { increment: -v } } })
      if (solutionId) await db.solution.update({ where: { id: solutionId }, data: { upvotes: { increment: -v } } })
      return NextResponse.json({ vote: 0 })
    }
    await db.vote.update({ where: { id: existing.id }, data: { value: v } })
    if (scenarioId) await db.scenario.update({ where: { id: scenarioId }, data: { upvotes: { increment: v * 2 } } })
    if (solutionId) await db.solution.update({ where: { id: solutionId }, data: { upvotes: { increment: v * 2 } } })
    return NextResponse.json({ vote: v })
  }

  await db.vote.create({ data: { userId: user.id, scenarioId: scenarioId || null, solutionId: solutionId || null, value: v } })
  if (scenarioId) await db.scenario.update({ where: { id: scenarioId }, data: { upvotes: { increment: v } } })
  if (solutionId) await db.solution.update({ where: { id: solutionId }, data: { upvotes: { increment: v } } })

  // award achievement
  try {
    const ach = await db.achievement.findUnique({ where: { slug: 'first-vote' } })
    if (ach) await db.userAchievement.create({ data: { userId: user.id, achievementId: ach.id } }).catch(() => {})
  } catch {}

  return NextResponse.json({ vote: v })
}
