'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { TECH_REGISTRY, TECH_CATEGORIES, type TechCategory } from '@/lib/tech-registry'
import { TechLogo } from '../tech-logo'
import { useAppStore } from '@/lib/store'
import { Globe, Search, Flame } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

export function UniverseView() {
  const { openTech } = useAppStore()
  const [active, setActive] = useState<TechCategory | 'all'>('all')
  const [q, setQ] = useState('')

  const filtered = TECH_REGISTRY.filter((t) => {
    if (active !== 'all' && t.category !== active) return false
    if (q && !t.name.toLowerCase().includes(q.toLowerCase())) return false
    return true
  })

  // Group by category for the "universe" layout
  const grouped = TECH_CATEGORIES.map((c) => ({ ...c, techs: filtered.filter((t) => t.category === c.key) })).filter((g) => g.techs.length > 0)

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground">
          <Globe className="h-6 w-6 text-primary" /> Technology Universe Map
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Explore 320+ technologies across 18 categories in the global engineering ecosystem.</p>
      </div>

      {/* Central universe visualization */}
      <div className="relative mb-8 overflow-hidden rounded-2xl sv-card p-8">
        <div className="pointer-events-none absolute inset-0 sv-grid-bg opacity-30" />
        <div className="relative flex flex-wrap items-center justify-center gap-6">
          {TECH_CATEGORIES.map((c, i) => (
            <motion.div
              key={c.key}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
              className="flex flex-col items-center gap-2"
            >
              <div
                className="grid h-20 w-20 place-items-center rounded-full border-2 transition hover:scale-110"
                style={{ borderColor: `${c.color}50`, background: `${c.color}10`, boxShadow: `0 0 30px ${c.color}30` }}
              >
                <span className="text-2xl font-bold" style={{ color: c.color }}>{TECH_REGISTRY.filter((t) => t.category === c.key).length}</span>
              </div>
              <span className="text-xs font-medium text-foreground">{c.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <button onClick={() => setActive('all')} className={cn('rounded-full border px-3 py-1 text-xs font-medium transition', active === 'all' ? 'border-primary/50 bg-primary/10 text-foreground' : 'border-border bg-secondary/30 text-muted-foreground hover:text-foreground')}>All</button>
          {TECH_CATEGORIES.map((c) => (
            <button key={c.key} onClick={() => setActive(c.key)} className={cn('flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition', active === c.key ? 'border-primary/50 bg-primary/10 text-foreground' : 'border-border bg-secondary/30 text-muted-foreground hover:text-foreground')}>
              <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />{c.label}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search technologies..." className="w-56 bg-secondary/40 pl-9" />
        </div>
      </div>

      <div className="space-y-8">
        {grouped.map((g) => (
          <div key={g.key}>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ background: g.color }} />
              <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground">{g.label}</h2>
              <span className="text-xs text-muted-foreground">{g.techs.length} technologies</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
              {g.techs.map((t, i) => (
                <motion.button
                  key={t.slug}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.02 }}
                  onClick={() => openTech(t.slug)}
                  className="sv-card sv-card-hover relative flex flex-col items-center gap-2 rounded-xl p-4 text-center"
                >
                  {t.trending && (
                    <span className="absolute right-1.5 top-1.5 flex items-center gap-0.5 rounded-full bg-primary/15 px-1.5 py-0.5 text-[8px] font-bold uppercase text-primary">
                      <Flame className="h-2.5 w-2.5" /> Hot
                    </span>
                  )}
                  <TechLogo slug={t.slug} color={t.color} size={40} />
                  <p className="text-xs font-medium text-foreground">{t.name}</p>
                  <p className="line-clamp-2 text-[10px] leading-tight text-muted-foreground">{t.description}</p>
                </motion.button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
