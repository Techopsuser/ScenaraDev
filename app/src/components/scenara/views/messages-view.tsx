'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAppStore } from '@/lib/store'
import {
  MessageSquare, Search, Inbox, PenSquare, Send, Users, Clock, Star, Archive,
  Sparkles, Bot,
} from 'lucide-react'

// Professional messaging inbox. Backend persistence for direct messages is a
// future enhancement; this view provides the full UX surface with a clean
// empty state and a working composer that opens the AI Copilot for instant help.

const FOLDERS = [
  { key: 'inbox', label: 'Inbox', icon: Inbox, count: 0 },
  { key: 'starred', label: 'Starred', icon: Star, count: 0 },
  { key: 'sent', label: 'Sent', icon: Send, count: 0 },
  { key: 'archive', label: 'Archive', icon: Archive, count: 0 },
]

export function MessagesView() {
  const { setCopilot, setView } = useAppStore()
  const [folder, setFolder] = useState('inbox')
  const [query, setQuery] = useState('')

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6 flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <h1 className="flex items-center gap-3 text-2xl font-bold text-foreground sm:text-3xl">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 sv-glow">
              <MessageSquare className="h-6 w-6 text-primary" />
            </div>
            Messages
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Connect and converse with engineers across the SCANARA network.
          </p>
        </div>
        <Button size="sm" onClick={() => setCopilot(true)} className="gap-1.5 bg-primary hover:bg-primary/90 sv-glow">
          <PenSquare className="h-4 w-4" /> New Message
        </Button>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-[220px_1fr]">
        {/* Sidebar — folders */}
        <aside className="space-y-1">
          {FOLDERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFolder(f.key)}
              className={cn(
                'flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition',
                folder === f.key ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground',
              )}
            >
              <span className="flex items-center gap-2">
                <f.icon className="h-4 w-4" /> {f.label}
              </span>
              {f.count > 0 && (
                <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">{f.count}</span>
              )}
            </button>
          ))}

          <div className="mt-4 rounded-xl border border-dashed border-border bg-secondary/20 p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <Bot className="h-3.5 w-3.5 text-primary" /> AI Copilot
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
              Need instant answers? Chat with the SCANARA Copilot about any scenario, architecture, or incident.
            </p>
            <Button size="sm" variant="outline" onClick={() => setCopilot(true)} className="mt-2 w-full gap-1.5 border-border text-xs">
              <Sparkles className="h-3 w-3" /> Ask Copilot
            </Button>
          </div>
        </aside>

        {/* Main pane */}
        <div className="sv-card min-h-[480px] rounded-2xl">
          {/* Search bar */}
          <div className="flex items-center gap-2 border-b border-border/60 p-3">
            <div className="relative min-w-0 flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search messages…"
                className="border-transparent bg-secondary/40 pl-9"
              />
            </div>
            <span className="hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
              <Clock className="h-3.5 w-3.5" /> Sorted by recent
            </span>
          </div>

          {/* Empty state */}
          <div className="flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
            <div className="relative">
              <div className="absolute inset-0 sv-glow rounded-2xl bg-primary/20 blur-xl" />
              <div className="relative grid h-16 w-16 place-items-center rounded-2xl bg-primary/10">
                <Inbox className="h-8 w-8 text-primary" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">No messages yet</h3>
              <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                Your conversations with other engineers will appear here. Start a discussion by commenting on a scenario, or ask the AI Copilot for instant guidance.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button onClick={() => setCopilot(true)} className="gap-1.5 bg-primary hover:bg-primary/90">
                <Bot className="h-4 w-4" /> Chat with Copilot
              </Button>
              <Button variant="outline" onClick={() => setView('scenarios')} className="gap-1.5 border-border">
                <Users className="h-4 w-4" /> Browse Scenarios
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
