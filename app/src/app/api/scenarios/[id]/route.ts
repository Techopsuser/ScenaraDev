import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/session'

export const dynamic = 'force-dynamic'

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const scenario = await db.scenario.findUnique({
    where: { id },
    include: {
      author: { select: { id: true, name: true, image: true, title: true, level: true, company: true } },
      technologies: true,
      solutions: {
        orderBy: { upvotes: 'desc' },
        include: { author: { select: { id: true, name: true, image: true, title: true, level: true } } },
      },
      comments: {
        orderBy: { createdAt: 'asc' },
        include: { author: { select: { id: true, name: true, image: true } } },
      },
    },
  })
  if (!scenario) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  // increment views async (non-blocking)
  db.scenario.update({ where: { id }, data: { views: { increment: 1 } } }).catch(() => {})

  // record per-user view (for "Continue Reading")
  const user = await getCurrentUser()
  if (user) {
    db.scenarioView.upsert({
      where: { userId_scenarioId: { userId: user.id, scenarioId: id } },
      update: { viewedAt: new Date() },
      create: { userId: user.id, scenarioId: id },
    }).catch(() => {})
  }

  return NextResponse.json({ scenario })
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const scenario = await db.scenario.findUnique({ where: { id } })
  if (!scenario) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  if (scenario.authorId !== user.id && user.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }
  await db.scenario.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}
