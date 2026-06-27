'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Sparkles, Loader2, Wand2, Send, ArrowRight } from 'lucide-react'
import { Markdown } from '../markdown'
import { useAppStore } from '@/lib/store'
import { ScenarioCard, type ScenarioCardData } from '../scenario-card'

const INDUSTRIES = ['fintech', 'healthtech', 'ecommerce', 'saas', 'ai', 'media', 'gaming', 'telco']
const SIZES = ['startup', 'smb', 'enterprise']
const CHALLENGES = ['scaling', 'security breach', 'cost optimization', 'migration', 'outage', 'performance', 'data loss', 'compliance']

export function GeneratorView() {
  const { openScenario } = useAppStore()
  const [stack, setStack] = useState('kubernetes,aws,redis')
  const [industry, setIndustry] = useState('fintech')
  const [companySize, setCompanySize] = useState('enterprise')
  const [challenge, setChallenge] = useState('scaling')
  const [result, setResult] = useState<any>(null)

  const mut = useMutation({
    mutationFn: async () => {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stack, industry, companySize, challenge, publish: false }),
      }).then((r) => r.json())
      return res
    },
    onSuccess: (d) => {
      setResult(d.scenario)
      toast.success('Scenario generated!')
    },
    onError: () => toast.error('Generation failed'),
  })

  const publishMut = useMutation({
    mutationFn: async () => {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stack, industry, companySize, challenge, publish: true }),
      }).then((r) => r.json())
      return res
    },
    onSuccess: (d) => {
      toast.success('Scenario published!')
      if (d.publishedId) openScenario(d.publishedId)
    },
  })

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground">
          <Wand2 className="h-6 w-6 text-primary" /> AI Scenario Generator
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Describe your stack, industry & challenge. Get a realistic, detailed scenario in seconds.</p>
      </div>

      <div className="sv-card rounded-2xl p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5 sm:col-span-2">
            <Label className="text-xs text-muted-foreground">Technology stack (comma separated)</Label>
            <Input value={stack} onChange={(e) => setStack(e.target.value)} placeholder="kubernetes,aws,redis" className="bg-background" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Industry</Label>
            <div className="flex flex-wrap gap-1.5">
              {INDUSTRIES.map((c) => (
                <button key={c} onClick={() => setIndustry(c)} className={`rounded-full border px-2.5 py-1 text-xs capitalize transition ${industry === c ? 'border-primary/50 bg-primary/10 text-foreground' : 'border-border bg-secondary/30 text-muted-foreground hover:text-foreground'}`}>{c}</button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Company size</Label>
            <div className="flex flex-wrap gap-1.5">
              {SIZES.map((c) => (
                <button key={c} onClick={() => setCompanySize(c)} className={`rounded-full border px-2.5 py-1 text-xs capitalize transition ${companySize === c ? 'border-primary/50 bg-primary/10 text-foreground' : 'border-border bg-secondary/30 text-muted-foreground hover:text-foreground'}`}>{c}</button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label className="text-xs text-muted-foreground">Challenge</Label>
            <div className="flex flex-wrap gap-1.5">
              {CHALLENGES.map((c) => (
                <button key={c} onClick={() => setChallenge(c)} className={`rounded-full border px-2.5 py-1 text-xs capitalize transition ${challenge === c ? 'border-primary/50 bg-primary/10 text-foreground' : 'border-border bg-secondary/30 text-muted-foreground hover:text-foreground'}`}>{c}</button>
              ))}
            </div>
          </div>
        </div>
        <Button onClick={() => mut.mutate()} disabled={mut.isPending} className="mt-4 gap-1.5 bg-primary hover:bg-primary/90">
          {mut.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} Generate Scenario
        </Button>
      </div>

      {result && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6 sv-card rounded-2xl p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-semibold text-foreground">
              <Sparkles className="h-4 w-4 text-primary" /> Generated Scenario
            </h2>
            <Button size="sm" onClick={() => publishMut.mutate()} disabled={publishMut.isPending} className="gap-1.5 bg-primary hover:bg-primary/90">
              {publishMut.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />} Publish to Network
            </Button>
          </div>
          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-md border border-border px-2 py-0.5 text-[11px] capitalize text-muted-foreground">{result.category}</span>
            <span className="rounded-md border border-border px-2 py-0.5 text-[11px] capitalize text-muted-foreground">{result.difficulty}</span>
          </div>
          <h3 className="text-lg font-bold text-foreground">{result.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{result.summary}</p>
          <div className="mt-4 rounded-lg border border-border bg-background/40 p-4">
            <Markdown content={result.content} />
          </div>
        </motion.div>
      )}
    </div>
  )
}
