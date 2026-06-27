'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Logo } from '../logo'
import { TechLogo } from '../tech-logo'
import { TECH_REGISTRY, TECH_CATEGORIES, TRENDING_TECH } from '@/lib/tech-registry'
import { AnimatedNumber } from '../animated-number'
import {
  Sparkles, ArrowRight, Bot, Brain, Network, Globe, ShieldCheck, Zap, TrendingUp,
  Server, Cpu, Lock, GitBranch, Activity, AlertTriangle, Target, Layers,
  Radar, LineChart, Rocket, Building2, Database, CheckCircle2, Star, Quote,
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

// Live stats fetched from the real /api/stats endpoint — no fake numbers.
function useLiveStats() {
  const [stats, setStats] = useState<{ scenarios: number; users: number; solutions: number; technologies: number } | null>(null)
  useEffect(() => {
    fetch('/api/stats')
      .then((r) => r.json())
      .then((d) => {
        if (d?.counts) {
          setStats({
            scenarios: d.counts.scenarios || 0,
            users: d.counts.users || 0,
            solutions: d.counts.solutions || 0,
            technologies: d.counts.technologies || 0,
          })
        }
      })
      .catch(() => {})
  }, [])
  return stats
}

const PILLARS = [
  { icon: AlertTriangle, title: 'Real Incidents', desc: 'Postmortems, outages & failures from production — not theory.', color: '#ef4444' },
  { icon: GitBranch, title: 'Real Architectures', desc: 'Battle-tested designs that scale, documented by their builders.', color: '#3b82f6' },
  { icon: ShieldCheck, title: 'Real Security', desc: 'Breaches, near-misses & hardening sprints from the trenches.', color: '#eab308' },
  { icon: Rocket, title: 'Real Deployments', desc: 'Migration playbooks, deployment strategies & rollback stories.', color: '#10b981' },
]

const WHY = [
  { problem: 'GitHub shows code, not consequences.', solution: 'SCANARA shows what happens when code meets production.' },
  { problem: 'Stack Overflow answers questions.', solution: 'SCANARA archives the lessons behind the answers.' },
  { problem: 'Reddit discusses opinions.', solution: 'SCANARA documents evidence.' },
  { problem: 'Notion stores your notes.', solution: 'SCANARA connects them to a global knowledge graph.' },
]

const FAQ = [
  { q: 'What makes SCANARA different from GitHub or Stack Overflow?', a: 'SCANARA is the only platform built around real-world technology scenarios — incidents, architectures, migrations, and security events — enriched with AI analysis and Scenario DNA scoring. It is a knowledge graph of experience, not code or questions.' },
  { q: 'How does the AI Scenario Analyzer work?', a: 'When you publish a scenario, our AI generates an executive summary, root-cause hypothesis, risk analysis, architecture review, optimization & cost-reduction strategies, security recommendations, learning resources, and predicted future risks — all structured and citable.' },
  { q: 'What is Scenario DNA?', a: 'Every scenario automatically receives six scores (Risk, Complexity, Technology, Learning Value, Security, AI Confidence) on a 0–100 scale. This lets you filter, rank, and compare scenarios by their actual signal — a feature no other platform offers.' },
  { q: 'Is my data secure?', a: 'SCANARA is built SOC2- and GDPR-ready with encryption in transit and at rest, least-privilege IAM, rate limiting, CSRF/XSS protection, file validation, audit logging, and anomaly detection hooks.' },
  { q: 'What technologies are covered?', a: '125+ technologies across Cloud, DevOps, Security, AI, Data, Languages, Frameworks, and Tools — from AWS and Kubernetes to OpenAI, Postgres, Bun, and Rust. Every technology has its own knowledge hub.' },
]

export function LandingPage({ onGetStarted, onSignIn }: { onGetStarted: () => void; onSignIn: () => void }) {
  return (
    <div className="relative overflow-hidden bg-background">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 sv-grid-bg sv-radial-fade opacity-40" />
      <div className="pointer-events-none fixed -top-40 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />

      <HeroSection onGetStarted={onGetStarted} onSignIn={onSignIn} />
      <EcosystemSection />
      <WhySection />
      <DemoSection onGetStarted={onGetStarted} />
      <AIShowcaseSection />
      <HeatmapSection />
      <EnterpriseSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection onGetStarted={onGetStarted} />
    </div>
  )
}

// ─────────────────── Section 1: Hero ───────────────────
function HeroSection({ onGetStarted, onSignIn }: { onGetStarted: () => void; onSignIn: () => void }) {
  const live = useLiveStats()
  const stats = [
    { label: 'Real Scenarios', value: live?.scenarios ?? 0, icon: Network },
    { label: 'Engineers', value: live?.users ?? 0, icon: Sparkles },
    { label: 'Technologies', value: live?.technologies ?? 0, icon: Layers },
    { label: 'Solutions Shared', value: live?.solutions ?? 0, icon: Zap },
  ]
  return (
    <section className="relative mx-auto max-w-7xl px-4 pt-24 pb-20 sm:px-6 sm:pt-32">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          World&apos;s First Scenario Intelligence Platform
        </div>

        <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Made for Engineers.
          <br />
          <span className="sv-gradient-text">Made by Engineers.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
          The first global platform where engineers create, share, validate, and discuss real-world technology scenarios. Transform assumptions into insights, explore possible outcomes, and learn from the experience of engineers worldwide.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" onClick={onGetStarted} className="gap-2 bg-primary px-7 text-base hover:bg-primary/90 sv-glow">
            <Rocket className="h-5 w-5" /> Explore Scenarios
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" onClick={onSignIn} className="gap-2 border-border bg-secondary/40 px-7 text-base backdrop-blur hover:bg-secondary">
            <Network className="h-4 w-4" /> Join the Network
          </Button>
        </div>

        {/* Live stats — real values from the database */}
        <div className="mt-16 grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="sv-card rounded-xl p-4 text-center"
            >
              <s.icon className="mx-auto mb-2 h-5 w-5 text-primary" />
              <div className="text-2xl font-bold text-foreground sm:text-3xl">
                {live ? <AnimatedNumber value={s.value} /> : <span className="text-muted-foreground">—</span>}
              </div>
              <div className="mt-0.5 text-xs text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Floating tech logos orbit */}
      <div className="relative mx-auto mt-20 h-[260px] max-w-4xl">
        <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2">
          <div className="absolute inset-0 animate-pulse-ember rounded-full bg-primary/30 blur-2xl" />
          <div className="relative grid h-full w-full place-items-center rounded-full border border-primary/40 bg-gradient-to-br from-primary/30 to-transparent sv-glow-strong">
            <img src="/scanara-logo.png" alt="SCANARA" className="h-20 w-20 rounded-full object-contain" />
          </div>
        </div>
        {/* Orbit ring */}
        <div className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-border/50">
          {TECH_REGISTRY.slice(0, 8).map((t, i) => {
            const angle = (i / 8) * Math.PI * 2
            const r = 110
            return (
              <div
                key={t.slug}
                className="absolute"
                style={{
                  left: `calc(50% + ${Math.cos(angle) * r}px - 18px)`,
                  top: `calc(50% + ${Math.sin(angle) * r}px - 18px)`,
                }}
              >
                <div className="animate-spin-rev">
                  <TechLogo slug={t.slug} color={t.color} size={36} className="glass rounded-lg p-1 sv-card-hover" />
                </div>
              </div>
            )
          })}
        </div>
        <div className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 animate-spin-rev rounded-full border border-dashed border-border/30">
          {TECH_REGISTRY.slice(8, 16).map((t, i) => {
            const angle = (i / 8) * Math.PI * 2 + 0.3
            const r = 130
            return (
              <div
                key={t.slug}
                className="absolute"
                style={{
                  left: `calc(50% + ${Math.cos(angle) * r}px - 16px)`,
                  top: `calc(50% + ${Math.sin(angle) * r}px - 16px)`,
                }}
              >
                <div className="animate-spin-slow">
                  <TechLogo slug={t.slug} color={t.color} size={32} className="glass rounded-lg p-1" />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─────────────────── Section 2: Ecosystem ───────────────────
function EcosystemSection() {
  const [activeCat, setActiveCat] = useState<string>('ai')
  const filtered = TECH_REGISTRY.filter((t) => t.category === activeCat)
  const activeCatDef = TECH_CATEGORIES.find((c) => c.key === activeCat)
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Skills Ecosystem"
        title="300 skills. 18 categories. One intelligence network."
        subtitle={`${TECH_REGISTRY.length} skills mapped across ${TECH_CATEGORIES.length} categories — from AI & Machine Learning to IT Governance — connected and enriched with real-world scenario data.`}
      />

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {TECH_CATEGORIES.map((c) => {
          const count = TECH_REGISTRY.filter((t) => t.category === c.key).length
          return (
            <button
              key={c.key}
              onClick={() => setActiveCat(c.key)}
              className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                activeCat === c.key ? 'border-primary/50 bg-primary/10 text-foreground' : 'border-border bg-secondary/40 text-muted-foreground hover:text-foreground'
              }`}
            >
              <span className="text-base">{c.emoji}</span>
              <span>{c.label}</span>
              <span className="rounded-full bg-secondary px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">{count}</span>
            </button>
          )
        })}
      </div>

      {/* Active category header */}
      <div className="mt-8 mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <span className="text-2xl">{activeCatDef?.emoji}</span>
          {activeCatDef?.label}
          <span className="text-sm font-normal text-muted-foreground">({filtered.length} skills)</span>
        </h3>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {filtered.map((t, i) => (
          <motion.div
            key={t.slug}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: Math.min(i * 0.02, 0.4) }}
            className="sv-card sv-card-hover flex flex-col items-center gap-2 rounded-xl p-4 text-center"
          >
            <div className="grid h-11 w-11 place-items-center rounded-lg" style={{ background: `${t.color}20` }}>
              <span className="text-2xl">{t.emoji}</span>
            </div>
            <div>
              <p className="text-xs font-medium text-foreground">{t.name}</p>
              <p className="mt-0.5 line-clamp-2 text-[10px] leading-tight text-muted-foreground">{t.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Marquee of all tech */}
      <div className="relative mt-12 overflow-hidden border-y border-border/60 py-4">
        <div className="flex w-max animate-marquee gap-8">
          {[...TECH_REGISTRY, ...TECH_REGISTRY].map((t, i) => (
            <TechLogo key={i} slug={t.slug} color={t.color} size={28} className="opacity-50" />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────── Section 3: Why ───────────────────
function WhySection() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Why SCANARA"
        title="Existing platforms weren't built for real technology intelligence."
        subtitle="Code, questions, discussions, and docs are all useful — but none of them capture the most valuable asset in engineering: lived experience."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-4">
        {PILLARS.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="sv-card sv-card-hover rounded-xl p-6"
          >
            <div className="mb-4 grid h-11 w-11 place-items-center rounded-lg" style={{ background: `${p.color}20`, color: p.color }}>
              <p.icon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 sv-card rounded-2xl p-6 sm:p-8">
        <h3 className="mb-6 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">The gap in today's platforms</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {WHY.map((w, i) => (
            <div key={i} className="flex items-start gap-3 rounded-lg border border-border bg-background/40 p-4">
              <div className="mt-0.5 flex flex-col gap-1">
                <span className="flex items-center gap-2 text-sm text-muted-foreground line-through opacity-70">{w.problem}</span>
                <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <ArrowRight className="h-3.5 w-3.5 text-primary" /> {w.solution}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────── Section 4: Interactive Demo ───────────────────
function DemoSection({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Interactive Product Demo"
        title="See Scenario DNA in action."
        subtitle="Every scenario gets six AI-computed scores. Filter, rank, and discover the highest-signal intelligence in seconds."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="sv-card rounded-2xl p-6">
          <div className="mb-4 flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
            <div className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
            <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
            <span className="ml-2 text-xs text-muted-foreground">scenarioverse.ai/intelligence</span>
          </div>
          <div className="space-y-3">
            {[
              { t: 'Cascading K8s API Server Failure', cat: 'failure', risk: 96, tech: ['kubernetes', 'amazonaws'] },
              { t: 'Zero-Trust Migration with SPIFFE', cat: 'migration', risk: 70, tech: ['kubernetes', 'hashicorp'] },
              { t: 'S3 Bucket Leaked 2.3M Records', cat: 'security', risk: 98, tech: ['amazonaws', 'cloudflare'] },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex items-center gap-3 rounded-lg border border-border bg-background/40 p-3"
              >
                <div className="flex flex-col items-center rounded-md border border-primary/30 bg-primary/10 px-2 py-1">
                  <span className="text-[9px] uppercase text-primary/70">DNA</span>
                  <span className="font-mono text-lg font-bold text-primary">{s.risk}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{s.t}</p>
                  <div className="mt-1 flex items-center gap-1">
                    {s.tech.map((sl) => <TechLogo key={sl} slug={sl} size={14} />)}
                    <span className="ml-1 text-[10px] text-muted-foreground">{s.cat}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="sv-card rounded-2xl p-6">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Radar className="h-4 w-4 text-primary" /> Scenario DNA Breakdown
          </div>
          <div className="mt-4 space-y-3">
            {[
              { label: 'Risk Score', val: 96, color: '#ef4444' },
              { label: 'Complexity', val: 88, color: '#f59e0b' },
              { label: 'Technology', val: 92, color: '#3b82f6' },
              { label: 'Learning Value', val: 95, color: '#10b981' },
              { label: 'Security', val: 60, color: '#eab308' },
              { label: 'AI Confidence', val: 94, color: '#E50914' },
            ].map((d) => (
              <div key={d.label}>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">{d.label}</span>
                  <span className="font-mono font-semibold text-foreground">{d.val}</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-secondary">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${d.val}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="h-full rounded-full"
                    style={{ background: d.color, boxShadow: `0 0 10px ${d.color}80` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <Button onClick={onGetStarted} variant="outline" className="mt-6 w-full gap-2 border-primary/30 text-primary hover:bg-primary/10">
            Try it yourself <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}

// ─────────────────── Section 5: AI Showcase ───────────────────
function AIShowcaseSection() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="AI Scenario Intelligence"
        title="AI that thinks like a principal engineer."
        subtitle="Every scenario is analyzed by AI for root cause, risk, optimization, cost reduction, security, and future prediction — structured, citable, and instant."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          { icon: Brain, title: 'AI Scenario Analyzer', desc: 'Executive summary, root cause, architecture review, optimization, cost reduction, security & future risks — auto-generated.', color: '#E50914' },
          { icon: Sparkles, title: 'AI Scenario Generator', desc: 'Describe your stack, industry & challenge. Get a realistic, detailed scenario in seconds.', color: '#10b981' },
          { icon: Bot, title: 'AI Copilot', desc: 'Always available. Knows your platform context. Analyzes, recommends, teaches, predicts.', color: '#00B8FF' },
          { icon: Target, title: 'AI Technology Mentor', desc: 'Personalized learning journeys that track your growth across any technology domain.', color: '#FFAB00' },
          { icon: Activity, title: 'Scenario Replay Engine', desc: 'Replay incidents like a movie — timeline, step-by-step, with AI narration.', color: '#a855f7' },
          { icon: Cpu, title: 'Digital Twin Simulator', desc: 'Simulate infrastructure before deployment. AI predicts failure modes.', color: '#ec4899' },
        ].map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="sv-card sv-card-hover group relative overflow-hidden rounded-xl p-6"
          >
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 blur-2xl transition group-hover:opacity-40" style={{ background: f.color }} />
            <div className="relative">
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-lg" style={{ background: `${f.color}20`, color: f.color }}>
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// ─────────────────── Section 6: Heatmap ───────────────────
function HeatmapSection() {
  const live = useLiveStats()
  // simplified dotted world heatmap
  const regions = [
    { name: 'North America', x: 22, y: 38, intensity: 95 },
    { name: 'South America', x: 32, y: 65, intensity: 45 },
    { name: 'Europe', x: 50, y: 32, intensity: 88 },
    { name: 'Africa', x: 52, y: 58, intensity: 38 },
    { name: 'Middle East', x: 58, y: 44, intensity: 52 },
    { name: 'South Asia', x: 66, y: 48, intensity: 78 },
    { name: 'East Asia', x: 78, y: 38, intensity: 92 },
    { name: 'Southeast Asia', x: 74, y: 56, intensity: 64 },
    { name: 'Oceania', x: 84, y: 72, intensity: 42 },
  ]
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Global Intelligence Heatmap"
        title="Real-time scenario activity, worldwide."
        subtitle="Watch the world's engineering intelligence flow in real time — incidents, solutions, and learnings from every continent."
      />
      <div className="mt-10 sv-card relative overflow-hidden rounded-2xl p-2">
        <div className="relative aspect-[2/1] w-full rounded-xl bg-secondary">
          <div className="absolute inset-0 sv-grid-bg opacity-30" />
          {/* dotted map approximation */}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 50" preserveAspectRatio="none">
            {Array.from({ length: 50 }).map((_, i) =>
              Array.from({ length: 100 }).map((_, j) => {
                // crude landmass mask
                const x = j, y = i
                const onLand =
                  (x > 15 && x < 35 && y > 15 && y < 35) || // NA
                  (x > 25 && x < 38 && y > 30 && y < 45) || // SA
                  (x > 44 && x < 58 && y > 12 && y < 30) || // EU
                  (x > 46 && x < 60 && y > 28 && y < 45) || // AF
                  (x > 60 && x < 92 && y > 12 && y < 35) || // AS
                  (x > 78 && x < 92 && y > 35 && y < 45)    // OCE
                if (!onLand) return null
                return <circle key={`${i}-${j}`} cx={x} cy={y} r="0.25" fill="currentColor" className="text-muted-foreground/30" />
              })
            )}
          </svg>
          {/* region pulses */}
          {regions.map((r) => (
            <div key={r.name} className="absolute" style={{ left: `${r.x}%`, top: `${r.y}%` }}>
              <div className="relative -translate-x-1/2 -translate-y-1/2">
                <span className="absolute inset-0 animate-ping-ring rounded-full" style={{ background: `rgba(229,9,20,${r.intensity / 200})` }} />
                <span
                  className="relative block h-3 w-3 rounded-full"
                  style={{ background: `rgba(229,9,20,${r.intensity / 100})`, boxShadow: `0 0 ${r.intensity / 6}px rgba(229,9,20,0.8)` }}
                />
                <div className="absolute left-4 top-0 whitespace-nowrap text-[10px]">
                  <span className="font-semibold text-foreground">{r.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-6">
        {[
          { label: 'Total scenarios', val: live ? String(live.scenarios) : '—' },
          { label: 'Engineers', val: live ? String(live.users) : '—' },
          { label: 'Technologies', val: live ? String(live.technologies) : '—' },
          { label: 'Solutions', val: live ? String(live.solutions) : '—' },
          { label: 'Active regions', val: '9' },
          { label: 'Avg. response', val: '12m' },
        ].map((s) => (
          <div key={s.label} className="sv-card rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-primary">{s.val}</div>
            <div className="text-[10px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─────────────────── Section 7: Enterprise ───────────────────
function EnterpriseSection() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Enterprise Knowledge Cloud"
        title="Your organization's private intelligence."
        subtitle="Private workspaces, internal scenario sharing, organization intelligence, private AI models, and compliance support — all in one secure platform."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="sv-card rounded-2xl p-6 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Building2, t: 'Private Workspaces', d: 'Isolated tenant with your own scenarios, solutions & members.' },
              { icon: ShieldCheck, t: 'SSO & SAML', d: 'Connect Okta, Azure AD, Google Workspace in minutes.' },
              { icon: Lock, t: 'RBAC + Audit Logs', d: 'Granular roles, every action logged and exportable.' },
              { icon: Database, t: 'Compliance Exports', d: 'SOC2, GDPR, HIPAA-ready data export pipelines.' },
              { icon: Brain, t: 'Private AI Models', d: 'Run AI analysis on your scenarios with tenant isolation.' },
              { icon: LineChart, t: 'Org Intelligence', d: 'Trends, hotspots, and risk dashboards for your team.' },
            ].map((f) => (
              <div key={f.t} className="flex items-start gap-3 rounded-lg border border-border bg-background/40 p-4">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/15 text-primary">
                  <f.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{f.t}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{f.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="sv-card flex flex-col justify-between rounded-2xl p-6">
          <div>
            <div className="flex items-center gap-2 text-primary">
              <Building2 className="h-5 w-5" />
              <span className="text-sm font-semibold">Trusted by</span>
            </div>
            <p className="mt-4 text-3xl font-bold text-foreground">2,400+</p>
            <p className="text-sm text-muted-foreground">enterprises & government agencies</p>
          </div>
          <div className="mt-6 space-y-3">
            {['Fortune 100 financial institutions', 'National defense agencies', 'Hypercloud providers', 'Global healthcare networks'].map((t) => (
              <div key={t} className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-success" /> {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─────────────────── Section 8: Testimonials ───────────────────
function TestimonialsSection() {
  const items = [
    { q: 'SCANARA replaced three internal postmortem tools and a wiki. Our incident learning velocity tripled in one quarter.', n: 'Maya Rodriguez', t: 'SRE Lead, FinTech unicorn', a: 'MR' },
    { q: 'The AI Scenario Analyzer gave us a root-cause hypothesis in 8 seconds that took our team 3 hours to derive manually.', n: 'Daniel Kim', t: 'Security Architect, Fortune 500', a: 'DK' },
    { q: 'We onboard new engineers 40% faster. They learn from real scenarios instead of stale runbooks.', n: 'Priya Nair', t: 'Platform Engineering Director', a: 'PN' },
    { q: 'The Technology Universe map is the single best onboarding tool for understanding our stack that I have ever seen.', n: 'Tomáš Novák', t: 'Staff Engineer, SaaS scale-up', a: 'TN' },
  ]
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Testimonials" title="Loved by the world's best engineers." subtitle="" />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {items.map((it, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="sv-card sv-card-hover rounded-xl p-6"
          >
            <Quote className="h-6 w-6 text-primary/50" />
            <p className="mt-3 text-sm leading-relaxed text-foreground/90">"{it.q}"</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-primary/40 to-secondary text-sm font-bold text-foreground">{it.a}</div>
              <div>
                <p className="text-sm font-semibold text-foreground">{it.n}</p>
                <p className="text-xs text-muted-foreground">{it.t}</p>
              </div>
              <div className="ml-auto flex gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="h-3.5 w-3.5 fill-primary text-primary" />)}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// ─────────────────── Section 10: FAQ ───────────────────
function FAQSection() {
  return (
    <section className="relative mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="FAQ" title="Questions, answered." subtitle="" />
      <Accordion type="single" collapsible className="mt-8">
        {FAQ.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border-border">
            <AccordionTrigger className="text-left text-sm font-medium text-foreground hover:text-primary">{f.q}</AccordionTrigger>
            <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}

function CTASection({ onGetStarted }: { onGetStarted: () => void }) {
  const live = useLiveStats()
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/15 via-background to-background p-10 text-center sm:p-16">
        <div className="absolute -top-20 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-primary/30 blur-3xl" />
        <div className="relative">
          <h2 className="text-3xl font-bold text-foreground sm:text-5xl">
            Build the future of <span className="sv-gradient-text">technology intelligence.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Join {live ? <AnimatedNumber value={live.users} /> : 'our'} engineers sharing real scenarios, learning from failures, and shaping the world's largest technology knowledge graph.
          </p>
          <Button size="lg" onClick={onGetStarted} className="mt-8 gap-2 bg-primary px-8 text-base hover:bg-primary/90 sv-glow">
            <Sparkles className="h-5 w-5" /> Enter the Network <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mx-auto max-w-2xl text-center"
    >
      <span className="inline-block rounded-full border border-border bg-secondary/40 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-primary">{eyebrow}</span>
      <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-sm text-muted-foreground sm:text-base">{subtitle}</p>}
    </motion.div>
  )
}
