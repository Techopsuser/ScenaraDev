'use client'

import { useEffect, useState, useMemo } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Markdown } from '../markdown'
import { DNAStrip, DNARadial } from '../dna'
import { TechBadge } from '../tech-logo'
import { UserAvatar } from '../user-avatar'
import { DifficultyBadge, CategoryBadge } from '../badges'
import { RelatedScenarios } from '../related-scenarios'
import { EnhancedScoresCard } from '../enhanced-scores'
import { CommentThread, buildCommentTree } from '../comment-thread'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAppStore } from '@/lib/store'
import { useAuth } from '@/hooks/use-auth'
import { toast } from 'sonner'
import { timeAgo } from '@/lib/utils-game'
import { cn } from '@/lib/utils'
import {
  ArrowLeft, Eye, ArrowBigUp, ArrowBigDown, MessageSquare, Share2, Bot, Brain, Loader2,
  CheckCircle2, Sparkles, AlertTriangle, ShieldAlert, TrendingUp, DollarSign, BookOpen,
  Lightbulb, Clock, GitBranch, Code2, Send, Bookmark, Activity, Download, ThumbsUp,
} from 'lucide-react'

// Derive a clean @handle from a display name (e.g. "Alex Chen" → "@alexchen").
function handleFromName(name: string | null | undefined): string {
  if (!name) return '@engineer'
  return '@' + name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16) || '@engineer'
}

export function DetailView({ scenarioId }: { scenarioId: string }) {
  const { setView } = useAppStore()
  const { user } = useAuth()
  const qc = useQueryClient()
  const [vote, setVote] = useState(0)
  const [solutionText, setSolutionText] = useState('')
  const [solutionCode, setSolutionCode] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['scenario', scenarioId],
    queryFn: async () => (await fetch(`/api/scenarios/${scenarioId}`).then((r) => r.json())),
  })

  const scenario = data?.scenario

  // Build a threaded comment tree from the flat list (supports unlimited depth).
  const commentTree = useMemo(
    () => buildCommentTree((scenario?.comments || []) as any),
    [scenario?.comments],
  )

  const analyzeMut = useMutation({
    mutationFn: async () => (await fetch(`/api/scenarios/${scenarioId}/analyze`, { method: 'POST' }).then((r) => r.json())),
    onSuccess: (d) => {
      toast.success(d.cached ? 'Loaded cached AI analysis' : 'AI analysis complete')
      qc.invalidateQueries({ queryKey: ['scenario', scenarioId] })
    },
    onError: () => toast.error('AI analysis failed'),
  })

  const voteMut = useMutation({
    mutationFn: async (v: number) => {
      return fetch('/api/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenarioId, value: v }),
      }).then((r) => r.json())
    },
    onSuccess: (d) => setVote(d.vote),
  })

  const submitSolutionMut = useMutation({
    mutationFn: async () => {
      return fetch(`/api/scenarios/${scenarioId}/solutions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: solutionText, codeSnippet: solutionCode, language: 'bash' }),
      }).then((r) => r.json())
    },
    onSuccess: () => {
      toast.success('Solution posted! +80 XP')
      setSolutionText('')
      setSolutionCode('')
      qc.invalidateQueries({ queryKey: ['scenario', scenarioId] })
    },
  })

  // Comments
  const [commentText, setCommentText] = useState('')
  const submitCommentMut = useMutation({
    mutationFn: async () => {
      return fetch(`/api/scenarios/${scenarioId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: commentText }),
      }).then((r) => r.json())
    },
    onSuccess: () => {
      toast.success('Comment posted! +15 XP')
      setCommentText('')
      qc.invalidateQueries({ queryKey: ['scenario', scenarioId] })
    },
  })

  // Bookmark
  const [bookmarked, setBookmarked] = useState(false)
  useEffect(() => {
    fetch(`/api/scenarios/${scenarioId}/bookmark`).then((r) => r.json()).then((d) => setBookmarked(!!d.bookmarked)).catch(() => {})
  }, [scenarioId])
  const bookmarkMut = useMutation({
    mutationFn: async () => fetch(`/api/scenarios/${scenarioId}/bookmark`, { method: 'POST' }).then((r) => r.json()),
    onSuccess: (d) => {
      setBookmarked(d.bookmarked)
      toast.success(d.bookmarked ? 'Saved to bookmarks' : 'Removed from bookmarks')
    },
  })

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="sv-card h-96 animate-pulse rounded-xl" />
      </div>
    )
  }

  if (!scenario) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-20 text-center">
        <p className="text-muted-foreground">Scenario not found.</p>
        <Button onClick={() => setView('dashboard')} className="mt-4">Back to dashboard</Button>
      </div>
    )
  }

  const analysis = scenario.aiAnalysis ? JSON.parse(scenario.aiAnalysis) : null

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <button onClick={() => setView('dashboard')} className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to intelligence feed
      </button>

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="sv-card rounded-2xl p-6">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryBadge category={scenario.category} />
          <DifficultyBadge difficulty={scenario.difficulty} />
          {scenario.industry && <span className="rounded-md border border-border px-2 py-0.5 text-[11px] text-muted-foreground">{scenario.industry}</span>}
          {scenario.companySize && <span className="rounded-md border border-border px-2 py-0.5 text-[11px] text-muted-foreground">{scenario.companySize}</span>}
          <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" /> {timeAgo(scenario.createdAt)}
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-bold leading-tight text-foreground sm:text-3xl">{scenario.title}</h1>
        <p className="mt-2 text-muted-foreground">{scenario.summary}</p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
          <div className="flex items-center gap-3">
            <UserAvatar name={scenario.author.name} image={scenario.author.image} level={scenario.author.level} size={36} />
            <div>
              <p className="text-sm font-semibold text-foreground">{scenario.author.name}</p>
              <p className="text-xs text-muted-foreground">{scenario.author.title}{scenario.author.company ? ` · ${scenario.author.company}` : ''}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" /> {scenario.views}</span>
            <span className="flex items-center gap-1"><MessageSquare className="h-3.5 w-3.5" /> {scenario.solutions.length}</span>
          </div>
        </div>

        {scenario.technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {scenario.technologies.map((t: any) => (
              <TechBadge key={t.slug} slug={t.slug} name={t.name} color={t.color || undefined} />
            ))}
          </div>
        )}
      </motion.div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* Main column */}
        <div className="space-y-6">
          {/* Action bar */}
          <div className="sv-card flex items-center justify-between gap-3 rounded-xl p-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => voteMut.mutate(vote === 1 ? 0 : 1)}
                className={cn('flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-sm transition', vote === 1 ? 'border-primary/50 bg-primary/15 text-primary' : 'border-border text-muted-foreground hover:text-foreground')}
              >
                <ArrowBigUp className="h-4 w-4" /> {scenario.upvotes + vote}
              </button>
              <button
                onClick={() => voteMut.mutate(-1)}
                className={cn('flex items-center rounded-md border px-2 py-1.5 text-sm transition', vote === -1 ? 'border-blue-500/50 bg-blue-500/15 text-blue-400' : 'border-border text-muted-foreground hover:text-foreground')}
              >
                <ArrowBigDown className="h-4 w-4" />
              </button>
              <Button variant="ghost" size="sm" onClick={() => bookmarkMut.mutate()} className={cn('gap-1.5', bookmarked ? 'text-primary' : 'text-muted-foreground hover:text-foreground')}>
                <Bookmark className={cn('h-4 w-4', bookmarked && 'fill-primary')} />
                {bookmarked ? 'Saved' : 'Save'}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => {
                const url = window.location.href.split('?')[0] + `?s=${scenarioId}`
                navigator.clipboard?.writeText(url)
                toast.success('Link copied to clipboard')
              }} className="gap-1.5 text-muted-foreground hover:text-foreground">
                <Share2 className="h-4 w-4" /> Share
              </Button>
              <Button variant="ghost" size="sm" onClick={() => {
                toast.success('Opening print dialog — save as PDF')
                setTimeout(() => window.print(), 300)
              }} className="gap-1.5 text-muted-foreground hover:text-foreground">
                <Download className="h-4 w-4" /> PDF
              </Button>
            </div>
            <Button
              size="sm"
              onClick={() => analyzeMut.mutate()}
              disabled={analyzeMut.isPending}
              className="gap-1.5 bg-primary hover:bg-primary/90"
            >
              {analyzeMut.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Bot className="h-4 w-4" />}
              {analysis ? 'Re-run AI Analysis' : 'Run AI Analysis'}
            </Button>
          </div>

          {/* Content */}
          <div className="sv-card rounded-xl p-6">
            <Markdown content={scenario.content} />
          </div>

          {/* AI Analysis */}
          {analysis && <AIAnalysisPanel analysis={analysis} />}

          {/* Solutions */}
          <div className="sv-card rounded-xl p-6">
            <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-foreground">
              <Lightbulb className="h-5 w-5 text-primary" /> Solutions
              <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground">{scenario.solutions.length}</span>
            </h2>

            {user && (
              <div className="mb-6 flex gap-3">
                <UserAvatar name={user.name} image={user.image} level={user.level} size={36} />
                <div className="flex-1 space-y-2">
                  <Textarea
                    value={solutionText}
                    onChange={(e) => setSolutionText(e.target.value)}
                    placeholder="Share your approach, root cause, or recommendation..."
                    className="resize-none border-border bg-background/60 text-sm"
                    rows={2}
                  />
                  <Input
                    value={solutionCode}
                    onChange={(e) => setSolutionCode(e.target.value)}
                    placeholder="Optional: code snippet (bash, terraform, yaml...)"
                    className="border-border bg-background/60 font-mono text-xs"
                  />
                  <div className="flex justify-end">
                    <Button
                      size="sm"
                      disabled={!solutionText.trim() || submitSolutionMut.isPending}
                      onClick={() => submitSolutionMut.mutate()}
                      className="gap-1.5 bg-primary hover:bg-primary/90"
                    >
                      {submitSolutionMut.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                      Post Solution
                    </Button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-1">
              {scenario.solutions.map((s: any) => (
                <SolutionCard key={s.id} solution={s} canAccept={scenario.authorId === user?.id} />
              ))}
              {scenario.solutions.length === 0 && (
                <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
                  <Lightbulb className="h-8 w-8 text-muted-foreground/40" />
                  <p className="text-sm text-muted-foreground">Be the first to share a solution.</p>
                </div>
              )}
            </div>
          </div>

          {/* Comments — minimalist social-media style */}
          <div className="sv-card rounded-xl p-6">
            <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-foreground">
              <MessageSquare className="h-5 w-5 text-primary" /> Discussion
              <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground">{scenario.comments?.length || 0}</span>
            </h2>

            {user && (
              <div className="mb-6 flex gap-3 border-b border-border/60 pb-5">
                <UserAvatar name={user.name} image={user.image} level={user.level} size={36} />
                <div className="flex-1 space-y-2">
                  <Textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Add a comment..."
                    className="resize-none border-border bg-background/60 text-sm"
                    rows={2}
                  />
                  <div className="flex justify-end">
                    <Button
                      size="sm"
                      disabled={!commentText.trim() || submitCommentMut.isPending}
                      onClick={() => submitCommentMut.mutate()}
                      className="gap-1.5 bg-primary hover:bg-primary/90"
                    >
                      {submitCommentMut.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                      Post
                    </Button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-5">
              {commentTree.map((c) => (
                <CommentThread key={c.id} comment={c} scenarioId={scenarioId} />
              ))}
              {commentTree.length === 0 && (
                <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
                  <MessageSquare className="h-8 w-8 text-muted-foreground/40" />
                  <p className="text-sm text-muted-foreground">No comments yet. Start the discussion.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar — DNA */}
        <aside className="space-y-4">
          <div className="sv-card rounded-xl p-5">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <Sparkles className="h-4 w-4 text-primary" /> Scenario DNA
            </h3>
            <div className="mx-auto max-w-[200px]">
              <DNARadial scenario={scenario} />
            </div>
            <div className="mt-4">
              <DNAStrip scenario={scenario} />
            </div>
          </div>

          {/* Enhanced strategic scores */}
          <EnhancedScoresCard scenario={scenario} />

          {/* Engagement stats */}
          <div className="sv-card rounded-xl p-5">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <Activity className="h-4 w-4 text-primary" /> Engagement
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <Stat icon={Eye} label="Views" value={scenario.views} />
              <Stat icon={ArrowBigUp} label="Upvotes" value={scenario.upvotes + vote} />
              <Stat icon={MessageSquare} label="Solutions" value={scenario.solutions.length} />
              <Stat icon={MessageSquare} label="Comments" value={scenario.comments?.length || 0} />
            </div>
          </div>

          {scenario.attachments && scenario.attachments !== '[]' && (
            <div className="sv-card rounded-xl p-5">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                <GitBranch className="h-4 w-4 text-primary" /> Attachments
              </h3>
              <div className="space-y-2">
                {JSON.parse(scenario.attachments).map((a: any, i: number) => (
                  <div key={i} className="flex items-center gap-2 rounded-md border border-border bg-background/40 p-2 text-xs">
                    <Code2 className="h-3.5 w-3.5 text-primary" />
                    <span className="flex-1 truncate text-foreground/90">{a.name}</span>
                    <span className="text-muted-foreground">{(a.size / 1024).toFixed(0)}KB</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="sv-card rounded-xl p-5">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <TrendingUp className="h-4 w-4 text-primary" /> Related Intelligence
            </h3>
            <p className="mb-3 text-xs text-muted-foreground">Scenarios connected via shared technologies & category.</p>
            <RelatedScenarios scenarioId={scenarioId} />
          </div>
        </aside>
      </div>
    </div>
  )
}

function AIAnalysisPanel({ analysis }: { analysis: any }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden rounded-xl border border-primary/30 sv-glow">
      {/* Gradient background with glassmorphism */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
      <div className="relative flex items-center gap-2 border-b border-primary/20 bg-primary/10 px-5 py-3 backdrop-blur-sm">
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary/15">
          <Bot className="h-5 w-5 text-primary" />
        </div>
        <h3 className="text-sm font-semibold text-foreground">AI Scenario Intelligence Report</h3>
        <span className="ml-auto flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary">
          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-primary" /> Generated by SCANARA
        </span>
      </div>
      <div className="relative p-5">
        <Tabs defaultValue="summary">
          <TabsList className="flex h-auto flex-wrap gap-1 bg-secondary/40 p-1">
            <TabsTrigger value="summary" className="text-xs">Summary</TabsTrigger>
            <TabsTrigger value="root" className="text-xs">Root Cause</TabsTrigger>
            <TabsTrigger value="risk" className="text-xs">Risk</TabsTrigger>
            <TabsTrigger value="arch" className="text-xs">Architecture</TabsTrigger>
            <TabsTrigger value="optimize" className="text-xs">Optimize</TabsTrigger>
            <TabsTrigger value="security" className="text-xs">Security</TabsTrigger>
            <TabsTrigger value="learn" className="text-xs">Learn</TabsTrigger>
          </TabsList>

          <TabsContent value="summary" className="mt-4">
            <p className="text-sm leading-relaxed text-foreground/90">{analysis.executiveSummary}</p>
          </TabsContent>
          <TabsContent value="root" className="mt-4">
            <SectionBlock icon={AlertTriangle} color="#ef4444" title="Root Cause Analysis">
              <p className="text-sm text-foreground/80">{analysis.rootCause}</p>
            </SectionBlock>
          </TabsContent>
          <TabsContent value="risk" className="mt-4">
            <SectionBlock icon={ShieldAlert} color="#f59e0b" title="Risk Analysis">
              <p className="text-sm text-foreground/80">{analysis.riskAnalysis}</p>
            </SectionBlock>
            <SectionBlock icon={Clock} color="#a855f7" title="Future Risks" className="mt-4">
              <ul className="space-y-1.5">
                {analysis.futureRisks?.map((r: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" /> {r}
                  </li>
                ))}
              </ul>
            </SectionBlock>
          </TabsContent>
          <TabsContent value="arch" className="mt-4">
            <SectionBlock icon={GitBranch} color="#3b82f6" title="Architecture Review">
              <p className="text-sm text-foreground/80">{analysis.architectureReview}</p>
            </SectionBlock>
            <SectionBlock icon={Lightbulb} color="#10b981" title="Alternative Solutions" className="mt-4">
              <ul className="space-y-1.5">
                {analysis.alternativeSolutions?.map((r: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" /> {r}
                  </li>
                ))}
              </ul>
            </SectionBlock>
          </TabsContent>
          <TabsContent value="optimize" className="mt-4">
            <SectionBlock icon={TrendingUp} color="#10b981" title="Optimization Suggestions">
              <BulletList items={analysis.optimization} />
            </SectionBlock>
            <SectionBlock icon={DollarSign} color="#10b981" title="Cost Reduction Strategy" className="mt-4">
              <BulletList items={analysis.costReduction} />
            </SectionBlock>
            <SectionBlock icon={BookOpen} color="#00B8FF" title="Best Practices" className="mt-4">
              <BulletList items={analysis.bestPractices} />
            </SectionBlock>
          </TabsContent>
          <TabsContent value="security" className="mt-4">
            <SectionBlock icon={ShieldAlert} color="#eab308" title="Security Recommendations">
              <BulletList items={analysis.securityRecommendations} />
            </SectionBlock>
          </TabsContent>
          <TabsContent value="learn" className="mt-4">
            <SectionBlock icon={BookOpen} color="#a855f7" title="Learning Resources">
              <div className="grid gap-2 sm:grid-cols-2">
                {analysis.learningResources?.map((r: any, i: number) => (
                  <div key={i} className="rounded-md border border-border bg-background/40 p-3">
                    <p className="text-sm font-medium text-foreground">{r.title}</p>
                    <p className="text-xs text-muted-foreground">{r.topic}</p>
                  </div>
                ))}
              </div>
            </SectionBlock>
          </TabsContent>
        </Tabs>
      </div>
    </motion.div>
  )
}

function SectionBlock({ icon: Icon, color, title, children, className }: { icon: any; color: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-lg border border-border bg-background/40 p-4', className)}>
      <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
        <Icon className="h-4 w-4" style={{ color }} /> {title}
      </h4>
      {children}
    </div>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items?.map((it, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ background: '#E50914' }} /> {it}
        </li>
      ))}
    </ul>
  )
}

function SolutionCard({ solution, canAccept }: { solution: any; canAccept: boolean }) {
  const qc = useQueryClient()
  const acceptMut = useMutation({
    mutationFn: async () => fetch(`/api/solutions/${solution.id}/accept`, { method: 'POST' }).then((r) => r.json()),
    onSuccess: () => {
      toast.success('Solution accepted')
      qc.invalidateQueries({ queryKey: ['scenario', solution.scenarioId] })
    },
  })

  return (
    <div className={cn('flex gap-3 border-b border-border/50 py-4 last:border-0', solution.isAccepted && 'rounded-lg bg-success/5 px-3')}>
      <UserAvatar name={solution.author.name} image={solution.author.image} level={solution.author.level} size={36} />
      <div className="min-w-0 flex-1">
        {/* Author row — @handle · name · timestamp · accepted badge */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="font-medium text-primary/90">{handleFromName(solution.author.name)}</span>
          <span className="text-muted-foreground/60">·</span>
          <span className="text-muted-foreground">{solution.author.name}</span>
          <span className="text-muted-foreground/60">·</span>
          <span className="text-muted-foreground">{timeAgo(solution.createdAt)}</span>
          {solution.isAccepted && (
            <span className="ml-auto flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-medium text-success">
              <CheckCircle2 className="h-3 w-3" /> Accepted
            </span>
          )}
        </div>

        {/* Content */}
        <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">{solution.content}</p>

        {/* Optional code snippet */}
        {solution.codeSnippet && (
          <pre className="mt-2.5 overflow-x-auto rounded-md border border-border sv-code p-3 text-xs">
            <code>{solution.codeSnippet}</code>
          </pre>
        )}

        {/* Action row — thumbs up + count, accept */}
        <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
          <button className="flex items-center gap-1 rounded-md px-1.5 py-1 transition hover:bg-secondary/60 hover:text-foreground">
            <ThumbsUp className="h-3 w-3" />
            {solution.upvotes > 0 && <span>{solution.upvotes}</span>}
          </button>
          {canAccept && !solution.isAccepted && (
            <Button size="sm" variant="ghost" onClick={() => acceptMut.mutate()} className="h-6 gap-1 px-2 text-[11px] text-success hover:bg-success/10">
              <CheckCircle2 className="h-3 w-3" /> Accept
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

function Stat({ icon: Icon, label, value }: { icon: any; label: string; value: number }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-border bg-background/40 p-2.5">
      <Icon className="h-4 w-4 text-primary" />
      <div>
        <div className="text-base font-bold text-foreground">{value.toLocaleString()}</div>
        <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</div>
      </div>
    </div>
  )
}
