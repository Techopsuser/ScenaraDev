'use client'

import { useQuery } from '@tanstack/react-query'
import { ScenarioCard, type ScenarioCardData } from '../scenario-card'
import { TechLogo } from '../tech-logo'
import { TECH_BY_SLUG } from '@/lib/tech-registry'
import { useAppStore } from '@/lib/store'
import { ArrowLeft, Server, Flame, Network } from 'lucide-react'
import { AnimatedNumber } from '../animated-number'

export function TechStackView({ techSlug }: { techSlug: string }) {
  const { setView } = useAppStore()
  const tech = TECH_BY_SLUG[techSlug]

  const { data } = useQuery({
    queryKey: ['tech-scenarios', techSlug],
    queryFn: async () => (await fetch(`/api/technologies/${techSlug}`).then((r) => r.json())),
  })

  const scenarios: ScenarioCardData[] = (data?.scenarios || []).map((s: any) => ({
    ...s,
    technologies: s.technologies || [],
    _count: { solutions: s._count?.solutions || 0, comments: 0 },
  }))

  if (!tech) return <div className="p-10 text-center text-muted-foreground">Technology not found.</div>

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <button onClick={() => setView('universe')} className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to Universe
      </button>

      <div className="sv-card mb-6 flex flex-wrap items-center gap-4 rounded-2xl p-6">
        <div className="relative">
          <div className="absolute inset-0 rounded-xl bg-primary/20 blur-lg" />
          <div className="relative grid h-16 w-16 place-items-center rounded-xl border border-border bg-background">
            <TechLogo slug={tech.slug} color={tech.color} size={44} />
          </div>
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-foreground">{tech.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{tech.description}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="rounded-md border border-border px-2 py-0.5 text-[11px] capitalize text-muted-foreground">{tech.category}</span>
            <span className="rounded-md border border-border px-2 py-0.5 text-[11px] text-muted-foreground" style={{ color: tech.color }}>Brand #{tech.color}</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-primary"><AnimatedNumber value={scenarios.length} /></div>
            <div className="text-[10px] text-muted-foreground">Scenarios</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-foreground"><AnimatedNumber value={scenarios.reduce((a, s) => a + s.views, 0)} format={(n) => n >= 1000 ? (n / 1000).toFixed(1) + 'K' : String(n)} /></div>
            <div className="text-[10px] text-muted-foreground">Views</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-foreground"><AnimatedNumber value={scenarios.reduce((a, s) => a + s.upvotes, 0)} /></div>
            <div className="text-[10px] text-muted-foreground">Upvotes</div>
          </div>
        </div>
      </div>

      <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
        <Flame className="h-5 w-5 text-primary" /> Top Scenarios
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {scenarios.map((s) => (
          <ScenarioCard key={s.id} scenario={s} onClick={() => useAppStore.getState().openScenario(s.id)} />
        ))}
      </div>
      {scenarios.length === 0 && (
        <div className="sv-card rounded-xl p-10 text-center text-muted-foreground">
          No scenarios yet for {tech.name}. Be the first to share one!
        </div>
      )}
    </div>
  )
}
