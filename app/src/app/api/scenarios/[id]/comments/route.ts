import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/session'
import { levelFromXp } from '@/lib/utils-game'

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const body = await req.json()
  const { content, parentId } = body
  if (!content?.trim()) return NextResponse.json({ error: 'Content required' }, { status: 400 })

  const scenario = await db.scenario.findUnique({ where: { id } })
  if (!scenario) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  // If a parentId is provided, validate it belongs to the same scenario.
  if (parentId) {
    const parent = await db.comment.findUnique({ where: { id: parentId } })
    if (!parent || parent.scenarioId !== id) {
      return NextResponse.json({ error: 'Invalid parent comment' }, { status: 400 })
    }
  }

  const comment = await db.comment.create({
    data: {
      scenarioId: id,
      authorId: user.id,
      content: content.trim(),
      parentId: parentId || null,
    },
    include: { author: { select: { id: true, name: true, image: true } } },
  })

  // small XP reward for engagement
  const newXp = user.xp + 15
  await db.user.update({ where: { id: user.id }, data: { xp: newXp, level: levelFromXp(newXp) } })
  await db.activity.create({ data: { userId: user.id, type: 'comment', detail: scenario.title, xpAwarded: 15 } })

  return NextResponse.json({ comment })
}
