'use client'

import { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { ScenarioCard, type ScenarioCardData } from '../scenario-card'
import { ScenarioGridSkeleton } from '../skeletons'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { formatNumber } from '@/lib/utils-game'
import { useAppStore } from '@/lib/store'
import {
  Search, Flame, TrendingUp, AlertTriangle, Network, ArrowRight, Lock, Server,
  Gauge, Layers, LayoutGrid, List, X, Plus, FileText, SlidersHorizontal,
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

export function ScenariosView() {
  const { openScenario, setComposer } = useAppStore()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [sort, setSort] = useState('recent')
  const [view, setViewMode] = useState<'grid' | 'list'>('grid')

  const { data, isLoading } = useQuery({
    queryKey: ['scenarios-browse', q, cat, sort],
    queryFn: async () => {
      const params = new URLSearchParams({ q, category: cat, sort, limit: '48' })
      return (await fetch(`/api/scenarios?${params}`).then((r) => r.json())) as { scenarios: ScenarioCardData[] }
    },
  })

  const scenarios = data?.scenarios || []
  const hasActiveFilters = q.trim() !== '' || cat !== 'all'
  const clearFilters = () => { setQ(''); setCat('all') }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="flex items-center gap-3 text-2xl font-bold text-foreground sm:text-3xl">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 sv-glow">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              Scenarios
            </h1>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Browse real-world technology scenarios shared by engineers worldwide. Filter by category, sort by impact, and learn from lived experience.
            </p>
          </div>
          <Button size="sm" onClick={() => setComposer(true)} className="gap-1.5 bg-primary hover:bg-primary/90 sv-glow">
            <Plus className="h-4 w-4" /> Share a Scenario
          </Button>
        </div>

        {/* Result count */}
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>
            {isLoading ? 'Loading…' : `${formatNumber(scenarios.length)} scenario${scenarios.length === 1 ? '' : 's'}`}
            {hasActiveFilters && ' matched'}
          </span>
          {hasActiveFilters && (
            <button onClick={clearFilters} className="flex items-center gap-1 rounded-full border border-border bg-secondary/40 px-2 py-0.5 text-[10px] text-foreground transition hover:bg-secondary">
              <X className="h-2.5 w-2.5" /> Clear filters
            </button>
          )}
        </div>
      </motion.div>

      {/* Sticky filter bar */}
      <div className="sticky top-16 z-30 -mx-4 mb-6 border-b border-border/60 bg-background/80 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative min-w-[200px] flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search scenarios, technologies, lessons…"
              className="border-border bg-secondary/40 pl-9 pr-9"
            />
            {q && (
              <button onClick={() => setQ('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-1 rounded-lg border border-border bg-secondary/40 p-0.5">
            {SORTS.map((s) => (
              <button
                key={s.key}
                onClick={() => setSort(s.key)}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-medium transition',
                  sort === s.key ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* View toggle */}
          <div className="flex items-center gap-0.5 rounded-lg border border-border bg-secondary/40 p-0.5">
            <button onClick={() => setViewMode('grid')} className={cn('grid h-7 w-7 place-items-center rounded-md transition', view === 'grid' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground')} title="Grid view">
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button onClick={() => setViewMode('list')} className={cn('grid h-7 w-7 place-items-center rounded-md transition', view === 'list' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground')} title="List view">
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
                'flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition',
                cat === c.key
                  ? 'border-primary/50 bg-primary/10 text-foreground'
                  : 'border-border bg-secondary/40 text-muted-foreground hover:text-foreground',
              )}
            >
              <c.icon className="h-3 w-3" />
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <ScenarioGridSkeleton key="skeleton" count={9} />
        ) : scenarios.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="sv-card flex flex-col items-center justify-center gap-4 rounded-2xl py-20 text-center"
          >
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 sv-glow">
              <Flame className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                {hasActiveFilters ? 'No scenarios match your filters' : 'No scenarios yet'}
              </h3>
              <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                {hasActiveFilters
                  ? 'Try adjusting your search or category filter to find what you’re looking for.'
                  : 'Be the first to share a real-world technology scenario with the network.'}
              </p>
            </div>
            {hasActiveFilters ? (
              <Button variant="outline" onClick={clearFilters} className="gap-1.5 border-border">
                <X className="h-4 w-4" /> Clear filters
              </Button>
            ) : (
              <Button onClick={() => setComposer(true)} className="gap-1.5 bg-primary hover:bg-primary/90">
                <Plus className="h-4 w-4" /> Share a Scenario
              </Button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key={`${view}-${q}-${cat}-${sort}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={cn(
              'grid gap-4',
              view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1',
            )}
          >
            {scenarios.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.03, 0.3) }}
              >
                <ScenarioCard scenario={s} onClick={() => openScenario(s.id)} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
