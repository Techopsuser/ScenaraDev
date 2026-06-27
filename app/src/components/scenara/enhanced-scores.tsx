'use client'

import { motion } from 'framer-motion'
import { ENHANCED_META, computeEnhancedScores } from '@/lib/enhanced-scores'
import { Lightbulb } from 'lucide-react'

export function EnhancedScoresCard({ scenario }: {
  scenario: {
    title: string
    summary: string
    content: string
    category: string
    difficulty: string
    views: number
    upvotes: number
    solutions?: any[]
    technologies?: any[]
  }
}) {
  const scores = computeEnhancedScores({
    title: scenario.title,
    summary: scenario.summary,
    content: scenario.content,
    category: scenario.category,
    difficulty: scenario.difficulty,
    views: scenario.views,
    upvotes: scenario.upvotes,
    solutions: scenario.solutions,
    technologies: scenario.technologies,
  })

  const avg = Math.round((scores.innovationScore + scores.feasibilityScore + scores.marketImpactScore + scores.technologyMaturityScore) / 4)

  return (
    <div className="sv-card rounded-xl p-5">
      <div className="mb-3 flex items-center gap-2">
        <Lightbulb className="h-4 w-4 text-primary" />
        <h3 className="text-sm font-semibold text-foreground">Strategic Scores</h3>
        <div className="ml-auto flex items-center gap-1 rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5">
          <span className="text-[10px] uppercase text-primary/70">Avg</span>
          <span className="font-mono text-sm font-bold text-primary">{avg}</span>
        </div>
      </div>
      <div className="space-y-2.5">
        {ENHANCED_META.map((m, i) => {
          const val = (scores as any)[m.key] as number
          return (
            <div key={m.key}>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-foreground/80">
                  <span>{m.icon}</span>
                  {m.label}
                </span>
                <span className="font-mono font-semibold text-foreground">{val}</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${val}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{ background: m.color, boxShadow: `0 0 8px ${m.color}80` }}
                />
              </div>
            </div>
          )
        })}
      </div>
      <p className="mt-3 border-t border-border/60 pt-2 text-[10px] text-muted-foreground">
        Computed from content analysis + engagement metrics. Innovation, Feasibility, Market Impact & Technology Maturity.
      </p>
    </div>
  )
}
