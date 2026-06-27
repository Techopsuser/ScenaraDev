'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Logo } from './logo'
import { ThemeToggle } from './theme-toggle'
import { useAppStore } from '@/lib/store'
import { useAuth } from '@/hooks/use-auth'
import { UserAvatar } from './user-avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import {
  Home, FileText, Compass, Bell, MessageSquare, User, Plus, Sparkles,
  GraduationCap, Bot, ShieldCheck, Building2, LogOut, Menu, X, ChevronDown, Search,
} from 'lucide-react'

// LinkedIn-style professional navigation — focused on feed, scenarios, exploration,
// notifications, messages and profile. Removes graph, marketplace, leaderboard,
// network, threat feed and copilot from the top nav for a cleaner experience.
const NAV = [
  { view: 'dashboard', label: 'Home', icon: Home },
  { view: 'scenarios', label: 'Scenarios', icon: FileText },
  { view: 'universe', label: 'Explore', icon: Compass },
  { view: 'notifications', label: 'Notifications', icon: Bell },
  { view: 'messages', label: 'Messages', icon: MessageSquare },
  { view: 'profile', label: 'Profile', icon: User },
] as const

export function SiteHeader({ onEnterApp, onOpenAuth }: { onEnterApp: () => void; onOpenAuth: () => void }) {
  const { view, setView, setComposer, setCopilot } = useAppStore()
  const { user, isAuthenticated, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  const nav = (v: any) => {
    setView(v)
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 glass-strong">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <button onClick={() => (isAuthenticated ? nav('dashboard') : onEnterApp())} className="flex items-center gap-2.5 transition hover:opacity-90">
          <Logo size="sm" />
        </button>

        {isAuthenticated && (
          <nav className="hidden items-center gap-0.5 lg:flex">
            {NAV.map((n) => (
              <button
                key={n.view}
                onClick={() => nav(n.view)}
                className={cn(
                  'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition',
                  view === n.view ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground',
                )}
              >
                <n.icon className="h-4 w-4" />
                {n.label}
              </button>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {isAuthenticated ? (
            <>
              <button
                onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { metaKey: true, key: 'k' }))}
                className="hidden items-center gap-2 rounded-md border border-border bg-secondary/40 px-2.5 py-1.5 text-xs text-muted-foreground transition hover:text-foreground md:flex"
                title="Search (⌘K)"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Search...</span>
                <kbd className="rounded bg-secondary px-1 text-[10px] font-mono">⌘K</kbd>
              </button>
              <Button size="sm" variant="ghost" onClick={() => setCopilot(true)} className="hidden sm:flex gap-1.5 text-muted-foreground hover:text-foreground" title="AI Copilot">
                <Bot className="h-4 w-4" />
              </Button>
              <Button size="sm" onClick={() => setComposer(true)} className="gap-1.5 bg-primary hover:bg-primary/90">
                <Plus className="h-4 w-4" /> <span className="hidden sm:inline">New Scenario</span>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-1.5 rounded-md p-1 transition hover:bg-secondary">
                    <UserAvatar name={user?.name} image={user?.image} level={user?.level} size={32} />
                    <ChevronDown className="hidden h-3.5 w-3.5 text-muted-foreground sm:block" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-60 bg-popover">
                  <div className="px-2 py-2">
                    <p className="text-sm font-semibold text-foreground">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{user?.title}{user?.company ? ` · ${user?.company}` : ''}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => nav('profile')}><User className="mr-2 h-4 w-4" /> View Profile</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => nav('bookmarks')}><FileText className="mr-2 h-4 w-4" /> Saved Scenarios</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => nav('mentor')}><GraduationCap className="mr-2 h-4 w-4" /> AI Mentor</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => nav('ai-generator')}><Sparkles className="mr-2 h-4 w-4" /> AI Generator</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => nav('security')}><ShieldCheck className="mr-2 h-4 w-4" /> Security Center</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => nav('enterprise')}><Building2 className="mr-2 h-4 w-4" /> Enterprise</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => logout()} className="text-red-400 focus:text-red-400">
                    <LogOut className="mr-2 h-4 w-4" /> Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={onOpenAuth} className="text-muted-foreground hover:text-foreground">
                Sign in
              </Button>
              <Button size="sm" onClick={onEnterApp} className="gap-1.5 bg-primary hover:bg-primary/90">
                <Sparkles className="h-4 w-4" /> Join the Network
              </Button>
            </>
          )}
          <button className="lg:hidden p-2 text-muted-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && isAuthenticated && (
        <nav className="border-t border-border bg-popover px-4 py-3 lg:hidden">
          {NAV.map((n) => (
            <button
              key={n.view}
              onClick={() => nav(n.view)}
              className={cn(
                'flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm',
                view === n.view ? 'bg-secondary text-foreground' : 'text-muted-foreground',
              )}
            >
              <n.icon className="h-4 w-4" /> {n.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  )
}
