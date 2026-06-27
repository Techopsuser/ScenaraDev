'use client'

import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { useAuth } from '@/hooks/use-auth'
import { timeAgo } from '@/lib/utils-game'
import { AnimatedNumber } from '../animated-number'
import {
  FileText, Lightbulb, ThumbsUp, MessageSquare, Bookmark, Eye, Bot,
  ShieldCheck, Cpu, Briefcase, CalendarDays, Sparkles, Network,
} from 'lucide-react'

// Professional, engineering-focused profile. Removed gamification ("Earned",
// "Plans", XP level crown) per request — keeps real engineering signal:
// scenarios authored, solutions shared, reactions received, and recent activity.

const ACTIVITY_ICON: Record<string, any> = {
  scenario_posted: FileText,
  solution_posted: Lightbulb,
  vote: ThumbsUp,
  comment: MessageSquare,
  bookmark: Bookmark,
  ai_analysis: Bot,
  achievement: ShieldCheck,
  level_up: Sparkles,
  login: Network,
}

export function ProfileView() {
  const { user } = useAuth()

  const { data: activityData } = useQuery({
    queryKey: ['activity'],
    queryFn: async () => (await fetch('/api/activity').then((r) => r.json())),
  })

  // Derive professional stats from real activity rather than gamification.
  const activities: any[] = activityData?.activities || []
  const scenariosPosted = activities.filter((a) => a.type === 'scenario_posted').length
  const solutionsShared = activities.filter((a) => a.type === 'solution_posted').length
  const reactionsGiven = activities.filter((a) => a.type === 'vote').length
  const commentsMade = activities.filter((a) => a.type === 'comment').length

  if (!user) return null

  const stats = [
    { icon: FileText, label: 'Scenarios', value: scenariosPosted, color: '#E50914' },
    { icon: Lightbulb, label: 'Solutions', value: solutionsShared, color: '#FFAB00' },
    { icon: ThumbsUp, label: 'Reactions', value: reactionsGiven, color: '#10b981' },
    { icon: MessageSquare, label: 'Comments', value: commentsMade, color: '#3b82f6' },
  ]

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      {/* Profile header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="sv-card mb-6 overflow-hidden rounded-2xl"
      >
        <div className="relative h-28 bg-gradient-to-r from-primary/30 via-primary/10 to-transparent">
          <div className="pointer-events-none absolute inset-0 sv-grid-bg opacity-20" />
        </div>
        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="grid h-24 w-24 place-items-center rounded-2xl border-4 border-background bg-gradient-to-br from-primary/40 to-secondary text-2xl font-bold text-foreground">
                {(user.name || '?').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()}
              </div>
              <div className="pb-1">
                <h1 className="text-xl font-bold text-foreground">{user.name}</h1>
                <p className="text-sm text-muted-foreground">{user.title || 'Engineer'}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  {user.company && (
                    <span className="flex items-center gap-1"><Briefcase className="h-3 w-3" /> {user.company}</span>
                  )}
                  <span className="flex items-center gap-1"><MailIcon /> {user.email}</span>
                  <span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" /> Joined {new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-medium text-success">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                Active
              </span>
            </div>
          </div>

          {user.bio && (
            <p className="mt-4 max-w-2xl text-sm text-muted-foreground">{user.bio}</p>
          )}

          {/* Professional stats */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-lg border border-border bg-background/40 p-3">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide text-muted-foreground">
                  <s.icon className="h-3 w-3" style={{ color: s.color }} /> {s.label}
                </div>
                <div className="mt-1 text-lg font-bold text-foreground">
                  <AnimatedNumber value={s.value} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Recent activity */}
        <div className="sv-card rounded-2xl p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
            <Sparkles className="h-5 w-5 text-primary" /> Recent Activity
          </h2>
          {activities.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10">
                <Cpu className="h-6 w-6 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">No activity yet. Start by sharing a scenario or engaging with the network.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {activities.slice(0, 12).map((a, i) => {
                const Icon = ACTIVITY_ICON[a.type] || Sparkles
                return (
                  <motion.div
                    key={a.id || i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: Math.min(i * 0.03, 0.3) }}
                    className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/40 p-3 transition hover:bg-secondary/40"
                  >
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-foreground/90">{a.detail}</p>
                      <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
                        <span className="capitalize">{a.type.replace(/_/g, ' ')}</span>
                        <span>·</span>
                        <span>{timeAgo(a.createdAt)}</span>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>

        {/* Side rail — professional focus areas */}
        <aside className="space-y-4">
          <div className="sv-card rounded-2xl p-6">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <Network className="h-4 w-4 text-primary" /> Focus Areas
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {['Cloud', 'DevOps', 'Security', 'AI/ML', 'Architecture'].map((t) => (
                <span key={t} className="rounded-full border border-border bg-secondary/40 px-2.5 py-1 text-xs text-foreground/80">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="sv-card rounded-2xl p-6">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <Eye className="h-4 w-4 text-primary" /> Network Impact
            </h3>
            <div className="space-y-3">
              <ImpactRow label="Profile visibility" value="Public" />
              <ImpactRow label="Contributions" value={String(activities.length)} />
              <ImpactRow label="Member since" value={new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} />
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

function ImpactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3 w-3">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 5L2 7" />
    </svg>
  )
}
