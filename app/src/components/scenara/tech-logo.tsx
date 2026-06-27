'use client'

import { cn } from '@/lib/utils'
import { SKILL_BY_SLUG, SKILL_CATEGORIES } from '@/lib/tech-registry'

// Renders a skill logo — uses emoji + colored background for skills.
export function TechLogo({ slug, name, color, className, size = 24 }: {
  slug?: string
  name?: string
  color?: string
  className?: string
  size?: number
}) {
  const def = slug ? SKILL_BY_SLUG[slug] : undefined
  const emoji = def?.emoji || '🔧'
  const brand = color || def?.color || '#888'
  const label = def?.name || name || slug || 'skill'

  return (
    <span
      className={cn('inline-flex items-center justify-center rounded-md', className)}
      style={{ width: size, height: size, background: `${brand}20` }}
      title={label}
    >
      <span style={{ fontSize: size * 0.5, lineHeight: 1 }}>{emoji}</span>
    </span>
  )
}

export function TechBadge({ slug, name, color, onClick, size = 'md' }: {
  slug?: string
  name?: string
  color?: string
  onClick?: () => void
  size?: 'sm' | 'md'
}) {
  const def = slug ? SKILL_BY_SLUG[slug] : undefined
  const label = def?.name || name || slug
  const brand = color || def?.color || '#888'
  const emoji = def?.emoji || '🔧'
  const dims = size === 'sm' ? { px: 'px-2 py-0.5', text: 'text-[11px]' } : { px: 'px-2.5 py-1', text: 'text-xs' }
  return (
    <button
      onClick={onClick}
      disabled={!onClick}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 font-medium text-foreground/90',
        dims.px, dims.text,
        onClick && 'transition hover:border-primary/50 hover:bg-secondary',
      )}
    >
      <span style={{ fontSize: 12 }}>{emoji}</span>
      <span>{label}</span>
    </button>
  )
}
