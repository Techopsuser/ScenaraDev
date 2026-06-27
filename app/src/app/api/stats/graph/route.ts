import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { TECH_REGISTRY, TECH_CATEGORIES } from '@/lib/tech-registry'

export async function GET() {
  // Nodes = technologies + scenarios + users (the entities in the graph)
  const [techCount, scenarioCount, userCount, solutionCount] = await Promise.all([
    db.technology.count(),
    db.scenario.count(),
    db.user.count(),
    db.solution.count(),
  ])

  // Edges = technology-scenario connections + scenario-solution + scenario-author
  const techEdges = await db.scenario.findMany({
    where: { technologies: { some: {} } },
    select: { _count: { select: { technologies: true } } },
  })
  const techEdgeCount = techEdges.reduce((sum, s) => sum + s._count.technologies, 0)

  return NextResponse.json({
    nodes: techCount + scenarioCount + userCount,
    edges: techEdgeCount + solutionCount + scenarioCount, // tech-links + solution-links + author-links
    clusters: TECH_CATEGORIES.length,
    technologies: techCount,
    scenarios: scenarioCount,
    solutions: solutionCount,
    dailyGrowth: techCount + scenarioCount, // simplified: total new nodes possible today
  })
}
