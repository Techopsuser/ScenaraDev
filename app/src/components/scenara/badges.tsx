'use client'

import { cn } from '@/lib/utils'

const DIFFICULTY_STYLES: Record<string, string> = {
  beginner: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  intermediate: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  advanced: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
  expert: 'bg-primary/15 text-primary border-primary/40',
}

const CATEGORY_STYLES: Record<string, string> = {
  incident: 'bg-red-500/15 text-red-400 border-red-500/30',
  architecture: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  migration: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  optimization: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  security: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  deployment: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
  failure: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
  recovery: 'bg-teal-500/15 text-teal-400 border-teal-500/30',
}

export function DifficultyBadge({ difficulty, className }: { difficulty: string; className?: string }) {
  return (
    <span className={cn('inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide', DIFFICULTY_STYLES[difficulty] || DIFFICULTY_STYLES.intermediate, className)}>
      {difficulty}
    </span>
  )
}

export function CategoryBadge({ category, className }: { category: string; className?: string }) {
  return (
    <span className={cn('inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide', CATEGORY_STYLES[category] || 'bg-secondary text-muted-foreground border-border', className)}>
      {category}
    </span>
  )
}
