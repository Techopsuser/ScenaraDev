'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { timeAgo } from '@/lib/utils-game'
import { Button } from '@/components/ui/button'
import {
  Bell, FileText, Lightbulb, ThumbsUp, MessageSquare, Trophy, ArrowUp,
  KeyRound, Bookmark, Bot, Sparkles, Inbox, Filter,
} from 'lucide-react'

interface Activity {
  id: string
  type: string
  detail: string
  xpAwarded: number
  createdAt: string
}

const TYPE_META: Record<string, { icon: any; label: string; color: string; bg: string }> = {
  scenario_posted: { icon: FileText, label: 'Scenario', color: '#E50914', bg: '#E5091420' },
  solution_posted: { icon: Lightbulb, label: 'Solution', color: '#FFAB00', bg: '#FFAB0020' },
  vote: { icon: ThumbsUp, label: 'Upvote', color: '#10b981', bg: '#10b98120' },
  comment: { icon: MessageSquare, label: 'Comment', color: '#3b82f6', bg: '#3b82f620' },
  achievement: { icon: Trophy, label: 'Achievement', color: '#FFD700', bg: '#FFD70020' },
  level_up: { icon: ArrowUp, label: 'Level Up', color: '#a855f7', bg: '#a855f720' },
  login: { icon: KeyRound, label: 'Sign-in', color: '#64748b', bg: '#64748b20' },
  bookmark: { icon: Bookmark, label: 'Bookmark', color: '#06b6d4', bg: '#06b6d420' },
  ai_analysis: { icon: Bot, label: 'AI Analysis', color: '#8b5cf6', bg: '#8b5cf620' },
}

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'scenario_posted', label: 'Scenarios' },
  { key: 'comment', label: 'Comments' },
  { key: 'vote', label: 'Reactions' },
  { key: 'achievement', label: 'Achievements' },
  { key: 'bookmark', label: 'Bookmarks' },
]

export function NotificationsView() {
  const [filter, setFilter] = useState('all')

  const { data, isLoading } = useQuery({
    queryKey: ['notifications'],
    queryFn: async () => (await fetch('/api/activity?limit=50').then((r) => r.json())) as { activities: Activity[] },
  })

  const all = data?.activities || []
  const filtered = filter === 'all' ? all : all.filter((a) => a.type === filter)

  // Group by day
  const groups: Record<string, Activity[]> = {}
  filtered.forEach((a) => {
    const d = new Date(a.createdAt)
    const today = new Date()
    const yest = new Date()
    yest.setDate(today.getDate() - 1)
    let key: string
    if (d.toDateString() === today.toDateString()) key = 'Today'
    else if (d.toDateString() === yest.toDateString()) key = 'Yesterday'
    else key = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: d.getFullYear() === today.getFullYear() ? undefined : 'numeric' })
    if (!groups[key]) groups[key] = []
    groups[key].push(a)
  })

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <h1 className="flex items-center gap-3 text-2xl font-bold text-foreground sm:text-3xl">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 sv-glow">
            <Bell className="h-6 w-6 text-primary" />
          </div>
          Notifications
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Stay up to date with activity on your scenarios, reactions, comments, and achievements.
        </p>
      </motion.div>

      {/* Filter tabs */}
      <div className="mb-5 flex items-center gap-1.5 overflow-x-auto pb-1">
        <Filter className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        {FILTERS.map((f) => {
          const count = f.key === 'all' ? all.length : all.filter((a) => a.type === f.key).length
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                'flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition',
                filter === f.key
                  ? 'border-primary/50 bg-primary/10 text-foreground'
                  : 'border-border bg-secondary/40 text-muted-foreground hover:text-foreground',
              )}
            >
              {f.label}
              {count > 0 && (
                <span className="rounded-full bg-secondary px-1.5 py-0.5 text-[9px] font-mono text-muted-foreground">{count}</span>
              )}
            </button>
          )
        })}
      </div>

      {/* List */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <div key="loading" className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="sv-card flex items-center gap-3 rounded-xl p-4">
                <div className="sv-shimmer h-9 w-9 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <div className="sv-shimmer h-3 w-2/3 rounded" />
                  <div className="sv-shimmer h-2.5 w-1/3 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="sv-card flex flex-col items-center justify-center gap-4 rounded-2xl py-20 text-center"
          >
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 sv-glow">
              <Inbox className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">You&apos;re all caught up</h3>
              <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                {filter === 'all'
                  ? 'No notifications yet. Start by sharing a scenario or engaging with the network.'
                  : 'No notifications in this category yet.'}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {Object.entries(groups).map(([day, items]) => (
              <div key={day}>
                <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{day}</h2>
                <div className="space-y-2">
                  {items.map((a, i) => {
                    const meta = TYPE_META[a.type] || { icon: Sparkles, label: a.type, color: '#64748b', bg: '#64748b20' }
                    return (
                      <motion.div
                        key={a.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: Math.min(i * 0.04, 0.3) }}
                        className="sv-card sv-card-hover group flex items-start gap-3 rounded-xl p-4"
                      >
                        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg" style={{ background: meta.bg, color: meta.color }}>
                          <meta.icon className="h-4.5 w-4.5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm text-foreground/90">{a.detail}</p>
                          <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
                            <span className="font-medium" style={{ color: meta.color }}>{meta.label}</span>
                            <span>·</span>
                            <span>{timeAgo(a.createdAt)}</span>
                            {a.xpAwarded > 0 && (
                              <span className="ml-auto flex items-center gap-0.5 rounded-full bg-primary/10 px-2 py-0.5 font-semibold text-primary">
                                <Sparkles className="h-2.5 w-2.5" /> +{a.xpAwarded} XP
                              </span>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
