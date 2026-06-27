import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Find scenarios related to this one via shared technologies + same category.
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const scenario = await db.scenario.findUnique({
    where: { id },
    select: { category: true, technologies: { select: { slug: true } } },
  })
  if (!scenario) return NextResponse.json({ related: [] })

  const techSlugs = scenario.technologies.map((t) => t.slug)

  // Find scenarios that share at least one technology, or share the category, excluding self.
  const related = await db.scenario.findMany({
    where: {
      id: { not: id },
      OR: [
        ...(techSlugs.length ? [{ technologies: { some: { slug: { in: techSlugs } } } }] : []),
        { category: scenario.category },
      ],
    },
    orderBy: { upvotes: 'desc' },
    take: 5,
    select: {
      id: true,
      title: true,
      summary: true,
      category: true,
      difficulty: true,
      upvotes: true,
      views: true,
      createdAt: true,
      riskScore: true,
      technologies: { select: { slug: true, name: true, color: true } },
      author: { select: { name: true, image: true, level: true } },
    },
  })

  return NextResponse.json({ related })
}
