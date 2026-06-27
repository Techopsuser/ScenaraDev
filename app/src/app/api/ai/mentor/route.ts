import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/session'
import { mentorPlan } from '@/lib/ai'
import { db } from '@/lib/db'

export async function POST(req: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { goal, level } = await req.json()
  const plan = await mentorPlan(goal || 'Master cloud architecture', level || 'beginner')

  // persist mentorship
  const mentorship = await db.mentorship.create({
    data: {
      userId: user.id,
      goal: goal || 'Master cloud architecture',
      level: 1,
      progress: 0,
      plan: JSON.stringify(plan),
    },
  })

  // award achievement
  try {
    const ach = await db.achievement.findUnique({ where: { slug: 'mentor-seek' } })
    if (ach) await db.userAchievement.create({ data: { userId: user.id, achievementId: ach.id } }).catch(() => {})
  } catch {}

  return NextResponse.json({ plan, mentorship })
}
