import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/session'
import { analyzeScenario } from '@/lib/ai'

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params

  const scenario = await db.scenario.findUnique({ where: { id } })
  if (!scenario) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  // Return cached analysis if present
  if (scenario.aiAnalysis) {
    return NextResponse.json({ analysis: JSON.parse(scenario.aiAnalysis), cached: true })
  }

  const analysis = await analyzeScenario({
    title: scenario.title,
    summary: scenario.summary,
    content: scenario.content,
    category: scenario.category,
    difficulty: scenario.difficulty,
  })

  if (analysis) {
    await db.scenario.update({ where: { id }, data: { aiAnalysis: JSON.stringify(analysis) } })
    // award achievement
    try {
      const ach = await db.achievement.findUnique({ where: { slug: 'ai-analyst' } })
      if (ach) {
        await db.userAchievement.create({ data: { userId: user.id, achievementId: ach.id } })
        await db.activity.create({ data: { userId: user.id, type: 'achievement', detail: ach.name, xpAwarded: ach.xpReward } })
      }
    } catch {}
  }

  return NextResponse.json({ analysis, cached: false })
}
