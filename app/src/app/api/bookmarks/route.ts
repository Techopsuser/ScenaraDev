import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/session'

export async function GET() {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ bookmarks: [] })

  const bookmarks = await db.bookmark.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      scenario: {
        include: {
          author: { select: { id: true, name: true, image: true, title: true, level: true } },
          technologies: true,
          _count: { select: { solutions: true } },
        },
      },
    },
  })

  return NextResponse.json({
    bookmarks: bookmarks.map((b) => ({
      id: b.scenario.id,
      title: b.scenario.title,
      summary: b.scenario.summary,
      category: b.scenario.category,
      difficulty: b.scenario.difficulty,
      views: b.scenario.views,
      upvotes: b.scenario.upvotes,
      createdAt: b.scenario.createdAt,
      riskScore: b.scenario.riskScore,
      complexityScore: b.scenario.complexityScore,
      technologyScore: b.scenario.technologyScore,
      learningScore: b.scenario.learningScore,
      securityScore: b.scenario.securityScore,
      aiConfidence: b.scenario.aiConfidence,
      author: b.scenario.author,
      technologies: b.scenario.technologies,
      _count: b.scenario._count,
      bookmarkedAt: b.createdAt,
    })),
  })
}
