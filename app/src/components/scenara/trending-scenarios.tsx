'use client'

import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { TechLogo } from './tech-logo'
import { useAppStore } from '@/lib/store'
import { Flame, ArrowRight, Loader2 } from 'lucide-react'

// Shows scenarios with highest upvote velocity (top rated)
export function TrendingScenarios() {
  const { openScenario } = useAppStore()

  const { data, isLoading } = useQuery({
    queryKey: ['trending-scenarios'],
    queryFn: async () => {
      const res = await fetch('/api/scenarios?sort=upvotes&limit=4')
      return (await res.json()) as { scenarios: any[] }
    },
  })

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 py-2 text-xs text-muted-foreground">
        <Loader2 className="h-3 w-3 animate-spin" /> Loading...
      </div>
    )
  }

  const trending = data?.scenarios || []
  if (trending.length === 0) return null

  return (
    <div className="space-y-2">
      {trending.map((s, i) => (
        <motion.button
          key={s.id}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
          onClick={() => openScenario(s.id)}
          className="sv-card-hover group flex w-full items-center gap-3 rounded-lg border border-border bg-background/40 p-2.5 text-left transition"
        >
          <div className="flex h-8 w-8 shrink-0 flex-col items-center justify-center rounded-md bg-gradient-to-br from-primary/20 to-transparent">
            <Flame className="h-3.5 w-3.5 text-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="line-clamp-1 text-xs font-medium text-foreground">{s.title}</p>
            <div className="mt-1 flex items-center gap-1.5">
              {s.technologies?.slice(0, 2).map((t: any) => (
                <TechLogo key={t.slug} slug={t.slug} color={t.color || undefined} size={12} />
              ))}
              <span className="text-[10px] text-muted-foreground">↑ {s.upvotes} · {s.views} views</span>
            </div>
          </div>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
        </motion.button>
      ))}
    </div>
  )
}
