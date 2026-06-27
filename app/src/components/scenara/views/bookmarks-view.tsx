'use client'

import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { ScenarioCard, type ScenarioCardData } from '../scenario-card'
import { useAppStore } from '@/lib/store'
import { Bookmark, BookmarkX } from 'lucide-react'

export function BookmarksView() {
  const { openScenario } = useAppStore()

  const { data, isLoading } = useQuery({
    queryKey: ['bookmarks'],
    queryFn: async () => (await fetch('/api/bookmarks').then((r) => r.json())),
  })

  const bookmarks: ScenarioCardData[] = (data?.bookmarks || []).map((s: any) => ({
    ...s,
    technologies: s.technologies || [],
    _count: { solutions: s._count?.solutions || 0, comments: 0 },
  }))

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground">
          <Bookmark className="h-6 w-6 text-primary" /> Saved Scenarios
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Your bookmarked scenarios for later reference. {bookmarks.length > 0 && `(${bookmarks.length} saved)`}
        </p>
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="sv-card h-48 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : bookmarks.length === 0 ? (
        <div className="sv-card flex flex-col items-center justify-center rounded-xl p-16 text-center">
          <div className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-secondary">
            <BookmarkX className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">No saved scenarios yet</h3>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Bookmark scenarios from the detail view to save them here for quick access later.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bookmarks.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <ScenarioCard scenario={s} onClick={() => openScenario(s.id)} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
