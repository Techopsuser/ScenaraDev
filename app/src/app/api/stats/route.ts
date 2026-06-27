import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  const [scenarios, users, solutions, technologies, votes] = await Promise.all([
    db.scenario.count(),
    db.user.count(),
    db.solution.count(),
    db.technology.count(),
    db.vote.count(),
  ])

  // category distribution
  const byCategoryRaw = await db.scenario.groupBy({ by: ['category'], _count: true, orderBy: { _count: { category: 'desc' } } })
  const byCategory = byCategoryRaw.map((c) => ({ category: c.category, count: c._count.category }))

  // difficulty distribution
  const byDifficultyRaw = await db.scenario.groupBy({ by: ['difficulty'], _count: true })
  const byDifficulty = byDifficultyRaw.map((c) => ({ difficulty: c.difficulty, count: c._count.difficulty }))

  // recent activity (last 10 scenarios)
  const recent = await db.scenario.findMany({
    orderBy: { createdAt: 'desc' },
    take: 8,
    select: { id: true, title: true, category: true, difficulty: true, createdAt: true, upvotes: true, views: true },
  })

  // average DNA scores
  const agg = await db.scenario.aggregate({
    _avg: {
      riskScore: true,
      complexityScore: true,
      technologyScore: true,
      learningScore: true,
      securityScore: true,
      aiConfidence: true,
    },
  })

  return NextResponse.json({
    counts: { scenarios, users, solutions, technologies, votes },
    byCategory,
    byDifficulty,
    recent,
    avgDNA: {
      riskScore: Math.round(agg._avg.riskScore || 0),
      complexityScore: Math.round(agg._avg.complexityScore || 0),
      technologyScore: Math.round(agg._avg.technologyScore || 0),
      learningScore: Math.round(agg._avg.learningScore || 0),
      securityScore: Math.round(agg._avg.securityScore || 0),
      aiConfidence: Math.round(agg._avg.aiConfidence || 0),
    },
  })
}
