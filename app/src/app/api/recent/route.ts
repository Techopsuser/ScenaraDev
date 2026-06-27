import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/session'

export async function GET() {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ recent: [] })

  const views = await db.scenarioView.findMany({
    where: { userId: user.id },
    orderBy: { viewedAt: 'desc' },
    take: 6,
    include: {
      scenario: {
        select: {
          id: true,
          title: true,
          summary: true,
          category: true,
          difficulty: true,
          views: true,
          upvotes: true,
          createdAt: true,
          riskScore: true,
          technologyScore: true,
          author: { select: { name: true, image: true, level: true } },
          technologies: { select: { slug: true, name: true, color: true } },
        },
      },
    },
  })

  return NextResponse.json({
    recent: views.map((v) => ({ ...v.scenario, viewedAt: v.viewedAt })),
  })
}
