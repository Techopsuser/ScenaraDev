// Client-safe Scenario DNA computation — no SDK import.
export interface DNAScores {
  riskScore: number
  complexityScore: number
  technologyScore: number
  learningScore: number
  securityScore: number
  aiConfidence: number
}

export function computeDNA(input: {
  title: string
  summary: string
  content: string
  category: string
  difficulty: string
}): DNAScores {
  const text = (input.title + ' ' + input.summary + ' ' + input.content).toLowerCase()
  const len = input.content.length

  const riskKeywords = ['outage', 'breach', 'downtime', 'critical', 'failure', 'incident', 'data loss', 'security', 'attack', 'vulnerability', 'production', 'rollback', 'p0', 'sev1']
  const complexityKeywords = ['microservice', 'distributed', 'kubernetes', 'multi-region', 'sharding', 'consensus', 'raft', 'eventual', 'transaction', 'orchestration', 'mesh']
  const techKeywords = ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform', 'redis', 'kafka', 'postgres', 'nginx', 'lambda', 's3', 'ec2', 'cdn']
  const learningKeywords = ['lesson', 'learned', 'best practice', 'postmortem', 'why', 'root cause', 'how we', 'deep dive', 'explainer', 'guide']
  const securityKeywords = ['rbac', 'encryption', 'tls', 'zero trust', 'firewall', 'waf', 'secret', 'vault', 'audit', 'compliance', 'soc2', 'gdpr']

  const score = (keys: string[], base: number) => {
    const hits = keys.filter((k) => text.includes(k)).length
    return Math.min(100, base + hits * 12 + Math.floor(len / 200))
  }
  const diffBoost = input.difficulty === 'expert' ? 15 : input.difficulty === 'advanced' ? 10 : input.difficulty === 'beginner' ? -10 : 0
  const catBoost = input.category === 'security' || input.category === 'failure' || input.category === 'incident' ? 12 : 0

  const riskScore = Math.max(10, Math.min(99, score(riskKeywords, 25) + catBoost))
  const complexityScore = Math.max(10, Math.min(99, score(complexityKeywords, 20) + diffBoost))
  const technologyScore = Math.max(10, Math.min(99, score(techKeywords, 30)))
  const learningScore = Math.max(10, Math.min(99, score(learningKeywords, 35)))
  const securityScore = Math.max(10, Math.min(99, score(securityKeywords, 20) + (input.category === 'security' ? 18 : 0)))
  const aiConfidence = Math.min(99, 70 + Math.floor(len / 400) + (text.includes('root cause') ? 8 : 0) + (text.includes('lesson') ? 6 : 0))

  return { riskScore, complexityScore, technologyScore, learningScore, securityScore, aiConfidence }
}
