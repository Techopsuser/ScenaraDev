import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/session'
import { generateScenario } from '@/lib/ai'
import { db } from '@/lib/db'

export async function POST(req: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const { stack, industry, companySize, challenge, publish } = body
  const scenario = await generateScenario({ stack, industry, companySize, challenge })

  if (publish) {
    // resolve tech slugs
    const slugMap = (await db.technology.findMany()).map((t) => ({ slug: t.slug, id: t.id, name: t.name }))
    const techSlugs: string[] = []
    for (const name of scenario.technologies || []) {
      const lower = name.toLowerCase()
      const match = slugMap.find((t) => t.name.toLowerCase() === lower || t.slug.includes(lower.split(/[^a-z]/)[0]))
      if (match) techSlugs.push(match.slug)
    }
    const created = await db.scenario.create({
      data: {
        title: scenario.title,
        summary: scenario.summary,
        content: scenario.content,
        category: scenario.category,
        difficulty: scenario.difficulty,
        industry,
        companySize,
        authorId: user.id,
        technologies: { connect: techSlugs.map((s) => ({ slug: s })) },
      },
    })
    return NextResponse.json({ scenario, publishedId: created.id })
  }

  return NextResponse.json({ scenario })
}
