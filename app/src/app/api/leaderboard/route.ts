import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  const users = await db.user.findMany({
    orderBy: { xp: 'desc' },
    take: 50,
    select: { id: true, name: true, title: true, company: true, image: true, xp: true, level: true, streak: true },
  })
  const ranked = users.map((u, i) => ({ ...u, rank: i + 1 }))
  return NextResponse.json({ leaderboard: ranked })
}
