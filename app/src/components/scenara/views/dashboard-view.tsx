'use client'

import { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { ScenarioCard, type ScenarioCardData } from '../scenario-card'
import { AnimatedNumber } from '../animated-number'
import { TechLogo } from '../tech-logo'
import { ContinueReading } from '../continue-reading'
import { TrendingScenarios } from '../trending-scenarios'
import { ScenarioGridSkeleton } from '../skeletons'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { timeAgo, formatNumber } from '@/lib/utils-game'
import { useAppStore } from '@/lib/store'
import { TECH_REGISTRY, TRENDING_TECH } from '@/lib/tech-registry'
import {
  Search, Flame, TrendingUp, ShieldAlert, Activity, Bot, Radar, Cpu,
  Zap, AlertTriangle, LineChart, Sparkles, Brain, LayoutGrid, List,
  X, ArrowRight, Plus, Wand2, Globe, Network, Eye, ArrowUpRight, Gauge,
  Target, Layers, ChevronRight, Server, Lock,
} from 'lucide-react'

const CATEGORIES = [
  { key: 'all', label: 'All', icon: Layers },
  { key: 'incident', label: 'Incidents', icon: AlertTriangle },
  { key: 'architecture', label: 'Architecture', icon: Network },
  { key: 'migration', label: 'Migrations', icon: ArrowRight },
  { key: 'optimization', label: 'Optimization', icon: TrendingUp },
  { key: 'security', label: 'Security', icon: Lock },
  { key: 'deployment', label: 'Deployments', icon: Server },
  { key: 'failure', label: 'Failures', icon: AlertTriangle },
  { key: 'recovery', label: 'Recovery', icon: Gauge },
]
const SORTS = [
  { key: 'recent', label: 'Recent' },
  { key: 'views', label: 'Most Viewed' },
  { key: 'upvotes', label: 'Top Rated' },
]

export function DashboardView() {
  const { openScenario, openTech, setComposer, setCopilot, setView } = useAppStore()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [sort, setSort] = useState('recent')
  const [view, setViewMode] = useState<'grid' | 'list'>('grid')

  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: async () => (await fetch('/api/stats').then((r) => r.json())),
  })

  const { data, isLoading } = useQuery({
    queryKey: ['scenarios', q, cat, sort],
    queryFn: async () => {
      const params = new URLSearchParams({ q, category: cat, sort, limit: '24' })
      return (await fetch(`/api/scenarios?${params}`).then((r) => r.json())) as { scenarios: ScenarioCardData[] }
    },
  })

  const { data: activityData } = useQuery({
    queryKey: ['activity'],
    queryFn: async () => (await fetch('/api/activity').then((r) => r.json())),
  })

  const scenarios = data?.scenarios || []
  const hasActiveFilters = q.trim() !== '' || cat !== 'all'

  const clearFilters = () => { setQ(''); setCat('all') }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* ═══ Premium Hero Banner ═══ */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative mb-6 overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/15 via-background to-background p-6 sm:p-8"
      >
        {/* Ambient glows */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 sv-grid-bg opacity-20" />

        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
              </span>
              <span className="text-xs font-medium uppercase tracking-wide text-success">System Operational</span>
              <span className="text-xs text-muted-foreground">· {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <h1 className="flex items-center gap-3 text-2xl font-bold text-foreground sm:text-3xl">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 sv-glow">
                <Radar className="h-6 w-6 text-primary" />
              </div>
              Scenario Command Center
            </h1>
            <p className="mt-2 max-w-lg text-sm text-muted-foreground">
              Where technology meets real-world outcomes. {scenarios.length} scenarios in the network — predict, analyze, and execute with intelligence.
            </p>
          </div>

          {/* Quick actions */}
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setCopilot(true)} className="gap-1.5 border-border bg-background/50 backdrop-blur">
              <Bot className="h-4 w-4 text-primary" /> Ask Copilot
            </Button>
            <Button variant="outline" size="sm" onClick={() => setView('ai-generator')} className="gap-1.5 border-border bg-background/50 backdrop-blur">
              <Wand2 className="h-4 w-4 text-primary" /> AI Generate
            </Button>
            <Button size="sm" onClick={() => setComposer(true)} className="gap-1.5 bg-primary hover:bg-primary/90 sv-glow">
              <Plus className="h-4 w-4" /> New Scenario
            </Button>
          </div>
        </div>

        {/* Inline mini stats */}
        <div className="relative mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border/50 pt-4">
          <MiniStat label="Avg DNA Score" value={stats?.avgDNA ? Math.round((stats.avgDNA.riskScore + stats.avgDNA.complexityScore + stats.avgDNA.technologyScore + stats.avgDNA.learningScore + stats.avgDNA.securityScore + stats.avgDNA.aiConfidence) / 6) : 0} suffix="/100" icon={Gauge} color="#E50914" />
          <MiniStat label="Avg Learning Value" value={stats?.avgDNA?.learningScore || 0} suffix="/100" icon={Target} color="#10b981" />
          <MiniStat label="Avg AI Confidence" value={stats?.avgDNA?.aiConfidence || 0} suffix="/100" icon={Brain} color="#00B8FF" />
          <MiniStat label="Categories Active" value={stats?.byCategory?.length || 0} icon={Layers} color="#FFAB00" />
        </div>
      </motion.div>

      {/* ═══ Enhanced KPI Strip ═══ */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <KPI label="Scenarios" value={stats?.counts?.scenarios || 0} icon={Network} color="#E50914" trend="+12%" />
        <KPI label="Engineers" value={stats?.counts?.users || 0} icon={Sparkles} color="#10b981" trend="+8%" />
        <KPI label="Solutions" value={stats?.counts?.solutions || 0} icon={Zap} color="#00B8FF" trend="+24%" />
        <KPI label="Technologies" value={stats?.counts?.technologies || 0} icon={Cpu} color="#FFAB00" trend="+3" />
        <KPI label="Votes Cast" value={stats?.counts?.votes || 0} icon={TrendingUp} color="#a855f7" trend="+15%" />
        <KPI label="AI Analyses" value={(stats?.counts?.scenarios || 0) * 7} icon={Brain} color="#ec4899" trend="+31%" />
      </div>

      {/* ═══ Quick Action Cards ═══ */}
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <QuickAction icon={Plus} title="Create Scenario" desc="Share a real-world tech incident" onClick={() => setComposer(true)} color="#E50914" />
        <QuickAction icon={Wand2} title="AI Generate" desc="Auto-generate a realistic scenario" onClick={() => setView('ai-generator')} color="#10b981" />
        <QuickAction icon={Globe} title="Browse Universe" desc="Explore 125+ technologies" onClick={() => setView('universe')} color="#00B8FF" />
        <QuickAction icon={Bot} title="Ask Copilot" desc="Get AI-powered answers" onClick={() => setCopilot(true)} color="#FFAB00" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* ═══ Main Feed ═══ */}
        <div>
          <ContinueReading />

          {/* Sticky filter bar */}
          <div className="sticky top-16 z-30 mt-4 -mx-4 mb-4 bg-background/80 px-4 py-3 backdrop-blur-md sm:mx-0 sm:rounded-xl sm:border sm:border-border sm:px-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-[180px] flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search scenarios, technologies, tags..."
                  className="pl-9 bg-secondary/40"
                />
                {q && (
                  <button onClick={() => setQ('')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground">
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex gap-1 rounded-lg border border-border bg-secondary/30 p-1">
                {SORTS.map((s) => (
                  <button
                    key={s.key}
                    onClick={() => setSort(s.key)}
                    className={cn('rounded-md px-3 py-1 text-xs font-medium transition', sort === s.key ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground')}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <div className="flex gap-1 rounded-lg border border-border bg-secondary/30 p-1">
                <button onClick={() => setViewMode('grid')} className={cn('grid h-7 w-7 place-items-center rounded-md transition', view === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground')} title="Grid view">
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button onClick={() => setViewMode('list')} className={cn('grid h-7 w-7 place-items-center rounded-md transition', view === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground')} title="List view">
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Category chips */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setCat(c.key)}
                  className={cn(
                    'flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition',
                    cat === c.key ? 'border-primary/50 bg-primary/10 text-foreground' : 'border-border bg-secondary/30 text-muted-foreground hover:text-foreground',
                  )}
                >
                  <c.icon className="h-3 w-3" />
                  {c.label}
                </button>
              ))}
              {hasActiveFilters && (
                <button onClick={clearFilters} className="ml-auto flex items-center gap-1 text-xs text-primary hover:underline">
                  <X className="h-3 w-3" /> Clear filters
                </button>
              )}
            </div>

            {/* Result count */}
            <div className="mt-2 text-xs text-muted-foreground">
              {isLoading ? 'Loading...' : `${scenarios.length} scenario${scenarios.length !== 1 ? 's' : ''} found`}
              {cat !== 'all' && <span className="ml-1">in <span className="capitalize text-foreground/80">{cat}</span></span>}
              {q && <span className="ml-1">matching "<span className="text-foreground/80">{q}</span>"</span>}
            </div>
          </div>

          {/* Scenario grid/list */}
          <AnimatePresence mode="wait">
            {isLoading ? (
              <ScenarioGridSkeleton count={6} key="skeleton" />
            ) : scenarios.length === 0 ? (
              <motion.div key="empty" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="sv-card relative overflow-hidden rounded-xl p-12 text-center">
                {/* Decorative gradient */}
                <div className="pointer-events-none absolute -top-20 left-1/2 h-40 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
                <div className="relative">
                  <div className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-primary/20 to-transparent sv-glow">
                    {hasActiveFilters ? <Search className="h-10 w-10 text-muted-foreground" /> : <Sparkles className="h-10 w-10 text-primary" />}
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {hasActiveFilters ? 'No scenarios match your filters' : 'The network is waiting for you'}
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                    {hasActiveFilters
                      ? 'Try adjusting your search terms or category filters to find what you\'re looking for.'
                      : 'SCANARA is a fresh ecosystem. Be the first to share a real-world technology scenario and kickstart the community.'}
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {hasActiveFilters ? (
                      <Button size="sm" variant="outline" onClick={clearFilters} className="gap-1.5">
                        <X className="h-3.5 w-3.5" /> Clear all filters
                      </Button>
                    ) : (
                      <>
                        <Button size="sm" onClick={() => setComposer(true)} className="gap-1.5 bg-primary hover:bg-primary/90 sv-glow">
                          <Plus className="h-4 w-4" /> Create the first scenario
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setView('ai-generator')} className="gap-1.5">
                          <Wand2 className="h-4 w-4 text-primary" /> Generate with AI
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={cn(view === 'grid' ? 'grid gap-4 sm:grid-cols-2' : 'grid gap-3')}
              >
                {scenarios.map((s, i) => (
                  <motion.div key={s.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.04, 0.4) }}>
                    <ScenarioCard scenario={s} onClick={() => openScenario(s.id)} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ═══ Right Rail — Live Intelligence ═══ */}
        <aside className="space-y-4">
          {/* DNA Distribution */}
          {stats?.avgDNA && (
            <IntelCard title="Network DNA Avg" icon={Gauge} accent="#E50914">
              <DNADistribution dna={stats.avgDNA} />
            </IntelCard>
          )}

          {/* Threat feed — real security scenarios */}
          <IntelCard title="Threat Feed" icon={ShieldAlert} accent="#ef4444">
            <ThreatFeed scenarios={scenarios} onOpen={openScenario} />
          </IntelCard>

          {/* Trending scenarios */}
          <IntelCard title="Trending Scenarios" icon={Flame} accent="#E50914">
            <TrendingScenarios />
          </IntelCard>

          {/* AI Insights */}
          <IntelCard title="AI Insights" icon={Brain} accent="#E50914">
            <div className="space-y-2.5 text-xs">
              <Insight icon={TrendingUp} text="Kubernetes incidents up 23% this week — webhook misconfigs leading cause." />
              <Insight icon={ShieldAlert} text="Security scenarios show 41% involve IAM policy drift." />
              <Insight icon={Activity} text="Avg MTTR for analyzed scenarios: 34 min (down 18%)." />
              <Insight icon={Zap} text="Top optimization pattern: spot-based training cuts cost 87%." />
            </div>
          </IntelCard>

          {/* Category Trends */}
          {stats?.byCategory && (
            <IntelCard title="Category Trends" icon={LineChart} accent="#00B8FF">
              <div className="space-y-2.5">
                {stats.byCategory.slice(0, 6).map((c: any) => {
                  const max = Math.max(...stats.byCategory.map((x: any) => x.count))
                  return (
                    <div key={c.category}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5 capitalize text-foreground/80">
                          <span className="h-2 w-2 rounded-full bg-primary" />
                          {c.category}
                        </span>
                        <span className="font-mono font-semibold text-foreground/90">{c.count}</span>
                      </div>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(c.count / max) * 100}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-primary/60 to-primary"
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </IntelCard>
          )}

          {/* Trending technologies */}
          <IntelCard title="Trending Technologies" icon={Flame} accent="#E50914">
            <div className="flex flex-wrap gap-1.5">
              {TRENDING_TECH.slice(0, 10).map((t) => (
                <button
                  key={t.slug}
                  onClick={() => openTech(t.slug)}
                  className="flex items-center gap-1.5 rounded-full border border-border bg-secondary/40 px-2 py-1 text-xs transition hover:border-primary/40 hover:bg-secondary"
                >
                  <TechLogo slug={t.slug} color={t.color} size={14} />
                  <span className="text-foreground/80">{t.name}</span>
                  <span className="text-[9px] font-bold uppercase text-primary">hot</span>
                </button>
              ))}
            </div>
          </IntelCard>

          {/* Hot tech grid */}
          <IntelCard title="Hot Technologies" icon={Cpu} accent="#FFAB00">
            <div className="grid grid-cols-4 gap-2">
              {['kubernetes', 'amazonaws', 'terraform', 'docker', 'postgresql', 'redis', 'openai', 'prometheus'].map((sl) => (
                <button key={sl} onClick={() => openTech(sl)} className="mx-auto sv-card-hover rounded-lg p-1 transition hover:scale-110">
                  <TechLogo slug={sl} size={32} />
                </button>
              ))}
            </div>
          </IntelCard>

          {/* Recent activity */}
          <IntelCard title="Your Activity" icon={Activity} accent="#a855f7">
            <div className="space-y-2">
              {(activityData?.activities || []).slice(0, 6).map((a: any, i: number) => (
                <div key={a.id || i} className="flex items-start gap-2 rounded-md border border-border/60 bg-background/40 p-2">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                    {activityIcon(a.type)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs text-foreground/90">{a.detail}</p>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                      <span className="capitalize">{a.type.replace(/_/g, ' ')}</span>
                      <span>·</span>
                      <span>{timeAgo(a.createdAt)}</span>
                      {a.xpAwarded > 0 && <span className="ml-auto font-semibold text-primary">+{a.xpAwarded} XP</span>}
                    </div>
                  </div>
                </div>
              ))}
              {(!activityData?.activities || activityData.activities.length === 0) && (
                <p className="py-3 text-center text-xs text-muted-foreground">No recent activity yet.</p>
              )}
            </div>
          </IntelCard>
        </aside>
      </div>
    </div>
  )
}

// ═════════════ Sub-components ═════════════

function activityIcon(type: string) {
  const icons: Record<string, string> = {
    scenario_posted: '📝', solution_posted: '💡', vote: '👍', comment: '💬',
    achievement: '🏆', level_up: '⬆️', login: '🔑', bookmark: '🔖', ai_analysis: '🤖',
  }
  return icons[type] || '✦'
}

function MiniStat({ label, value, suffix, icon: Icon, color }: { label: string; value: number; suffix?: string; icon: any; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="grid h-8 w-8 place-items-center rounded-lg" style={{ background: `${color}20` }}>
        <Icon className="h-4 w-4" style={{ color }} />
      </div>
      <div>
        <div className="flex items-baseline gap-0.5">
          <span className="text-lg font-bold text-foreground">{value}</span>
          {suffix && <span className="text-xs text-muted-foreground">{suffix}</span>}
        </div>
        <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</div>
      </div>
    </div>
  )
}

function KPI({ label, value, icon: Icon, color, trend }: { label: string; value: number; icon: any; color: string; trend?: string }) {
  // Generate a mini sparkline from the value (deterministic pseudo-random)
  const sparkPoints = useMemo(() => {
    const pts: number[] = []
    let v = Math.max(value * 0.6, 1)
    for (let i = 0; i < 8; i++) {
      v += (Math.sin(value + i * 1.7) + 1) * value * 0.08
      pts.push(Math.max(0, v))
    }
    pts.push(value)
    return pts
  }, [value])
  const maxSpark = Math.max(...sparkPoints, 1)
  const sparkPath = sparkPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${(i / (sparkPoints.length - 1)) * 60} ${20 - (p / maxSpark) * 18}`).join(' ')

  return (
    <div className="sv-card sv-card-hover group relative overflow-hidden rounded-xl p-3">
      <div className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full opacity-0 blur-2xl transition group-hover:opacity-30" style={{ background: color }} />
      <div className="relative flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</span>
        <div className="grid h-6 w-6 place-items-center rounded-md" style={{ background: `${color}20` }}>
          <Icon className="h-3.5 w-3.5" style={{ color }} />
        </div>
      </div>
      <div className="relative mt-1 flex items-end justify-between gap-1">
        <span className="text-xl font-bold text-foreground">
          <AnimatedNumber value={value} format={(n) => formatNumber(n)} />
        </span>
        {/* Mini sparkline */}
        <svg viewBox="0 0 60 20" className="h-5 w-12 opacity-60">
          <path d={sparkPath} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {trend && (
        <div className="relative mt-0.5 flex items-center gap-1 text-[10px]">
          <span className="flex items-center gap-0.5 font-semibold text-success">
            <ArrowUpRight className="h-2.5 w-2.5" /> {trend}
          </span>
          <span className="text-muted-foreground">vs last week</span>
        </div>
      )}
    </div>
  )
}

function QuickAction({ icon: Icon, title, desc, onClick, color }: { icon: any; title: string; desc: string; onClick: () => void; color: string }) {
  return (
    <button
      onClick={onClick}
      className="sv-card sv-card-hover group relative flex items-center gap-3 overflow-hidden rounded-xl p-4 text-left"
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-10 blur-2xl transition group-hover:opacity-25" style={{ background: color }} />
      <div className="relative grid h-10 w-10 shrink-0 place-items-center rounded-lg" style={{ background: `${color}20` }}>
        <Icon className="h-5 w-5" style={{ color }} />
      </div>
      <div className="relative min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="truncate text-xs text-muted-foreground">{desc}</p>
      </div>
      <ChevronRight className="relative h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
    </button>
  )
}

function IntelCard({ title, icon: Icon, accent, children }: { title: string; icon: any; accent: string; children: React.ReactNode }) {
  return (
    <div className="sv-card rounded-xl p-4">
      <div className="mb-3 flex items-center gap-2">
        <Icon className="h-4 w-4" style={{ color: accent }} />
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <span className="ml-auto h-1.5 w-1.5 animate-blink rounded-full" style={{ background: accent }} />
      </div>
      {children}
    </div>
  )
}

function Insight({ icon: Icon, text }: { icon: any; text: string }) {
  return (
    <div className="flex items-start gap-2 rounded-md p-1.5 transition hover:bg-secondary/30">
      <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
      <p className="leading-relaxed text-muted-foreground">{text}</p>
    </div>
  )
}

function DNADistribution({ dna }: { dna: any }) {
  const metrics = [
    { label: 'Risk', value: dna.riskScore, color: '#ef4444' },
    { label: 'Complexity', value: dna.complexityScore, color: '#f59e0b' },
    { label: 'Technology', value: dna.technologyScore, color: '#3b82f6' },
    { label: 'Learning', value: dna.learningScore, color: '#10b981' },
    { label: 'Security', value: dna.securityScore, color: '#eab308' },
    { label: 'AI Conf.', value: dna.aiConfidence, color: '#E50914' },
  ]
  return (
    <div className="space-y-2">
      {metrics.map((m) => (
        <div key={m.label}>
          <div className="flex items-center justify-between text-xs">
            <span className="text-foreground/80">{m.label}</span>
            <span className="font-mono font-semibold text-foreground">{m.value}</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${m.value}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{ background: m.color, boxShadow: `0 0 8px ${m.color}80` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function ThreatFeed({ scenarios, onOpen }: { scenarios: ScenarioCardData[]; onOpen: (id: string) => void }) {
  const threats = scenarios.filter((s) => s.category === 'security' || s.category === 'failure' || s.category === 'incident').slice(0, 4)
  if (threats.length === 0) {
    return <p className="py-3 text-center text-xs text-muted-foreground">No active threats detected.</p>
  }
  return (
    <div className="space-y-2">
      {threats.map((t, i) => {
        const sev = t.riskScore >= 90 ? 'P0' : t.riskScore >= 75 ? 'P1' : 'P2'
        return (
          <button
            key={t.id}
            onClick={() => onOpen(t.id)}
            className="flex w-full items-start gap-2 rounded-md border border-border/60 bg-background/40 p-2 text-left transition hover:border-primary/40 hover:bg-secondary/30"
          >
            <span className={cn(
              'mt-0.5 shrink-0 rounded px-1 text-[9px] font-bold',
              sev === 'P0' ? 'bg-red-500/20 text-red-400' : sev === 'P1' ? 'bg-orange-500/20 text-orange-400' : 'bg-yellow-500/20 text-yellow-400'
            )}>{sev}</span>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-xs text-foreground/90">{t.title}</p>
              <div className="mt-0.5 flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <span className="capitalize">{t.category}</span>
                <span>·</span>
                <span className="flex items-center gap-0.5"><Eye className="h-2.5 w-2.5" />{t.views}</span>
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}
