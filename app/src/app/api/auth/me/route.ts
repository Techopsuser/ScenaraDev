import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/session'
import { levelProgress } from '@/lib/utils-game'

export async function GET() {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ user: null }, { status: 401 })

  const lp = levelProgress(user.xp)
  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      image: user.image,
      title: user.title,
      company: user.company,
      bio: user.bio,
      plan: user.plan,
      role: user.role,
      xp: user.xp,
      level: user.level,
      streak: user.streak,
      levelProgress: lp,
    },
  })
}
