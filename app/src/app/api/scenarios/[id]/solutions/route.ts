import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/session'
import { levelFromXp } from '@/lib/utils-game'

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const solutions = await db.solution.findMany({
    where: { scenarioId: id },
    orderBy: [{ isAccepted: 'desc' }, { upvotes: 'desc' }],
    include: { author: { select: { id: true, name: true, image: true, title: true, level: true } } },
  })
  return NextResponse.json({ solutions })
}

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const body = await req.json()
  const { content, codeSnippet, language } = body
  if (!content?.trim()) return NextResponse.json({ error: 'Content required' }, { status: 400 })

  const scenario = await db.scenario.findUnique({ where: { id } })
  if (!scenario) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const solution = await db.solution.create({
    data: {
      scenarioId: id,
      authorId: user.id,
      content: content.trim(),
      codeSnippet: codeSnippet || null,
      language: language || null,
    },
    include: { author: { select: { id: true, name: true, image: true, title: true, level: true } } },
  })

  const newXp = user.xp + 80
  await db.user.update({ where: { id: user.id }, data: { xp: newXp, level: levelFromXp(newXp) } })
  await db.activity.create({ data: { userId: user.id, type: 'solution_posted', detail: scenario.title, xpAwarded: 80 } })

  // award achievement
  try {
    const ach = await db.achievement.findUnique({ where: { slug: 'first-solution' } })
    if (ach) {
      await db.userAchievement.create({ data: { userId: user.id, achievementId: ach.id } })
      await db.activity.create({ data: { userId: user.id, type: 'achievement', detail: ach.name, xpAwarded: ach.xpReward } })
    }
  } catch {}

  return NextResponse.json({ solution })
}
