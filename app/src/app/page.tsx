'use client'

import { useEffect } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { useAppStore } from '@/lib/store'
import { SiteHeader } from '@/components/scenara/site-header'
import { SiteFooter } from '@/components/scenara/site-footer'
import { AuthModal } from '@/components/scenara/auth-modal'
import { AuthPage } from '@/components/scenara/auth-page'
import { ComposeModal } from '@/components/scenara/compose-modal'
import { CopilotDock } from '@/components/scenara/copilot-dock'
import { CommandPalette } from '@/components/scenara/command-palette'
import { ScrollProgress } from '@/components/scenara/scroll-progress'
import { LandingPage } from '@/components/scenara/landing/landing-page'
import { DashboardView } from '@/components/scenara/views/dashboard-view'
import { DetailView } from '@/components/scenara/views/detail-view'
import { TechStackView } from '@/components/scenara/views/tech-stack-view'
import { UniverseView } from '@/components/scenara/views/universe-view'
import { KnowledgeGraphView } from '@/components/scenara/views/knowledge-graph-view'
import { LeaderboardView } from '@/components/scenara/views/leaderboard-view'
import { MarketplaceView } from '@/components/scenara/views/marketplace-view'
import { MentorView } from '@/components/scenara/views/mentor-view'
import { GeneratorView } from '@/components/scenara/views/generator-view'
import { ProfileView } from '@/components/scenara/views/profile-view'
import { BookmarksView } from '@/components/scenara/views/bookmarks-view'
import { ScenariosView } from '@/components/scenara/views/scenarios-view'
import { NotificationsView } from '@/components/scenara/views/notifications-view'
import { MessagesView } from '@/components/scenara/views/messages-view'
import { EnterpriseView, SecurityView } from '@/components/scenara/views/info-views'

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth()
  const {
    view, selectedScenarioId, selectedTechSlug, composerOpen, copilotOpen, authModalOpen,
    setAuthModal, goDashboard, setView, setReset,
  } = useAppStore()

  // Detect a password-reset link (?reset=token&email=…) on first load and
  // route the user straight into the auth page's reset-password flow.
  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const token = params.get('reset')
    const email = params.get('email')
    if (token) {
      setReset(token, email)
      setView('auth')
      // Clean the URL so a refresh doesn't re-trigger the reset flow.
      const cleanUrl = window.location.pathname + window.location.hash
      window.history.replaceState({}, '', cleanUrl)
    }
    // Intentionally run once on mount — reading the initial URL.
  }, [])

  // Handle view transitions on auth state changes
  useEffect(() => {
    if (!isAuthenticated && view !== 'landing' && view !== 'auth') {
      setView('landing')
    }
    if (isAuthenticated && (view === 'landing' || view === 'auth')) {
      setView('dashboard')
    }
  }, [isAuthenticated, view, setView])

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5">
        <div className="relative">
          <div className="absolute inset-0 animate-pulse-ember rounded-2xl bg-primary/30 blur-xl" />
          <img src="/scanara-logo.png" alt="SCANARA" className="relative h-20 w-20 animate-pulse-ember rounded-2xl object-contain" />
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-xl font-bold tracking-tight text-foreground">
            SCANA<span className="text-primary">RA</span>
          </span>
          <p className="text-xs text-muted-foreground">Loading…</p>
        </div>
      </div>
    )
  }

  // Not authenticated → landing page or separated auth page
  if (!isAuthenticated) {
    if (view === 'auth') {
      return <AuthPage onBack={() => setView('landing')} />
    }
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader onEnterApp={() => setView('auth')} onOpenAuth={() => setView('auth')} />
        <main className="flex-1">
          <LandingPage onGetStarted={() => setView('auth')} onSignIn={() => setView('auth')} />
        </main>
        <SiteFooter />
      </div>
    )
  }

  // Authenticated → app shell
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader onEnterApp={goDashboard} onOpenAuth={() => {}} />
      <main className="flex-1">
        {view === 'dashboard' && <DashboardView />}
        {view === 'scenario-detail' && selectedScenarioId && <DetailView scenarioId={selectedScenarioId} />}
        {view === 'tech-stack' && selectedTechSlug && <TechStackView techSlug={selectedTechSlug} />}
        {view === 'universe' && <UniverseView />}
        {view === 'knowledge-graph' && <KnowledgeGraphView />}
        {view === 'leaderboard' && <LeaderboardView />}
        {view === 'marketplace' && <MarketplaceView />}
        {view === 'mentor' && <MentorView />}
        {view === 'ai-generator' && <GeneratorView />}
        {view === 'enterprise' && <EnterpriseView />}
        {view === 'security' && <SecurityView />}
        {view === 'profile' && <ProfileView />}
        {view === 'bookmarks' && <BookmarksView />}
        {view === 'scenarios' && <ScenariosView />}
        {view === 'notifications' && <NotificationsView />}
        {view === 'messages' && <MessagesView />}
      </main>
      <SiteFooter />
      {composerOpen && <ComposeModal />}
      {copilotOpen && <CopilotDock />}
      <CommandPalette />
      <ScrollProgress />
      <AuthModal open={authModalOpen} onOpenChange={setAuthModal} />
    </div>
  )
}
