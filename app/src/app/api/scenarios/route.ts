import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/session'
import { computeDNA } from '@/lib/ai'
import { levelFromXp } from '@/lib/utils-game'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q') || ''
  const category = searchParams.get('category') || ''
  const difficulty = searchParams.get('difficulty') || ''
  const tech = searchParams.get('tech') || ''
  const sort = searchParams.get('sort') || 'recent'
  const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 50)

  const where: any = {}
  if (q) where.title = { contains: q }
  if (category && category !== 'all') where.category = category
  if (difficulty && difficulty !== 'all') where.difficulty = difficulty
  if (tech) where.technologies = { some: { slug: tech } }

  let orderBy: any = { createdAt: 'desc' }
  if (sort === 'views') orderBy = { views: 'desc' }
  if (sort === 'upvotes') orderBy = { upvotes: 'desc' }

  const scenarios = await db.scenario.findMany({
    where,
    orderBy,
    take: limit,
    include: {
      author: { select: { id: true, name: true, image: true, title: true, level: true } },
      technologies: true,
      _count: { select: { solutions: true, comments: true } },
    },
  })

  return NextResponse.json({ scenarios })
}

export async function POST(req: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const { title, summary, content, category, difficulty, industry, companySize, region, tags, technologies, attachments } = body

  if (!title?.trim() || !summary?.trim() || !content?.trim()) {
    return NextResponse.json({ error: 'Title, summary and content are required' }, { status: 400 })
  }

  const dna = computeDNA({ title, summary, content, category: category || 'incident', difficulty: difficulty || 'intermediate' })

  // resolve tech slugs
  let techConnect: any[] = []
  if (Array.isArray(technologies) && technologies.length) {
    const found = await db.technology.findMany({ where: { slug: { in: technologies } } })
    techConnect = found.map((t) => ({ id: t.id }))
  }

  const scenario = await db.scenario.create({
    data: {
      title: title.trim(),
      summary: summary.trim(),
      content,
      category: category || 'incident',
      difficulty: difficulty || 'intermediate',
      industry: industry || null,
      companySize: companySize || null,
      region: region || null,
      tags: tags || '',
      attachments: JSON.stringify(attachments || []),
      authorId: user.id,
      riskScore: dna.riskScore,
      complexityScore: dna.complexityScore,
      technologyScore: dna.technologyScore,
      learningScore: dna.learningScore,
      securityScore: dna.securityScore,
      aiConfidence: dna.aiConfidence,
      technologies: { connect: techConnect },
    },
    include: { technologies: true, author: { select: { name: true, image: true, title: true, level: true } } },
  })

  // award XP
  const newXp = user.xp + 100
  await db.user.update({ where: { id: user.id }, data: { xp: newXp, level: levelFromXp(newXp) } })
  await db.activity.create({ data: { userId: user.id, type: 'scenario_posted', detail: title, xpAwarded: 100 } })

  // award achievements
  await awardAchievement(user.id, 'first-scenario')
  const count = await db.scenario.count({ where: { authorId: user.id } })
  if (count >= 3) await awardAchievement(user.id, 'scenario-streak-3')
  if (count >= 10) await awardAchievement(user.id, 'scenario-streak-10')

  return NextResponse.json({ scenario })
}

async function awardAchievement(userId: string, slug: string) {
  const ach = await db.achievement.findUnique({ where: { slug } })
  if (!ach) return
  try {
    await db.userAchievement.create({ data: { userId, achievementId: ach.id } })
    await db.user.update({ where: { id: userId }, data: { xp: { increment: ach.xpReward } } })
    await db.activity.create({ data: { userId, type: 'achievement', detail: ach.name, xpAwarded: ach.xpReward } })
  } catch {
    // already earned
  }
}
