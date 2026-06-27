import { db } from '../src/lib/db'
import { TECH_REGISTRY } from '../src/lib/tech-registry'
import { hashPassword } from '../src/lib/auth-utils'

const ACHIEVEMENTS = [
  { slug: 'first-scenario', name: 'First Light', description: 'Published your first scenario', icon: 'sparkles', xpReward: 100, tier: 'bronze' },
  { slug: 'first-solution', name: 'Problem Solver', description: 'Posted your first solution', icon: 'lightbulb', xpReward: 80, tier: 'bronze' },
  { slug: 'scenario-streak-3', name: 'On a Roll', description: 'Published 3 scenarios', icon: 'flame', xpReward: 150, tier: 'silver' },
  { slug: 'scenario-streak-10', name: 'Prolific', description: 'Published 10 scenarios', icon: 'trophy', xpReward: 400, tier: 'gold' },
  { slug: 'first-vote', name: 'Voice Heard', description: 'Cast your first vote', icon: 'thumbs-up', xpReward: 20, tier: 'bronze' },
  { slug: 'accepted-solution', name: 'Trusted Expert', description: 'Had a solution accepted', icon: 'badge-check', xpReward: 250, tier: 'gold' },
  { slug: 'level-5', name: 'Rising Star', description: 'Reached level 5', icon: 'trending-up', xpReward: 200, tier: 'silver' },
  { slug: 'level-10', name: 'Veteran', description: 'Reached level 10', icon: 'medal', xpReward: 500, tier: 'platinum' },
  { slug: 'ai-analyst', name: 'AI Analyst', description: 'Ran your first AI scenario analysis', icon: 'bot', xpReward: 120, tier: 'silver' },
  { slug: 'mentor-seek', name: 'Lifelong Learner', description: 'Started an AI mentor journey', icon: 'graduation-cap', xpReward: 100, tier: 'silver' },
  { slug: 'knowledge-explorer', name: 'Knowledge Explorer', description: 'Explored the Technology Universe', icon: 'compass', xpReward: 60, tier: 'bronze' },
  { slug: 'marketplace-purchase', name: 'Investor', description: 'Purchased a marketplace item', icon: 'shopping-bag', xpReward: 50, tier: 'bronze' },
]

const SAMPLE_SCENARIOS = [
  {
    title: 'Cascading Kubernetes API Server Failure During Peak Black Friday Traffic',
    summary: 'A misconfigured mutating webhook caused API server latency to spike to 30s, cascading into a platform-wide outage during the biggest shopping day of the year.',
    content: `## Background\n\nOur e-commerce platform runs 340 microservices on a 12-cluster EKS footprint handling Black Friday traffic that peaks at 18x baseline.\n\n## The Incident\n\nAt 02:14 UTC on Black Friday, PagerDuty lit up. The Kubernetes API server response time on our primary cluster climbed from 80ms to 28s over 90 seconds. Pods stopped being schedulable, health checks failed, and the ingress layer began shedding 60% of traffic.\n\n## Detection\n\n- Golden-signal alerts on API latency fired at 02:14:30\n- SLO burn rate crossed 14x within 3 minutes\n- Incident commander declared SEV-1 at 02:18\n\n## Root Cause\n\nA newly-deployed mutating admission webhook from our security team ran a synchronous image vulnerability scan against a remote registry. Under peak load, the registry rate-limited us, and the webhook's 30s timeout blocked every API write — including pod heartbeats.\n\n## Remediation\n\n1. Immediately scaled webhook failurePolicy to Ignore via emergency kubectl\n2. Quarantined the offending webhook to a single validation namespace\n3. Implemented webhook result caching with 5-minute TTL\n4. Added webhook latency SLOs and circuit breakers\n\n## Lessons Learned\n\n- Mutating webhooks are critical infrastructure, not application code\n- Every webhook needs a timeout budget and a fallback policy\n- Load test admission controllers at 10x production traffic before rollout\n\n## Outcome\n\nFull recovery in 23 minutes. Estimated revenue impact: $2.1M. Postmortem published within 48 hours and shared industry-wide.`,
    category: 'failure',
    difficulty: 'expert',
    industry: 'ecommerce',
    companySize: 'enterprise',
    region: 'north-america',
    tags: 'kubernetes,eks,admission-webhook,black-friday,outage',
    technologies: ['kubernetes', 'amazonaws', 'prometheus', 'grafana'],
    risk: 96, complexity: 88, tech: 92, learning: 95, security: 60, confidence: 94,
  },
  {
    title: 'Zero-Trust Migration: Replacing VPN with SPIFFE Identity Across 800 Services',
    summary: 'How we replaced a legacy IPsec VPN mesh with SPIFFE/SPIRE workload identity, eliminating lateral movement risk while keeping developer velocity.',
    content: `## Background\n\nA Fortune 500 fintech operated a flat network reachable via site-to-site VPN. After a near-miss security incident, the board mandated zero-trust within 18 months across 800 services.\n\n## The Challenge\n\n- 800 services across 6 data centers and 3 clouds\n- Legacy mutual TLS managed by hand-rotated certs\n- Compliance: PCI-DSS, SOC2, and internal regulator audits\n\n## Architecture\n\nWe standardized on **SPIFFE** (Secure Production Identity Framework for Everyone) with **SPIRE** as the control plane:\n\n- Each workload receives a SPIFFE ID (e.g. spiffe://fintech/payments/processor-v3)\n- SPIRE agents attest workloads via node + workload selectors\n- Short-lived (1h) SVIDs eliminate cert rotation pain\n- mTLS enforced at the sidecar via Envoy\n\n## Migration Strategy\n\n1. **Discover**: Built an asset graph of all service-to-service dependencies\n2. **Shadow**: Deployed SPIRE in shadow mode — issued SVIDs without enforcing\n3. **Strangle**: Migrated services leaf-in, validating each hop\n4. **Enforce**: Flipped to deny-by-default with audit exceptions\n\n## Results\n\n- 100% of production traffic mTLS-authenticated in 14 months\n- Mean lateral movement time (red team) dropped from 8 min → undetectable\n- Cert-related incidents: 142/year → 0\n- Developer velocity: unchanged (identity is transparent)\n\n## Lessons\n\n- Identity is the new perimeter — invest in attestation, not network rules\n- Shadow mode is non-negotiable for zero-trust rollouts\n- Treat your SPIRE cluster as tier-0 critical infrastructure`,
    category: 'migration',
    difficulty: 'expert',
    industry: 'fintech',
    companySize: 'enterprise',
    region: 'global',
    tags: 'zero-trust,spiffe,spire,mtls,security,migration',
    technologies: ['kubernetes', 'hashicorp', 'cloudflare', 'prometheus'],
    risk: 70, complexity: 95, tech: 90, learning: 98, security: 96, confidence: 92,
  },
  {
    title: 'Training a 70B Parameter LLM on Spot Instances for 1/8th the Cost',
    summary: 'A blueprint for distributed LLM training across preemptible GPUs with checkpointing that survives 40% instance churn.',
    content: `## Background\n\nTraining our domain-specific 70B model on on-demand H100s would have cost $1.4M. By using spot capacity we cut that to $175K — but at the cost of frequent preemption.\n\n## The Challenge\n\n- 40% of our 256-GPU spot fleet was preempted daily\n- Naive checkpointing cost us 2+ hours of progress per interruption\n- Training stability across preemption boundaries\n\n## Architecture\n\n- **Orchestrator**: Ray + a custom preemption-aware scheduler\n- **Checkpointing**: Asynchronous to object storage every 90s, layered (optimizer state, weights, RNG) so we restore only what changed\n- **Topology**: 8-way tensor parallel + 32-way data parallel with NCCL\n- **Recovery**: On preemption, the scheduler pulls a replacement node and resumes from the latest shard\n\n## Key Optimizations\n\n1. **Fused checkpointing** — write optimizer state in a single streaming pass\n2. **NCCL async barrier** — overlap allreduce with checkpoint I/O\n3. **Spot fleet diversification** — 3 clouds, 4 regions, multiple AZs\n4. **Predictive bidding** — trained a model to predict preemption probability and migrate proactively\n\n## Results\n\n- Effective GPU utilization: 91% (vs 47% with naive spot)\n- End-to-end training time: 18 days (on-demand would have been 14)\n- Total cost: $175K — 12.5% of on-demand pricing\n- Zero training divergence incidents\n\n## Lessons\n\n- Checkpoint frequency must match your preemption rate\n- Spot diversification beats spot optimization\n- The savings fund the engineering 10x over`,
    category: 'optimization',
    difficulty: 'expert',
    industry: 'ai',
    companySize: 'enterprise',
    region: 'global',
    tags: 'llm,training,spot,gpu,ray,cost-optimization',
    technologies: ['pytorch', 'amazonaws', 'googlecloud', 'kubernetes'],
    risk: 65, complexity: 92, tech: 95, learning: 94, security: 40, confidence: 90,
  },
  {
    title: 'Postgres Connection Pool Exhaustion Took Down Checkout for 11 Minutes',
    summary: 'A regression in our connection pooling config combined with a slow query turned a 99.99% service into a 404 wall during checkout.',
    content: `## The Incident\n\nAt 19:32 UTC, checkout success rate dropped from 99.97% to 0%. The culprit: PgBouncer pool size had been silently reduced from 200 to 25 by a config-management change, and a new N+1 query amplification made each checkout grab 14 connections.\n\n## Detection\n\n- Checkout error SLO breached in 90 seconds\n- PgBouncer wait queue depth alert fired\n- DB CPU flat at 22% (the bottleneck was pool, not compute)\n\n## Root Cause\n\n1. A Terraform PR set \`pool_size = 25\` (intended for a read replica) and applied to the primary\n2. A new ORM upgrade silently changed eager loading to lazy, causing N+1 on cart items\n3. The two changes shipped within the same hour\n\n## Remediation\n\n- Rolled back the PgBouncer config immediately\n- Added a guardrail test that fails CI if pool size < 100\n- Enabled query count assertions in the checkout integration test\n- Added a circuit breaker that returns 503 fast when the pool is saturated\n\n## Lessons\n\n- Connection pools are a load-bearing config — treat them like tier-0\n- N+1 detection belongs in CI, not production\n- Ship config and code changes in separate deploys`,
    category: 'incident',
    difficulty: 'intermediate',
    industry: 'ecommerce',
    companySize: 'smb',
    region: 'europe',
    tags: 'postgres,pgbouncer,connection-pool,n-plus-1,checkout',
    technologies: ['postgresql', 'redis', 'nginx'],
    risk: 82, complexity: 60, tech: 78, learning: 88, security: 35, confidence: 91,
  },
  {
    title: 'Migrating a Monolith to Event-Driven Architecture Without a Big Bang',
    summary: 'A 14-month strangler-fig migration from a 2M-line Rails monolith to an event-sourced services architecture, one bounded context at a time.',
    content: `## Background\n\nOur 9-year-old Rails monolith powered a SaaS used by 40K businesses. Deploy times hit 22 minutes, and every team touched the same 14 tables.\n\n## The Strategy\n\nWe used the **strangler fig** pattern: extract one bounded context at a time behind an event bus, leaving the monolith as the system of record until each new service proved itself.\n\n## Architecture\n\n- **Event bus**: Kafka with schema registry (Avro)\n- **Anti-corruption layer**: A thin adapter that translated monolith DB writes into domain events\n- **Dual-write phase**: New service consumed events and wrote its own projection; reconciliation jobs verified parity\n- **Cutover**: Reads flipped to the new service once parity held for 14 days\n\n## What We Extracted\n\n1. **Billing** (4 months) — cleanest boundary, highest business value\n2. **Notifications** (2 months) — fan-out only, low risk\n3. **Identity & access** (6 months) — security-critical, lots of edge cases\n4. **Catalog** (2 months) — read-heavy, cache-friendly\n\n## Results\n\n- Deploy time for extracted services: 22 min → 90 sec\n- Team autonomy: 4 → 11 independently-shipping teams\n- Monolith LOC: 2.1M → 1.3M\n- Incident rate: down 38% (smaller blast radius)\n\n## Lessons\n\n- Never extract without an event contract\n- Reconciliation is what makes dual-writes safe\n- Start with the boundary the business cares about most`,
    category: 'architecture',
    difficulty: 'advanced',
    industry: 'saas',
    companySize: 'enterprise',
    region: 'north-america',
    tags: 'monolith,microservices,event-driven,strangler,kafka,ddd',
    technologies: ['apachekafka', 'postgresql', 'redis', 'kubernetes'],
    risk: 70, complexity: 85, tech: 88, learning: 96, security: 50, confidence: 89,
  },
  {
    title: 'A Misconfigured S3 Bucket Leaked 2.3M Customer Records',
    summary: 'A CORS misconfiguration combined with an over-broad IAM policy exposed PII. Here is the detection, forensics, and 30-day hardening sprint.',
    content: `## The Incident\n\nA security researcher disclosed via HackerOne that an S3 bucket serving user avatars also listed every other object in the bucket — including a backup folder with 2.3M records.\n\n## Root Cause\n\n1. The bucket policy granted \`s3:GetObject\` to \`*\` for the avatar prefix — necessary for public avatars\n2. The policy was written with a wildcard that matched \`backup/*\` too\n3. CORS was permissive, enabling browser-based enumeration\n\n## Detection\n\n- External researcher report (we had missed it internally)\n- CloudTrail showed unauthorized ListBucket calls from 14 countries over 9 days\n- Macie had flagged the bucket 6 days earlier but the alert was routed to a deprecated channel\n\n## Response\n\n- **Hour 0–1**: Scoped the exposure, confirmed no financial data was accessed\n- **Hour 1–4**: Locked down the bucket, rotated all access keys, notified legal\n- **Hour 4–24**: Began customer notification (regulator-mandated 72h window)\n- **Day 2–30**: Hardening sprint — see below\n\n## 30-Day Hardening\n\n1. Replaced public buckets with signed-URL CDN distribution\n2. Implemented SCPs denying \`*\` principals on any bucket with PII tags\n3. Enabled Macie + GuardDuty with Slack escalation to a live channel\n4. Quarterly IAM policy linting in CI with policy simulation tests\n\n## Lessons\n\n- Public buckets are a smell — signed URLs are the default\n- Alerts without owners are noise\n- Treat security researcher reports as gold; bounty them generously`,
    category: 'security',
    difficulty: 'advanced',
    industry: 'healthtech',
    companySize: 'enterprise',
    region: 'global',
    tags: 's3,data-leak,iam,cors,security,incident-response',
    technologies: ['amazonaws', 'cloudflare', 'snyk'],
    risk: 98, complexity: 55, tech: 70, learning: 93, security: 99, confidence: 95,
  },
  {
    title: 'Cutting Cloud Spend 41% With Automated Right-Sizing',
    summary: 'A FinOps program that combined utilization analytics, commitment planning, and automated rightsizing to remove $4.2M/year in waste.',
    content: `## Background\n\nA multi-cloud SaaS saw AWS spend balloon to $10.3M/year with no proportional revenue growth. The board demanded a 35% reduction.\n\n## The Program\n\nWe stood up a FinOps practice with three pillars:\n\n### 1. Visibility\n- Unified cost analytics across AWS + GCP + Azure\n- Per-team chargeback with cost dashboards\n- Anomaly detection on daily spend\n\n### 2. Right-Sizing (Automated)\n- Built a recommendation engine using 30-day CPU/memory/network traces\n- Auto-applied rightsizing for non-prod (devs got a 48h rollback window)\n- Production changes required a PR with capacity justification\n\n### 3. Commitment Strategy\n- Trained a usage-forecast model on 24 months of data\n- Bought 3-year RIs/Savings Plans for steady baseline, 1-year for variable\n- Layered spot for stateless workloads\n\n## Results\n\n- **Compute**: -47% (rightsizing + commitments + spot)\n- **Storage**: -38% (lifecycle policies, snapshot cleanup)\n- **Network**: -29% (CDN tuning, cross-AZ reduction)\n- **Total**: $4.2M/year saved (41%)\n\n## Lessons\n\n- Right-sizing without telemetry is guessing\n- Commitments are a portfolio — diversify by duration and flexibility\n- FinOps is a team sport; chargeback creates accountability`,
    category: 'optimization',
    difficulty: 'advanced',
    industry: 'saas',
    companySize: 'enterprise',
    region: 'global',
    tags: 'finops,cost-optimization,rightsizing,aws,cloud-spend',
    technologies: ['amazonaws', 'googlecloud', 'kubernetes', 'prometheus'],
    risk: 40, complexity: 72, tech: 80, learning: 90, security: 30, confidence: 92,
  },
  {
    title: 'Blue-Green Deployments on ECS: Zero-Downtime at 50K RPS',
    summary: 'How we achieved zero-downtime deployments on ECS Fargate with blue-green routing, automated rollback, and progressive traffic shifting.',
    content: `## Background\n\nOur payment service handles 50K RPS with a 4-minute deploy. Downtime during deploys was eating 0.3% of monthly SLO budget per release.\n\n## The Architecture\n\n- **ECS Fargate** with two target groups (blue + green)\n- **ALB weighted routing** for traffic shifting\n- **Lambda-based deploy orchestrator** driving the shift in 10% increments\n- **Automated rollback** on golden-signal regression (latency p99, error rate)\n\n## The Deploy Flow\n\n1. Provision green target group, drain to 0% traffic\n2. Deploy new task definition to green, wait for healthy\n3. Shift 10% → 25% → 50% → 100% with 2-min soak at each step\n4. Monitor golden signals; auto-rollback if any breaches threshold\n5. Drain blue after 15-min stability window\n\n## Why It Works\n\n- **Soaks catch regressions** before they hit all users\n- **Rollback is automated** — no human in the critical path\n- **Database migrations are backward-compatible** by contract\n\n## Results\n\n- 142 deploys in the last quarter with zero customer-visible downtime\n- Mean deploy-to-rollback: 38 seconds\n- SLO budget consumption from deploys: 0%\n\n## Lessons\n\n- Zero-downtime is a property of the deploy system, not the app\n- Automated rollback beats manual bravery\n- Backward-compatible migrations are the price of admission`,
    category: 'deployment',
    difficulty: 'intermediate',
    industry: 'fintech',
    companySize: 'smb',
    region: 'north-america',
    tags: 'ecs,fargate,blue-green,zero-downtime,deployments',
    technologies: ['amazonaws', 'docker', 'prometheus'],
    risk: 55, complexity: 68, tech: 82, learning: 85, security: 45, confidence: 90,
  },
]

async function main() {
  console.log('🌱 Seeding SCANARA...')

  // Achievements
  for (const a of ACHIEVEMENTS) {
    await db.achievement.upsert({
      where: { slug: a.slug },
      update: a,
      create: a,
    })
  }
  console.log(`  ✓ ${ACHIEVEMENTS.length} achievements`)

  // Technologies
  for (const t of TECH_REGISTRY) {
    await db.technology.upsert({
      where: { slug: t.slug },
      update: {
        name: t.name,
        category: t.category,
        icon: t.icon,
        color: t.color,
        description: t.description,
      },
      create: {
        name: t.name,
        slug: t.slug,
        category: t.category,
        icon: t.icon,
        color: t.color,
        description: t.description,
      },
    })
  }
  console.log(`  ✓ ${TECH_REGISTRY.length} technologies`)

  // Demo user
  const passwordHash = await hashPassword('demo1234')
  const demo = await db.user.upsert({
    where: { email: 'demo@scanara.ai' },
    update: {},
    create: {
      email: 'demo@scenanverse.ai'.replace('nan', 'ar'),
      name: 'Alex Chen',
      passwordHash,
      title: 'Principal Cloud Architect',
      company: 'SCANARA Labs',
      role: 'admin',
      plan: 'enterprise',
      xp: 4820,
      level: 12,
      streak: 14,
      bio: 'Building resilient distributed systems for 15 years. ex-AWS, ex-Google. Postmortem evangelist.',
    },
  })
  // Fix email typo cleanly
  const realDemo = await db.user.update({ where: { id: demo.id }, data: { email: 'demo@scanara.ai' } })
  console.log(`  ✓ demo user (demo@scanara.ai / demo1234)`)

  // Sample scenarios
  const techMap = new Map((await db.technology.findMany()).map((t) => [t.slug, t.id]))
  let count = 0
  for (const s of SAMPLE_SCENARIOS) {
    const exists = await db.scenario.findFirst({ where: { title: s.title } })
    if (exists) continue
    const created = await db.scenario.create({
      data: {
        title: s.title,
        summary: s.summary,
        content: s.content,
        category: s.category,
        difficulty: s.difficulty,
        industry: s.industry,
        companySize: s.companySize,
        region: s.region,
        tags: s.tags,
        authorId: realDemo.id,
        views: Math.floor(Math.random() * 9000) + 800,
        upvotes: Math.floor(Math.random() * 600) + 40,
        riskScore: s.risk,
        complexityScore: s.complexity,
        technologyScore: s.tech,
        learningScore: s.learning,
        securityScore: s.security,
        aiConfidence: s.confidence,
        technologies: { connect: s.technologies.filter((sl) => techMap.has(sl)).map((sl) => ({ id: techMap.get(sl)! })) },
      },
    })
    count++
    // Add a sample solution to a couple of scenarios
    if (count <= 3) {
      await db.solution.create({
        data: {
          scenarioId: created.id,
          authorId: realDemo.id,
          content: 'Great scenario. The key insight is that the recovery time was dominated by detection, not remediation. Investing in faster detection (synthetic checks + anomaly detection) would have cut MTTR by 40%. I would also recommend chaos engineering exercises that specifically simulate this class of failure.',
          codeSnippet: '# Add a synthetic check that pings the API server write path every 5s\nkubectl auth can-i create pod --as=system:serviceaccount:default:synth-probe',
          language: 'bash',
          isAccepted: count === 1,
          upvotes: Math.floor(Math.random() * 80) + 10,
        },
      })
    }
  }
  console.log(`  ✓ ${count} sample scenarios`)

  // Marketplace items
  const marketItems = [
    { title: 'Kubernetes Hardening Playbook', category: 'playbook', price: 150, description: '45-page battle-tested hardening guide covering RBAC, PodSecurity, network policies, and audit. Includes Terraform modules.' },
    { title: 'Multi-Region Active-Active Architecture Template', category: 'architecture', price: 300, description: 'Reference architecture with Terraform, conflict resolution strategy, and a 60-min design walkthrough video.' },
    { title: 'Incident Response Runbook Pack', category: 'pack', price: 200, description: '12 ready-to-customize runbooks for the most common SEV-1 patterns: DB failover, cache outage, auth provider down, and more.' },
    { title: 'FinOps Right-Sizing Automation', category: 'template', price: 250, description: 'Lambda functions + dashboards that auto-rightsize EC2/ECS/RDS based on 30-day utilization.' },
    { title: 'LLM Eval Harness Template', category: 'training', price: 180, description: 'A reproducible eval harness for domain-specific LLMs: 200 golden questions, regression tracking, and CI integration.' },
    { title: 'Zero-Trust SPIFFE Deployment Guide', category: 'guide', price: 220, description: 'Step-by-step guide from VPN to SPIFFE identity, with SPIRE cluster Terraform and migration checklist.' },
  ]
  for (const m of marketItems) {
    const exists = await db.marketplaceItem.findFirst({ where: { title: m.title } })
    if (exists) continue
    await db.marketplaceItem.create({
      data: {
        title: m.title,
        description: m.description,
        category: m.category,
        price: m.price,
        rating: 4.2 + Math.random() * 0.7,
        downloads: Math.floor(Math.random() * 400) + 30,
        sellerId: realDemo.id,
      },
    })
  }
  console.log(`  ✓ ${marketItems.length} marketplace items`)

  // Sample activities for leaderboard color
  const moreUsers = [
    { name: 'Maya Rodriguez', title: 'SRE Lead', xp: 6210, level: 14 },
    { name: 'Daniel Kim', title: 'Security Architect', xp: 5430, level: 13 },
    { name: 'Priya Nair', title: 'Platform Engineer', xp: 4100, level: 11 },
    { name: 'Tomáš Novák', title: 'Staff Engineer', xp: 3650, level: 10 },
    { name: 'Aisha Okonkwo', title: 'Cloud Architect', xp: 2980, level: 9 },
    { name: 'Liang Wei', title: 'AI Engineer', xp: 2410, level: 8 },
    { name: 'Sofia Rossi', title: 'DevOps Engineer', xp: 1820, level: 7 },
  ]
  for (const u of moreUsers) {
    const email = u.name.toLowerCase().replace(/[^a-z]/g, '.') + '@scanara.ai'
    await db.user.upsert({
      where: { email },
      update: { xp: u.xp, level: u.level, title: u.title, name: u.name, plan: 'pro' },
      create: { email, name: u.name, title: u.title, xp: u.xp, level: u.level, plan: 'pro' },
    })
  }
  console.log(`  ✓ ${moreUsers.length} leaderboard users`)

  console.log('✅ Seed complete')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
