'use client'

import { useQuery } from '@tanstack/react-query'
import { Bell } from 'lucide-react'
import { motion } from 'framer-motion'

// Shows a bell with a count badge for recent activity (last 24h).
export function NotificationBadge() {
  const { data } = useQuery({
    queryKey: ['activity'],
    queryFn: async () => (await fetch('/api/activity').then((r) => r.json())),
    refetchInterval: 60_000,
  })

  const activities: any[] = data?.activities || []
  const dayAgo = Date.now() - 24 * 60 * 60 * 1000
  const recent = activities.filter((a) => new Date(a.createdAt).getTime() > dayAgo).length

  return (
    <div className="relative">
      <Bell className="h-4 w-4 text-muted-foreground transition hover:text-foreground" />
      {recent > 0 && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -right-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[9px] font-bold text-white ring-2 ring-background"
        >
          {recent > 9 ? '9+' : recent}
        </motion.span>
      )}
    </div>
  )
}
