import { db } from '../src/lib/db'
import { SKILLS_REGISTRY } from '../src/lib/tech-registry'
import { hashPassword } from '../src/lib/auth-utils'

async function main() {
  console.log('🌱 Seeding SCANARA skills (300 across 18 categories)...')

  await db.technology.deleteMany({})
  console.log('  ✓ Cleared old technologies')

  await db.technology.createMany({
    data: SKILLS_REGISTRY.map((t) => ({
      name: t.name,
      slug: t.slug,
      category: t.category,
      icon: t.emoji,
      color: t.color,
      description: t.description,
    })),
  })
  console.log(`  ✓ ${SKILLS_REGISTRY.length} skills seeded`)

  // Demo user
  const existing = await db.user.findFirst({ where: { email: 'demo@scanara.ai' } })
  if (!existing) {
    const oldDemo = await db.user.findFirst({ where: { email: { contains: 'scenaraverse' } } })
    if (oldDemo) {
      await db.user.update({ where: { id: oldDemo.id }, data: { email: 'demo@scanara.ai', name: 'Demo User', title: 'Platform Explorer', company: 'SCANARA' } })
    } else {
      const passwordHash = await hashPassword('demo1234')
      await db.user.create({
        data: { email: 'demo@scanara.ai', name: 'Demo User', passwordHash, title: 'Platform Explorer', company: 'SCANARA', role: 'admin', plan: 'enterprise', xp: 0, level: 1, streak: 0 }
      })
    }
  }
  console.log('  ✓ Demo user: demo@scanara.ai / demo1234')

  console.log('✅ Skills seed complete')
}

main().catch(console.error).finally(() => db.$disconnect())
