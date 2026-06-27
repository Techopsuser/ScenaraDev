'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { TECH_REGISTRY, TECH_CATEGORIES, type TechCategory } from '@/lib/tech-registry'
import { TechLogo } from '../tech-logo'
import { useAppStore } from '@/lib/store'
import { Globe, Search, Flame } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

export function UniverseView() {
  const { openTech } = useAppStore()

  const [active, setActive] = useState<TechCategory | 'all'>('all')
  const [q, setQ] = useState('')

  const totalTechnologies = TECH_REGISTRY.length
  const totalCategories = TECH_CATEGORIES.length

  const filtered = TECH_REGISTRY.filter((t) => {
    if (active !== 'all' && t.category !== active) return false
    if (q && !t.name.toLowerCase().includes(q.toLowerCase())) return false
    return true
  })

  const grouped = TECH_CATEGORIES
    .map((c) => ({
      ...c,
      techs: filtered.filter((t) => t.category === c.key),
    }))
    .filter((g) => g.techs.length > 0)

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground">
          <Globe className="h-6 w-6 text-primary" />
          Technology Universe Map
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Explore {totalTechnologies}+ technologies across {totalCategories} categories in the global engineering ecosystem.
        </p>
      </div>

      {/* Rest of your existing component stays unchanged below this line */}
