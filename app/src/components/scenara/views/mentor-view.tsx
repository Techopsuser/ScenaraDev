'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import { GraduationCap, Sparkles, Loader2, Target, BookOpen, CheckCircle2, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'

const GOALS = ['Master Kubernetes security', 'Become an AWS Solutions Architect', 'Learn zero-trust networking', 'Master LLM fine-tuning', 'Advanced Terraform', 'Site Reliability Engineering']

export function MentorView() {
  const [goal, setGoal] = useState('')
  const [level, setLevel] = useState('beginner')
  const [plan, setPlan] = useState<{ milestones: { title: string; description: string }[] } | null>(null)

  const mut = useMutation({
    mutationFn: async () => {
      const res = await fetch('/api/ai/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal: goal || GOALS[0], level }),
      }).then((r) => r.json())
      return res
    },
    onSuccess: (d) => {
      setPlan(d.plan)
      toast.success('Your personalized learning journey is ready!')
    },
    onError: () => toast.error('Failed to generate plan'),
  })

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground">
          <GraduationCap className="h-6 w-6 text-primary" /> AI Technology Mentor
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Personalized learning journeys that track your growth across any technology domain.</p>
      </div>

      <div className="sv-card rounded-2xl p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Your learning goal</Label>
            <Input value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="e.g. Master Kubernetes security" className="bg-background" />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {GOALS.slice(0, 3).map((g) => (
                <button key={g} onClick={() => setGoal(g)} className="rounded-full border border-border bg-secondary/40 px-2 py-0.5 text-[10px] text-muted-foreground hover:text-foreground">{g}</button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Current level</Label>
            <select value={level} onChange={(e) => setLevel(e.target.value)} className="w-full rounded-md border border-border bg-background px-2 py-2 text-sm">
              <option value="beginner">Beginner — new to the field</option>
              <option value="intermediate">Intermediate — some hands-on</option>
              <option value="advanced">Advanced — production experience</option>
              <option value="expert">Expert — deep specialization</option>
            </select>
          </div>
        </div>
        <Button onClick={() => mut.mutate()} disabled={mut.isPending} className="mt-4 gap-1.5 bg-primary hover:bg-primary/90">
          {mut.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} Generate My Learning Journey
        </Button>
      </div>

      {plan && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6 sv-card rounded-2xl p-6">
          <div className="mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            <h2 className="text-base font-semibold text-foreground">Your Personalized Journey</h2>
          </div>
          <div className="relative space-y-4 pl-6">
            <div className="absolute left-2 top-2 bottom-2 w-px bg-border" />
            {plan.milestones.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="relative">
                <div className="absolute -left-[18px] top-1.5 grid h-4 w-4 place-items-center rounded-full border-2 border-primary bg-background">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                </div>
                <div className="rounded-lg border border-border bg-background/40 p-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[10px] font-bold text-primary">MILESTONE {i + 1}</span>
                    <h3 className="text-sm font-semibold text-foreground">{m.title}</h3>
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground">{m.description}</p>
                  <div className="mt-2 flex items-center gap-3 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" /> Theory + Practice</span>
                    <span className="flex items-center gap-1"><TrendingUp className="h-3 w-3" /> {20 + i * 15}% progress unlocked</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
