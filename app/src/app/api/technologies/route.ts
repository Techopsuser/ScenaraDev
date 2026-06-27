import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  const techs = await db.technology.findMany({
    orderBy: { popularity: 'desc' },
    include: { _count: { select: { scenarios: true } } },
  })
  return NextResponse.json({ technologies: techs })
}
