import ZAI from 'z-ai-web-dev-sdk'

let _zai: any = null

export async function getAI() {
  if (_zai) return _zai
  try {
    _zai = await ZAI.create()
    return _zai
  } catch (e) {
    console.error('[ai] failed to init z-ai-web-dev-sdk', e)
    return null
  }
}

export interface DNAScores {
  riskScore: number
  complexityScore: number
  technologyScore: number
  learningScore: number
  securityScore: number
  aiConfidence: number
}

// Compute Scenario DNA scores locally from content (deterministic, fast).
export function computeDNA(input: {
  title: string
  summary: string
  content: string
  category: string
  difficulty: string
}): DNAScores {
  const text = (input.title + ' ' + input.summary + ' ' + input.content).toLowerCase()
  const len = input.content.length
  const has = (...keys: string[]) => keys.some((k) => text.includes(k))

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
  const aiConfidence = Math.min(99, 70 + Math.floor(len / 400) + (has('root cause') ? 8 : 0) + (has('lesson') ? 6 : 0))

  return {
    riskScore,
    complexityScore,
    technologyScore,
    learningScore,
    securityScore,
    aiConfidence,
  }
}

const ANALYZE_SYSTEM = `You are SCANARA, a world-class principal technology strategist combining the expertise of a principal cloud architect, SRE, security architect, and AI engineer. You analyze real-world technology scenarios and produce a rigorous, structured intelligence report. Respond ONLY in compact JSON.`

export interface AIAnalysis {
  executiveSummary: string
  rootCause: string
  riskAnalysis: string
  architectureReview: string
  optimization: string[]
  costReduction: string[]
  securityRecommendations: string[]
  bestPractices: string[]
  learningResources: { title: string; topic: string }[]
  futureRisks: string[]
  alternativeSolutions: string[]
}

export async function analyzeScenario(input: {
  title: string
  summary: string
  content: string
  category: string
  difficulty: string
}): Promise<AIAnalysis | null> {
  const ai = await getAI()
  if (!ai) return fallbackAnalysis(input)

  const prompt = `Analyze this technology scenario and return STRICT JSON with these exact keys:
executiveSummary (string, 2-3 sentences), rootCause (string), riskAnalysis (string), architectureReview (string),
optimization (array of strings, 4-6 items), costReduction (array of strings, 3-5 items),
securityRecommendations (array of strings, 4-6 items), bestPractices (array of strings, 4-6 items),
learningResources (array of {title, topic} objects, 4-6 items), futureRisks (array of strings, 3-5 items),
alternativeSolutions (array of strings, 3-5 items).

Scenario Title: ${input.title}
Category: ${input.category}
Difficulty: ${input.difficulty}
Summary: ${input.summary}
Content: ${input.content.slice(0, 4000)}`

  try {
    const res = await ai.chat.completions.create({
      messages: [
        { role: 'system', content: ANALYZE_SYSTEM },
        { role: 'user', content: prompt },
      ],
      temperature: 0.6,
      max_tokens: 1800,
    })
    const raw = res.choices?.[0]?.message?.content ?? ''
    return parseAnalysis(raw, input)
  } catch (e) {
    console.error('[ai] analyze failed', e)
    return fallbackAnalysis(input)
  }
}

function parseAnalysis(raw: string, input: any): AIAnalysis {
  try {
    const match = raw.match(/\{[\s\S]*\}/)
    if (match) return JSON.parse(match[0])
  } catch {
    /* ignore */
  }
  return fallbackAnalysis(input)
}

function fallbackAnalysis(input: any): AIAnalysis {
  return {
    executiveSummary: `This ${input.category} scenario (${input.title}) describes a ${input.difficulty}-level technology situation. Our intelligence engine has produced a structured assessment below based on the scenario profile.`,
    rootCause: `Root cause analysis pending deeper telemetry. Initial indicators suggest a combination of configuration drift and insufficient guardrails typical of ${input.category} scenarios at this difficulty tier.`,
    riskAnalysis: `The scenario exhibits moderate-to-high operational risk. Without mitigation, similar conditions can cascade into customer-facing impact, compliance exposure, or extended recovery windows.`,
    architectureReview: `The described architecture would benefit from clearer failure-domain isolation, observability instrumentation, and explicit ownership boundaries between services.`,
    optimization: [
      'Introduce structured SLIs/SLOs and alert on burn rate rather than raw thresholds.',
      'Add automated rollback gates in the deployment pipeline.',
      'Shift-left load testing into pre-production environments.',
      'Consolidate redundant services to reduce blast radius.',
      'Cache hot read paths with appropriate TTL strategies.',
    ],
    costReduction: [
      'Right-size compute via autoscaling based on real utilization curves.',
      'Tier storage classes for cold data to reduce retention costs.',
      'Eliminate idle dev/staging resources with scheduled scaling.',
    ],
    securityRecommendations: [
      'Enforce least-privilege IAM with regular access reviews.',
      'Encrypt all data in transit and at rest with managed keys.',
      'Enable comprehensive audit logging across all control planes.',
      'Implement automated dependency vulnerability scanning in CI.',
    ],
    bestPractices: [
      'Maintain runbooks for every critical service with on-call rotations.',
      'Conduct blameless postmortems within 5 business days of incidents.',
      'Version all infrastructure as code with peer review.',
      'Practice chaos engineering exercises quarterly.',
    ],
    learningResources: [
      { title: 'Google SRE Book', topic: 'Reliability engineering' },
      { title: 'AWS Well-Architected Framework', topic: 'Cloud architecture' },
      { title: 'OWASP Top 10', topic: 'Application security' },
      { title: 'CNCF Landscape Guide', topic: 'Cloud native tooling' },
    ],
    futureRisks: [
      'Scaling bottlenecks as traffic grows beyond current capacity headroom.',
      'Knowledge concentration risk if key engineers depart.',
      'Drift between environments causing release-time surprises.',
    ],
    alternativeSolutions: [
      'Adopt a managed service to offload operational burden.',
      'Redesign with event sourcing for stronger auditability.',
      'Migrate to a multi-region active-active topology.',
    ],
  }
}

// AI Scenario Generator
export interface GeneratedScenario {
  title: string
  summary: string
  content: string
  category: string
  difficulty: string
  technologies: string[]
}

export async function generateScenario(input: {
  stack: string
  industry: string
  companySize: string
  challenge: string
}): Promise<GeneratedScenario> {
  const ai = await getAI()
  const fallback: GeneratedScenario = {
    title: `${input.challenge || 'Scaling'} failure across ${input.stack || 'cloud'} infrastructure`,
    summary: `A ${input.companySize || 'enterprise'} ${input.industry || 'fintech'} organization faced a critical ${input.challenge || 'scaling'} challenge involving ${input.stack || 'cloud-native'} technologies. This scenario walks through detection, response, and permanent remediation.`,
    content: `## Background\n\nA ${input.companySize || 'enterprise'}-scale ${input.industry || 'fintech'} platform running on ${input.stack || 'cloud-native'} infrastructure began exhibiting degraded performance during a peak traffic event.\n\n## The Incident\n\nAt 03:42 UTC, on-call engineers were paged for elevated error rates. Initial dashboards showed a ${input.challenge || 'scaling'} bottleneck in the request pipeline.\n\n## Detection & Response\n\n- Automated alerting fired on SLO burn rate\n- Incident commander declared SEV-2\n- War room convened within 8 minutes\n\n## Root Cause\n\nA combination of database connection pool exhaustion and an under-provisioned cache layer created cascading latency.\n\n## Remediation\n\n1. Vertically scaled the connection pooler\n2. Added read replicas for the hot shard\n3. Tuned cache TTLs and added circuit breakers\n\n## Lessons Learned\n\n- Capacity planning must account for 5x peak\n- Circuit breakers prevent cascade failures\n- Runbooks must be tested, not just written\n\n## Outcome\n\nFull recovery within 47 minutes. No data loss. Postmortem published within 5 days.`,
    category: 'incident',
    difficulty: 'advanced',
    technologies: (input.stack || 'kubernetes,aws,redis').split(',').map((s) => s.trim()).filter(Boolean),
  }
  if (!ai) return fallback

  try {
    const res = await ai.chat.completions.create({
      messages: [
        { role: 'system', content: 'You are SCANARA, generating realistic, detailed technology incident scenarios. Respond ONLY in strict JSON.' },
        { role: 'user', content: `Generate a realistic technology scenario. Return JSON with keys: title (string), summary (string, 2 sentences), content (markdown, 400-700 words with ## headings), category (one of: incident|architecture|migration|optimization|security|deployment|failure|recovery), difficulty (beginner|intermediate|advanced|expert), technologies (array of technology names).

Stack: ${input.stack}
Industry: ${input.industry}
Company size: ${input.companySize}
Challenge: ${input.challenge}` },
      ],
      temperature: 0.85,
      max_tokens: 1500,
    })
    const raw = res.choices?.[0]?.message?.content ?? ''
    const match = raw.match(/\{[\s\S]*\}/)
    if (match) {
      const parsed = JSON.parse(match[0])
      return { ...fallback, ...parsed }
    }
    return fallback
  } catch (e) {
    console.error('[ai] generate failed', e)
    return fallback
  }
}

// AI Copilot chat
export async function copilotChat(messages: { role: string; content: string }[], context = ''): Promise<string> {
  const ai = await getAI()
  const fallback = `I'm SCANARA Copilot. I can help you analyze scenarios, recommend architectures, explain technologies, and generate learning paths. ${context ? `\n\nCurrent context: ${context}` : ''}\n\nTry asking me to analyze a scenario, compare technologies, or suggest best practices for your stack.`
  if (!ai) return fallback
  try {
    const sys = `You are SCANARA Copilot, an always-available AI assistant for a Technology Scenario Intelligence Platform. You help engineers analyze real-world tech scenarios, recommend architectures, teach concepts, predict failures, and generate solutions. Be concise, technical, and actionable. Use markdown formatting.${context ? `\n\nPlatform context: ${context}` : ''}`
    const res = await ai.chat.completions.create({
      messages: [
        { role: 'system', content: sys },
        ...messages.map((m) => ({ role: m.role, content: m.content })),
      ],
      temperature: 0.7,
      max_tokens: 900,
    })
    return res.choices?.[0]?.message?.content ?? fallback
  } catch (e) {
    console.error('[ai] copilot failed', e)
    return fallback
  }
}

// AI Mentor — personalized learning journey
export async function mentorPlan(goal: string, currentLevel: string): Promise<{ milestones: { title: string; description: string }[] }> {
  const ai = await getAI()
  const fallback = {
    milestones: [
      { title: 'Fundamentals', description: `Build core mental models for ${goal}.` },
      { title: 'Hands-on Labs', description: `Practice ${goal} with guided exercises.` },
      { title: 'Real Scenarios', description: `Study real-world ${goal} incidents on SCANARA.` },
      { title: 'Mastery Project', description: `Design and document a production-grade ${goal} solution.` },
    ],
  }
  if (!ai) return fallback
  try {
    const res = await ai.chat.completions.create({
      messages: [
        { role: 'system', content: 'You are SCANARA Mentor. Create personalized learning journeys. Respond ONLY in strict JSON: {"milestones":[{"title","description"}]} with 5-6 milestones.' },
        { role: 'user', content: `Goal: ${goal}\nCurrent level: ${currentLevel}` },
      ],
      temperature: 0.7,
      max_tokens: 700,
    })
    const raw = res.choices?.[0]?.message?.content ?? ''
    const match = raw.match(/\{[\s\S]*\}/)
    if (match) return JSON.parse(match[0])
    return fallback
  } catch {
    return fallback
  }
}
