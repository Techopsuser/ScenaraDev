import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/session'

// GET — check if current user has bookmarked this scenario
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ bookmarked: false })
  const { id } = await params
  const bm = await db.bookmark.findUnique({ where: { userId_scenarioId: { userId: user.id, scenarioId: id } } })
  return NextResponse.json({ bookmarked: !!bm })
}

// POST — toggle bookmark
export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params

  const existing = await db.bookmark.findUnique({ where: { userId_scenarioId: { userId: user.id, scenarioId: id } } })
  if (existing) {
    await db.bookmark.delete({ where: { id: existing.id } })
    return NextResponse.json({ bookmarked: false })
  }

  const scenario = await db.scenario.findUnique({ where: { id }, select: { title: true } })
  await db.bookmark.create({ data: { userId: user.id, scenarioId: id } })
  if (scenario) {
    await db.activity.create({ data: { userId: user.id, type: 'bookmark', detail: scenario.title, xpAwarded: 5 } })
  }
  return NextResponse.json({ bookmarked: true })
}
