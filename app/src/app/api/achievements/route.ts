import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/session'

export async function GET() {
  const user = await getCurrentUser()
  const achievements = await db.achievement.findMany({ orderBy: { tier: 'asc' } })
  const earned = user
    ? await db.userAchievement.findMany({ where: { userId: user.id }, select: { achievementId: true, earnedAt: true } })
    : []
  const earnedMap = new Map(earned.map((e) => [e.achievementId, e.earnedAt]))
  const withStatus = achievements.map((a) => ({ ...a, earnedAt: earnedMap.get(a.id) || null }))
  return NextResponse.json({ achievements: withStatus })
}
