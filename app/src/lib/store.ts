'use client'

import { create } from 'zustand'

export type View =
  | 'landing'
  | 'auth'
  | 'dashboard'
  | 'scenario-detail'
  | 'tech-stack'
  | 'create-scenario'
  | 'ai-generator'
  | 'universe'
  | 'knowledge-graph'
  | 'marketplace'
  | 'leaderboard'
  | 'mentor'
  | 'copilot'
  | 'security'
  | 'enterprise'
  | 'profile'
  | 'bookmarks'
  | 'scenarios'
  | 'notifications'
  | 'messages'

interface AppState {
  view: View
  selectedScenarioId: string | null
  selectedTechSlug: string | null
  composerOpen: boolean
  copilotOpen: boolean
  authModalOpen: boolean
  generatorOpen: boolean
  resetToken: string | null
  resetEmail: string | null
  setView: (v: View) => void
  openScenario: (id: string) => void
  openTech: (slug: string) => void
  setComposer: (open: boolean) => void
  setCopilot: (open: boolean) => void
  setAuthModal: (open: boolean) => void
  setGenerator: (open: boolean) => void
  setReset: (token: string | null, email?: string | null) => void
}

export const useAppStore = create<AppState>((set) => ({
  view: 'landing',
  selectedScenarioId: null,
  selectedTechSlug: null,
  composerOpen: false,
  copilotOpen: false,
  authModalOpen: false,
  generatorOpen: false,
  resetToken: null,
  resetEmail: null,
  setView: (view) => set({ view }),
  goDashboard: () => set({ view: 'dashboard' }),
  openScenario: (id) => set({ view: 'scenario-detail', selectedScenarioId: id }),
  openTech: (slug) => set({ view: 'tech-stack', selectedTechSlug: slug }),
  setComposer: (composerOpen) => set({ composerOpen }),
  setCopilot: (copilotOpen) => set({ copilotOpen }),
  setAuthModal: (authModalOpen) => set({ authModalOpen }),
  setGenerator: (generatorOpen) => set({ generatorOpen }),
  setReset: (resetToken, resetEmail = null) => set({ resetToken, resetEmail }),
}))
