'use client'

import { cn } from '@/lib/utils'

const DNA_META = [
  { key: 'riskScore', label: 'Risk', color: '#ef4444', icon: '⚠' },
  { key: 'complexityScore', label: 'Complexity', color: '#f59e0b', icon: '⟁' },
  { key: 'technologyScore', label: 'Technology', color: '#3b82f6', icon: '⚙' },
  { key: 'learningScore', label: 'Learning Value', color: '#10b981', icon: '✦' },
  { key: 'securityScore', label: 'Security', color: '#eab308', icon: '⛨' },
  { key: 'aiConfidence', label: 'AI Confidence', color: '#E50914', icon: '✺' },
] as const

export function DNAStrip({ scenario, compact = false, className }: {
  scenario: { riskScore: number; complexityScore: number; technologyScore: number; learningScore: number; securityScore: number; aiConfidence: number }
  compact?: boolean
  className?: string
}) {
  return (
    <div className={cn('grid gap-2', compact ? 'grid-cols-6' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6', className)}>
      {DNA_META.map((m) => {
        const val = (scenario as any)[m.key] as number
        return (
          <div key={m.key} className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-wide text-muted-foreground">
              <span className="flex items-center gap-1">
                <span style={{ color: m.color }}>{m.icon}</span>
                {compact ? m.label.split(' ')[0] : m.label}
              </span>
              <span className="font-mono font-semibold text-foreground">{val}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${val}%`, background: m.color, boxShadow: `0 0 8px ${m.color}80` }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function DNARadial({ scenario, size = 180 }: {
  scenario: { riskScore: number; complexityScore: number; technologyScore: number; learningScore: number; securityScore: number; aiConfidence: number }
  size?: number
}) {
  const values = DNA_META.map((m) => (scenario as any)[m.key] as number)
  const center = size / 2
  const radius = size / 2 - 28
  const angleStep = (Math.PI * 2) / values.length

  const point = (val: number, i: number) => {
    const a = i * angleStep - Math.PI / 2
    const r = (val / 100) * radius
    return [center + Math.cos(a) * r, center + Math.sin(a) * r]
  }

  const polygon = values.map((v, i) => point(v, i).join(',')).join(' ')
  const gridLevels = [25, 50, 75, 100]

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full" style={{ maxWidth: size }}>
      {gridLevels.map((lvl) => (
        <polygon
          key={lvl}
          points={DNA_META.map((_, i) => point(lvl, i).join(',')).join(' ')}
          fill="none"
          stroke="#252525"
          strokeWidth="1"
        />
      ))}
      {DNA_META.map((_, i) => {
        const [x, y] = point(100, i)
        return <line key={i} x1={center} y1={center} x2={x} y2={y} stroke="#252525" strokeWidth="1" />
      })}
      <polygon points={polygon} fill="rgba(229,9,20,0.18)" stroke="#E50914" strokeWidth="2" />
      {values.map((v, i) => {
        const [x, y] = point(v, i)
        return <circle key={i} cx={x} cy={y} r="3" fill={DNA_META[i].color} />
      })}
      {DNA_META.map((m, i) => {
        const [x, y] = point(118, i)
        return (
          <text key={m.key} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="fill-muted-foreground" style={{ fontSize: 9, fontWeight: 600 }}>
            {m.label.split(' ')[0]}
          </text>
        )
      })}
    </svg>
  )
}
