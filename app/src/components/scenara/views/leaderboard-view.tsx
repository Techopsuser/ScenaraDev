'use client'

import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { UserAvatar } from '../user-avatar'
import { Trophy, Flame, TrendingUp, Crown, Medal, Award } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatNumber } from '@/lib/utils-game'

export function LeaderboardView() {
  const { data } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: async () => (await fetch('/api/leaderboard').then((r) => r.json())),
  })
  const list: any[] = data?.leaderboard || []

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground">
          <Trophy className="h-6 w-6 text-primary" /> Global Leaderboard
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">The world's top technology intelligence contributors, ranked by XP.</p>
      </div>

      {/* Top 3 podium */}
      {list.length >= 3 && (
        <div className="mb-8 grid grid-cols-3 gap-3 sm:gap-4">
          {[1, 0, 2].map((idx, pos) => {
            const u = list[idx]
            if (!u) return <div key={pos} />
            const heights = ['h-32', 'h-40', 'h-28']
            const colors = ['#c0c0c0', '#FFD700', '#cd7f32']
            const icons = [Medal, Crown, Award]
            const Icon = icons[pos]
            return (
              <motion.div
                key={u.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: pos * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="relative mb-2">
                  <UserAvatar name={u.name} image={u.image} level={u.level} size={pos === 1 ? 64 : 52} />
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Icon className="h-6 w-6" style={{ color: colors[pos] }} fill={colors[pos]} />
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-foreground">{u.name}</p>
                  <p className="text-[10px] text-muted-foreground">{u.title}</p>
                </div>
                <div className={cn('mt-2 flex w-full flex-col items-center justify-end rounded-t-lg border border-border bg-gradient-to-t', heights[pos])} style={{ borderColor: `${colors[pos]}40`, background: `linear-gradient(to top, ${colors[pos]}15, transparent)` }}>
                  <span className="text-2xl font-bold" style={{ color: colors[pos] }}>#{idx + 1}</span>
                  <span className="text-xs text-muted-foreground">{formatNumber(u.xp)} XP</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}

      <div className="sv-card overflow-hidden rounded-xl">
        {list.map((u, i) => (
          <div key={u.id} className={cn('flex items-center gap-4 border-b border-border/50 p-4 transition hover:bg-secondary/30', i < 3 && 'bg-primary/5')}>
            <span className={cn('w-8 text-center font-mono text-sm font-bold', i < 3 ? 'text-primary' : 'text-muted-foreground')}>{i + 1}</span>
            <UserAvatar name={u.name} image={u.image} level={u.level} size={40} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">{u.name}</p>
              <p className="truncate text-xs text-muted-foreground">{u.title}{u.company ? ` · ${u.company}` : ''}</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1 text-muted-foreground"><Flame className="h-3.5 w-3.5 text-orange-500" />{u.streak}d</span>
              <span className="flex items-center gap-1 text-muted-foreground"><TrendingUp className="h-3.5 w-3.5 text-success" />Lv {u.level}</span>
              <span className="font-mono font-bold text-primary">{formatNumber(u.xp)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
