'use client'

import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { TechLogo } from './tech-logo'
import { CategoryBadge, DifficultyBadge } from './badges'
import { useAppStore } from '@/lib/store'
import { timeAgo } from '@/lib/utils-game'
import { History, ArrowRight, Loader2 } from 'lucide-react'

export function ContinueReading() {
  const { openScenario } = useAppStore()

  const { data, isLoading } = useQuery({
    queryKey: ['recent'],
    queryFn: async () => (await fetch('/api/recent').then((r) => r.json())),
  })

  const recent: any[] = data?.recent || []

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 py-2 text-xs text-muted-foreground">
        <Loader2 className="h-3 w-3 animate-spin" /> Loading...
      </div>
    )
  }

  if (recent.length === 0) return null

  return (
    <div className="sv-card rounded-xl p-4">
      <div className="mb-3 flex items-center gap-2">
        <History className="h-4 w-4 text-primary" />
        <h3 className="text-sm font-semibold text-foreground">Continue Reading</h3>
      </div>
      <div className="space-y-2">
        {recent.slice(0, 4).map((s, i) => (
          <motion.button
            key={s.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => openScenario(s.id)}
            className="sv-card-hover group flex w-full items-center gap-3 rounded-lg border border-border bg-background/40 p-2.5 text-left transition"
          >
            <div className="flex flex-col items-center rounded-md border border-primary/30 bg-primary/10 px-1.5 py-1">
              <span className="text-[8px] uppercase text-primary/70">DNA</span>
              <span className="font-mono text-xs font-bold text-primary">{s.riskScore}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-1 text-xs font-medium text-foreground">{s.title}</p>
              <div className="mt-1 flex items-center gap-1.5">
                {s.technologies.slice(0, 2).map((t: any) => (
                  <TechLogo key={t.slug} slug={t.slug} color={t.color || undefined} size={12} />
                ))}
                <span className="text-[10px] text-muted-foreground">viewed {timeAgo(s.viewedAt)}</span>
              </div>
            </div>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
          </motion.button>
        ))}
      </div>
    </div>
  )
}
