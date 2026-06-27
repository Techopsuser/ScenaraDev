'use client'

import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { TechLogo } from '../tech-logo'
import { AnimatedNumber } from '../animated-number'
import { useAppStore } from '@/lib/store'
import { TECH_REGISTRY, TECH_CATEGORIES } from '@/lib/tech-registry'
import { Network } from 'lucide-react'

// A force-layout-style knowledge graph rendered statically (no physics lib needed).
export function KnowledgeGraphView() {
  const { openTech } = useAppStore()

  const { data: graph } = useQuery({
    queryKey: ['graph-stats'],
    queryFn: async () => (await fetch('/api/stats/graph').then((r) => r.json())),
  })

  // Place category clusters in a circle, tech nodes around each cluster.
  const center = { x: 400, y: 300 }
  const clusterRadius = 160
  const techRadius = 70

  const clusters = TECH_CATEGORIES.map((c, i) => {
    const angle = (i / TECH_CATEGORIES.length) * Math.PI * 2 - Math.PI / 2
    const x = center.x + Math.cos(angle) * clusterRadius
    const y = center.y + Math.sin(angle) * clusterRadius
    const techs = TECH_REGISTRY.filter((t) => t.category === c.key).slice(0, 5)
    return { ...c, x, y, techs }
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground">
          <Network className="h-6 w-6 text-primary" /> Global Technology Knowledge Graph
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Visualize connections between technologies, incidents, architectures, companies, solutions, and security events.</p>
      </div>

      <div className="sv-card relative overflow-hidden rounded-2xl p-4">
        <div className="pointer-events-none absolute inset-0 sv-grid-bg opacity-20" />
        <svg viewBox="0 0 800 600" className="relative w-full" style={{ maxHeight: '70vh' }}>
          {/* Lines from center to clusters */}
          {clusters.map((c, i) => (
            <line key={i} x1={center.x} y1={center.y} x2={c.x} y2={c.y} stroke={c.color} strokeWidth="1.5" strokeOpacity="0.4" />
          ))}
          {/* Lines from cluster to techs */}
          {clusters.map((c) =>
            c.techs.map((t, i) => {
              const a = (i / c.techs.length) * Math.PI * 2
              const x = c.x + Math.cos(a) * techRadius
              const y = c.y + Math.sin(a) * techRadius
              return <line key={`${c.key}-${t.slug}`} x1={c.x} y1={c.y} x2={x} y2={y} stroke={c.color} strokeWidth="1" strokeOpacity="0.25" />
            }),
          )}

          {/* Center node */}
          <circle cx={center.x} cy={center.y} r="36" fill="#E50914" fillOpacity="0.2" stroke="#E50914" strokeWidth="2" />
          <text x={center.x} y={center.y - 4} textAnchor="middle" className="fill-white" style={{ fontSize: 11, fontWeight: 700 }}>SV AI</text>
          <text x={center.x} y={center.y + 10} textAnchor="middle" className="fill-muted-foreground" style={{ fontSize: 8 }}>core</text>

          {/* Cluster nodes */}
          {clusters.map((c) => (
            <g key={c.key}>
              <motion.circle
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                cx={c.x} cy={c.y} r="22" fill={c.color} fillOpacity="0.2" stroke={c.color} strokeWidth="2"
              />
              <text x={c.x} y={c.y + 3} textAnchor="middle" className="fill-white" style={{ fontSize: 8, fontWeight: 700 }}>{c.label.slice(0, 4)}</text>
              {/* Tech nodes */}
              {c.techs.map((t, i) => {
                const a = (i / c.techs.length) * Math.PI * 2
                const x = c.x + Math.cos(a) * techRadius
                const y = c.y + Math.sin(a) * techRadius
                return (
                  <g key={t.slug} className="cursor-pointer" onClick={() => openTech(t.slug)}>
                    <circle cx={x} cy={y} r="12" fill="#161616" stroke={c.color} strokeWidth="1.5" />
                    <foreignObject x={x - 9} y={y - 9} width="18" height="18">
                      <div className="flex h-full w-full items-center justify-center">
                        <TechLogo slug={t.slug} color={t.color} size={16} />
                      </div>
                    </foreignObject>
                    <title>{t.name}</title>
                  </g>
                )
              })}
            </g>
          ))}
        </svg>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Nodes', value: graph?.nodes ?? 0, color: '#E50914' },
          { label: 'Edges', value: graph?.edges ?? 0, color: '#10b981' },
          { label: 'Clusters', value: graph?.clusters ?? TECH_CATEGORIES.length, color: '#00B8FF' },
          { label: 'Technologies', value: graph?.technologies ?? 0, color: '#FFAB00' },
        ].map((s) => (
          <div key={s.label} className="sv-card rounded-xl p-4 text-center">
            <div className="text-2xl font-bold" style={{ color: s.color }}>
              {graph ? <AnimatedNumber value={s.value} /> : '—'}
            </div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
