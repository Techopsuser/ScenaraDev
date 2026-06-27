import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const tech = await db.technology.findUnique({ where: { slug } })
  if (!tech) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const scenarios = await db.scenario.findMany({
    where: { technologies: { some: { slug } } },
    orderBy: { upvotes: 'desc' },
    take: 30,
    include: {
      author: { select: { name: true, image: true, title: true, level: true } },
      _count: { select: { solutions: true } },
    },
  })
  return NextResponse.json({ tech, scenarios })
}
