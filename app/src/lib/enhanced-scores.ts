// Enhanced scenario scoring — Innovation, Feasibility, Market Impact.
// These are computed on-the-fly from scenario content + engagement metrics.
// No schema change required; complements the 6 core DNA scores.

export interface EnhancedScores {
  innovationScore: number
  feasibilityScore: number
  marketImpactScore: number
  technologyMaturityScore: number
}

export function computeEnhancedScores(input: {
  title: string
  summary: string
  content: string
  category: string
  difficulty: string
  views?: number
  upvotes?: number
  solutions?: number
  technologies?: number
}): EnhancedScores {
  const text = (input.title + ' ' + input.summary + ' ' + input.content).toLowerCase()
  const len = input.content.length

  // Innovation: novelty keywords, emerging tech, forward-looking language
  const innovationKeywords = ['novel', 'first', 'new approach', 'innovative', 'breakthrough', 'cutting-edge', 'pioneering', 'unprecedented', 'experimental', 'prototype', 'ai', 'ml', 'quantum', 'edge', 'serverless', 'genai', 'llm', 'agent', 'autonomous']
  const innovationHits = innovationKeywords.filter((k) => text.includes(k)).length
  const innovationScore = Math.max(10, Math.min(99, 35 + innovationHits * 10 + Math.floor(len / 500) + (input.category === 'architecture' || input.category === 'optimization' ? 8 : 0)))

  // Feasibility: practical implementation signals, tested, deployed, measured
  const feasibilityKeywords = ['deployed', 'production', 'tested', 'measured', 'implemented', 'rollout', 'migrated', 'validated', 'benchmark', 'metric', 'result', 'outcome', 'success', 'adopted', 'scaled']
  const feasibilityHits = feasibilityKeywords.filter((k) => text.includes(k)).length
  const feasibilityScore = Math.max(10, Math.min(99, 40 + feasibilityHits * 8 + (input.difficulty === 'beginner' || input.difficulty === 'intermediate' ? 10 : 0) + Math.floor(len / 600)))

  // Market Impact: business value, cost, revenue, users, scale
  const marketKeywords = ['revenue', 'cost', 'users', 'customers', 'business', 'market', 'savings', 'roi', 'growth', 'scale', 'million', 'enterprise', 'fortune', 'impact', 'stakeholder', 'board', 'executive']
  const marketHits = marketKeywords.filter((k) => text.includes(k)).length
  const engagementBoost = Math.min(20, (input.views || 0) / 100 + (input.upvotes || 0) / 5)
  const marketImpactScore = Math.max(10, Math.min(99, 30 + marketHits * 9 + engagementBoost + (input.category === 'optimization' || input.category === 'migration' ? 8 : 0)))

  // Technology Maturity: established vs bleeding-edge tech signals
  const matureTech = ['aws', 'azure', 'gcp', 'kubernetes', 'docker', 'postgres', 'redis', 'nginx', 'linux', 'java', 'python']
  const emergingTech = ['ai', 'ml', 'llm', 'quantum', 'edge', 'wasm', 'blockchain', 'ar', 'vr', 'iot', 'agent', 'genai']
  const matureHits = matureTech.filter((k) => text.includes(k)).length
  const emergingHits = emergingTech.filter((k) => text.includes(k)).length
  const techCount = input.technologies || (matureHits + emergingHits)
  const technologyMaturityScore = Math.max(10, Math.min(99, 50 + matureHits * 6 - emergingHits * 3 + techCount * 2))

  return { innovationScore, feasibilityScore, marketImpactScore, technologyMaturityScore }
}

export const ENHANCED_META = [
  { key: 'innovationScore', label: 'Innovation', color: '#a855f7', icon: '💡' },
  { key: 'feasibilityScore', label: 'Feasibility', color: '#10b981', icon: '✓' },
  { key: 'marketImpactScore', label: 'Market Impact', color: '#f59e0b', icon: '📈' },
  { key: 'technologyMaturityScore', label: 'Tech Maturity', color: '#3b82f6', icon: '⚙' },
] as const
