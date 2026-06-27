'use client'

import { useEffect, useState } from 'react'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { useAppStore } from '@/lib/store'
import { TECH_REGISTRY, TRENDING_TECH, TECH_BY_SLUG } from '@/lib/tech-registry'
import { TechLogo } from './tech-logo'
import { Search, Flame, Globe, Network, Store, Trophy, Bot, Sparkles, Layers, Bookmark } from 'lucide-react'

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const { setView, openTech, setComposer, setCopilot } = useAppStore()

  // Cmd+K / Ctrl+K to open
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const nav = (view: any) => {
    setView(view)
    setOpen(false)
  }

  const goTech = (slug: string) => {
    openTech(slug)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="overflow-hidden border-border bg-popover p-0 shadow-2xl">
        <Command className="bg-popover">
          <CommandInput placeholder="Search scenarios, technologies, or navigate..." />
          <CommandList className="max-h-[400px]">
            <CommandEmpty>No results found.</CommandEmpty>

            <CommandGroup heading="Navigate">
              <CommandItem onSelect={() => nav('dashboard')} className="gap-2">
                <Search className="h-4 w-4 text-muted-foreground" /> Intelligence Center
              </CommandItem>
              <CommandItem onSelect={() => nav('ai-generator')} className="gap-2">
                <Sparkles className="h-4 w-4 text-primary" /> AI Scenario Generator
              </CommandItem>
              <CommandItem onSelect={() => nav('universe')} className="gap-2">
                <Globe className="h-4 w-4 text-muted-foreground" /> Technology Universe
              </CommandItem>
              <CommandItem onSelect={() => nav('knowledge-graph')} className="gap-2">
                <Network className="h-4 w-4 text-muted-foreground" /> Knowledge Graph
              </CommandItem>
              <CommandItem onSelect={() => nav('marketplace')} className="gap-2">
                <Store className="h-4 w-4 text-muted-foreground" /> Marketplace
              </CommandItem>
              <CommandItem onSelect={() => nav('leaderboard')} className="gap-2">
                <Trophy className="h-4 w-4 text-muted-foreground" /> Leaderboard
              </CommandItem>
              <CommandItem onSelect={() => nav('bookmarks')} className="gap-2">
                <Bookmark className="h-4 w-4 text-primary" /> Saved Scenarios
              </CommandItem>
              <CommandItem onSelect={() => { setCopilot(true); setOpen(false) }} className="gap-2">
                <Bot className="h-4 w-4 text-primary" /> Open AI Copilot
              </CommandItem>
              <CommandItem onSelect={() => { setComposer(true); setOpen(false) }} className="gap-2">
                <Sparkles className="h-4 w-4 text-primary" /> Create New Scenario
              </CommandItem>
            </CommandGroup>

            <CommandGroup heading="Trending Technologies">
              {TRENDING_TECH.slice(0, 6).map((t) => (
                <CommandItem key={t.slug} onSelect={() => goTech(t.slug)} className="gap-2">
                  <TechLogo slug={t.slug} color={t.color} size={18} />
                  <span>{t.name}</span>
                  <Flame className="ml-auto h-3 w-3 text-primary" />
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandGroup heading="All Technologies">
              {TECH_REGISTRY.slice(0, 20).map((t) => (
                <CommandItem key={t.slug} onSelect={() => goTech(t.slug)} className="gap-2">
                  <TechLogo slug={t.slug} color={t.color} size={18} />
                  <span>{t.name}</span>
                  <span className="ml-auto text-[10px] text-muted-foreground">{t.category}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
