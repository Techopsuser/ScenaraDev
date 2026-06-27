'use client'

import { useQuery } from '@tanstack/react-query'
import { TechLogo } from './tech-logo'
import { DifficultyBadge } from './badges'
import { useAppStore } from '@/lib/store'
import { timeAgo } from '@/lib/utils-game'
import { ArrowUp, Eye, Network, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'

export function RelatedScenarios({ scenarioId }: { scenarioId: string }) {
  const { openScenario } = useAppStore()

  const { data, isLoading } = useQuery({
    queryKey: ['related', scenarioId],
    queryFn: async () => (await fetch(`/api/scenarios/${scenarioId}/related`).then((r) => r.json())),
  })

  const related: any[] = data?.related || []

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-6 text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" />
      </div>
    )
  }

  if (related.length === 0) {
    return (
      <p className="py-3 text-xs text-muted-foreground">
        No related scenarios yet. Be the first to share one in this domain.
      </p>
    )
  }

  return (
    <div className="space-y-2">
      {related.map((s, i) => (
        <motion.button
          key={s.id}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.06 }}
          onClick={() => openScenario(s.id)}
          className="sv-card-hover w-full rounded-lg border border-border bg-background/40 p-2.5 text-left transition"
        >
          <div className="flex items-start gap-2">
            <div className="flex flex-col items-center rounded-md border border-primary/30 bg-primary/10 px-1.5 py-1">
              <span className="text-[8px] uppercase text-primary/70">DNA</span>
              <span className="font-mono text-xs font-bold text-primary">{s.riskScore}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-xs font-medium leading-snug text-foreground">{s.title}</p>
              <div className="mt-1.5 flex items-center gap-2">
                {s.technologies.slice(0, 3).map((t: any) => (
                  <TechLogo key={t.slug} slug={t.slug} color={t.color || undefined} size={14} />
                ))}
                <span className="ml-auto flex items-center gap-2 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-0.5"><ArrowUp className="h-2.5 w-2.5" />{s.upvotes}</span>
                  <span className="flex items-center gap-0.5"><Eye className="h-2.5 w-2.5" />{s.views}</span>
                </span>
              </div>
            </div>
          </div>
        </motion.button>
      ))}
    </div>
  )
}
