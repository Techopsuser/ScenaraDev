'use client'

import { cn } from '@/lib/utils'
import { Eye, Flame, MessageSquare, ArrowBigUp } from 'lucide-react'
import { TechBadge } from './tech-logo'
import { DifficultyBadge, CategoryBadge } from './badges'
import { UserAvatar } from './user-avatar'
import { timeAgo } from '@/lib/utils-game'

export interface ScenarioCardData {
  id: string
  title: string
  summary: string
  category: string
  difficulty: string
  views: number
  upvotes: number
  createdAt: string | Date
  riskScore: number
  complexityScore: number
  technologyScore: number
  learningScore: number
  securityScore: number
  aiConfidence: number
  author: { id: string; name: string | null; image: string | null; title: string | null; level: number | null }
  technologies: { slug: string; name: string; color: string | null }[]
  _count?: { solutions: number; comments: number }
}

export function ScenarioCard({ scenario, onClick, className }: {
  scenario: ScenarioCardData
  onClick?: () => void
  className?: string
}) {
  const dnaAvg = Math.round(
    (scenario.riskScore + scenario.complexityScore + scenario.technologyScore + scenario.learningScore + scenario.securityScore + scenario.aiConfidence) / 6,
  )
  return (
    <article
      onClick={onClick}
      className={cn(
        'sv-card sv-card-hover group relative flex flex-col gap-3 overflow-hidden rounded-xl p-5',
        onClick && 'cursor-pointer',
        className,
      )}
    >
      {/* Subtle gradient accent bar at top */}
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CategoryBadge category={scenario.category} />
          <DifficultyBadge difficulty={scenario.difficulty} />
        </div>
        <div className="flex items-center gap-1 rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5">
          <span className="text-[10px] uppercase tracking-wide text-primary/80">DNA</span>
          <span className="font-mono text-sm font-bold text-primary">{dnaAvg}</span>
        </div>
      </div>

      <div>
        <h3 className="line-clamp-2 text-base font-semibold leading-snug text-foreground transition group-hover:text-primary">
          {scenario.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{scenario.summary}</p>
      </div>

      {scenario.technologies.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {scenario.technologies.slice(0, 5).map((t) => (
            <TechBadge key={t.slug} slug={t.slug} name={t.name} color={t.color || undefined} size="sm" />
          ))}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-3">
        <div className="flex items-center gap-2">
          <UserAvatar name={scenario.author.name} image={scenario.author.image} level={scenario.author.level} size={26} />
          <div className="leading-tight">
            <p className="text-xs font-medium text-foreground/90">{scenario.author.name}</p>
            <p className="text-[10px] text-muted-foreground">{scenario.author.title || 'Engineer'}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1"><ArrowBigUp className="h-3.5 w-3.5" />{scenario.upvotes}</span>
          <span className="flex items-center gap-1"><MessageSquare className="h-3.5 w-3.5" />{scenario._count?.solutions || 0}</span>
          <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{scenario.views}</span>
          <span className="flex items-center gap-1"><Flame className="h-3.5 w-3.5 text-primary" />{timeAgo(scenario.createdAt)}</span>
        </div>
      </div>
    </article>
  )
}
