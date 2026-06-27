'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { signIn } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ThemeToggle } from './theme-toggle'
import { useAuth } from '@/hooks/use-auth'
import { useAppStore } from '@/lib/store'
import { toast } from 'sonner'
import {
  Sparkles, Loader2, ArrowRight, Lock, Mail, KeyRound, CheckCircle2,
  XCircle, Eye, EyeOff,
} from 'lucide-react'

// ───────── Social provider SVG marks ─────────
// GitHub uses the exact mark from the provided reference component
// (fill="white", viewBox 0 0 496 512). Google & Microsoft use their official
// multi-color marks. All three render at 1.6em inside the premium Btn tile.
function GithubMark() {
  return (
    <svg fill="currentColor" viewBox="0 0 496 512" height="1.6em">
      <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z" />
    </svg>
  )
}
function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" height="1.6em">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.69 1.22 9.18 3.6l6.85-6.85C35.91 2.38 30.39 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.17 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.64-.15-3.21-.43-4.73H24v9.02h12.68c-.55 2.95-2.21 5.45-4.71 7.13l7.31 5.67C43.92 37.34 46.5 31.48 46.5 24.5z" />
      <path fill="#FBBC05" d="M10.54 28.41A14.5 14.5 0 019.5 24c0-1.53.26-3 .74-4.41l-7.98-6.19A24 24 0 000 24c0 3.88.93 7.55 2.56 10.78l7.98-6.37z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.92-2.14 15.89-5.82l-7.31-5.67c-2.03 1.37-4.63 2.18-8.58 2.18-6.26 0-11.57-3.67-13.46-8.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  )
}
function MicrosoftMark() {
  return (
    <svg viewBox="0 0 24 24" height="1.6em">
      <rect x="1" y="1" width="10" height="10" fill="#F25022" />
      <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
      <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
      <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
    </svg>
  )
}

type AuthScreen = 'login' | 'register' | 'forgot' | 'reset'

export function AuthPage({ onBack }: { onBack: () => void }) {
  const { login, refresh } = useAuth()
  const { setView, resetToken, resetEmail, setReset } = useAppStore()
  const [loading, setLoading] = useState(false)
  const [oauthLoading, setOauthLoading] = useState<string | null>(null)

  // Start on the reset screen if we arrived via a reset link.
  const [screen, setScreen] = useState<AuthScreen>(resetToken ? 'reset' : 'login')

  // Login form
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)

  // Register form
  const [name, setName] = useState('')
  const [title, setTitle] = useState('')
  const [company, setCompany] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPassword, setRegPassword] = useState('')

  // Forgot password
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotSent, setForgotSent] = useState(false)
  const [resetLink, setResetLink] = useState<string | null>(null)

  // Reset password
  const [newPassword, setNewPassword] = useState('')
  const [confirmPw, setConfirmPw] = useState('')
  const [resetDone, setResetDone] = useState(false)

  const [oauth, setOauth] = useState<{ github: boolean; google: boolean; microsoft: boolean }>({
    github: false, google: false, microsoft: false,
  })

  useEffect(() => {
    fetch('/api/auth/oauth-providers')
      .then((r) => r.json())
      .then((d) => d?.providers && setOauth(d.providers))
      .catch(() => {})
  }, [])

  const goHome = () => {
    setReset(null)
    onBack()
  }

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error('Please enter your email and password')
      return
    }
    setLoading(true)
    try {
      const res = await login(email, password)
      if (res?.error) {
        toast.error('Invalid credentials')
      } else {
        toast.success('Welcome back to SCANARA')
        await refresh()
        setView('dashboard')
      }
    } catch {
      toast.error('Sign in failed')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email: regEmail, password: regPassword, title, company }),
      })
      const data = await res.json()
      if (!res.ok) {
        toast.error(data.error || 'Registration failed')
        return
      }
      const loginRes = await login(regEmail, regPassword)
      if (loginRes?.error) {
        toast.success('Account created — please sign in')
        setScreen('login')
        setEmail(regEmail)
      } else {
        toast.success('Welcome to SCANARA')
        await refresh()
        setView('dashboard')
      }
    } catch {
      toast.error('Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const handleForgot = async () => {
    if (!forgotEmail) {
      toast.error('Please enter your email')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/auth/password-reset/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: forgotEmail }),
      })
      const data = await res.json()
      setForgotSent(true)
      // Sandbox: surface the direct reset link so the flow is testable.
      if (data?.resetUrl) setResetLink(data.resetUrl)
      toast.success('Reset link sent', { description: 'Check your email for instructions.' })
    } catch {
      toast.error('Reset request failed')
    } finally {
      setLoading(false)
    }
  }

  const handleResetConfirm = async () => {
    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }
    if (newPassword !== confirmPw) {
      toast.error('Passwords do not match')
      return
    }
    if (!resetToken) {
      toast.error('Reset token is missing. Please request a new reset link.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/auth/password-reset/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: resetToken, password: newPassword }),
      })
      const data = await res.json()
      if (!res.ok) {
        toast.error(data.error || 'Reset failed')
        return
      }
      setResetDone(true)
      setReset(null)
      toast.success('Password reset. You can now sign in.')
    } catch {
      toast.error('Reset failed')
    } finally {
      setLoading(false)
    }
  }

  const handleOAuth = async (provider: 'github' | 'google' | 'microsoft') => {
    if (!oauth[provider]) {
      toast(`${provider[0].toUpperCase() + provider.slice(1)} sign-in is not configured yet. Use email/password for now.`, {
        icon: '🔒',
      })
      return
    }
    setOauthLoading(provider)
    try {
      await signIn(provider, { callbackUrl: '/' })
    } catch {
      toast.error(`${provider} sign-in failed`)
      setOauthLoading(null)
    }
  }

  // ───────── Premium animated social buttons (shared) ─────────
  // Uses the exact .Btn / .svgContainer / .BG design from the provided
  // styled-component reference (45px tile, BG rotates 35deg from bottom on
  // hover, glassmorphic svgContainer). Identical styling across all three
  // providers — only the inner SVG mark differs.
  const SocialButtons = () => (
    <div className="social-buttons">
      {/* GitHub */}
      <button
        type="button"
        onClick={() => handleOAuth('github')}
        disabled={!!oauthLoading}
        aria-label="Continue with GitHub"
        className="Btn"
      >
        <span className="svgContainer">
          {oauthLoading === 'github' ? <Loader2 className="animate-spin text-foreground" style={{ height: '1.6em', width: '1.6em' }} /> : <GithubMark />}
        </span>
        <span className="BG" />
      </button>
      {/* Google */}
      <button
        type="button"
        onClick={() => handleOAuth('google')}
        disabled={!!oauthLoading}
        aria-label="Continue with Google"
        className="Btn"
      >
        <span className="svgContainer">
          {oauthLoading === 'google' ? <Loader2 className="animate-spin text-foreground" style={{ height: '1.6em', width: '1.6em' }} /> : <GoogleMark />}
        </span>
        <span className="BG" />
      </button>
      {/* Microsoft */}
      <button
        type="button"
        onClick={() => handleOAuth('microsoft')}
        disabled={!!oauthLoading}
        aria-label="Continue with Microsoft"
        className="Btn"
      >
        <span className="svgContainer">
          {oauthLoading === 'microsoft' ? <Loader2 className="animate-spin text-foreground" style={{ height: '1.6em', width: '1.6em' }} /> : <MicrosoftMark />}
        </span>
        <span className="BG" />
      </button>
    </div>
  )

  const Divider = ({ label = 'or continue with' }: { label?: string }) => (
    <div className="my-5 flex items-center gap-3">
      <div className="h-px flex-1 bg-border" />
      <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
      <div className="h-px flex-1 bg-border" />
    </div>
  )

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none fixed inset-0 sv-grid-bg sv-radial-fade opacity-40" />
      <div className="pointer-events-none fixed -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />

      {/* Theme toggle — top-right corner, highest element, always visible */}
      <div className="fixed right-4 top-4 z-50 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>

      <div className="relative z-10 mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-6 py-10 lg:grid-cols-2">
        {/* Left — brand / hero (centered, premium) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="hidden flex-col items-center text-center lg:flex"
        >
          {/* Logo + brand — moved higher, larger; prominent wordmark */}
          <button onClick={goHome} className="group relative mb-10 inline-flex items-center gap-4 transition hover:opacity-95">
            <div className="absolute inset-0 sv-glow rounded-2xl bg-primary/25 blur-2xl transition group-hover:bg-primary/40" />
            <img
              src="/scanara-logo.png"
              alt="SCANARA"
              className="relative h-28 w-28 rounded-2xl object-contain"
            />
            <div className="relative text-left">
              <span className="block text-5xl font-extrabold tracking-tight text-foreground">
                SCANA<span className="text-primary">RA</span>
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Scenario Intelligence</span>
            </div>
          </button>

          {/* Hero — balanced, premium; less dominant than the brand */}
          <h1 className="mt-4 max-w-lg text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-[2.75rem]">
            Made for Engineers.
            <br />
            <span className="sv-gradient-text">Made by Engineers.</span>
          </h1>

          <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Join the global network where engineers create, share &amp; learn.
          </p>
          <p className="mt-2.5 max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
            The platform for engineering minds.
            <br />
            <span className="text-foreground/80">Where Experience Becomes Wisdom.</span>
          </p>
        </motion.div>

        {/* Right — auth card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="sv-card mx-auto w-full max-w-md rounded-2xl p-6 sm:p-8"
        >
          {/* Mobile logo (visible on small screens where the left panel is hidden) */}
          <button onClick={goHome} className="mb-6 flex items-center gap-3 lg:hidden">
            <img src="/scanara-logo.png" alt="SCANARA" className="h-14 w-14 rounded-xl object-contain" />
            <span className="text-3xl font-extrabold tracking-tight text-foreground">
              SCANA<span className="text-primary">RA</span>
            </span>
          </button>

          {/* ───── Forgot password screen ───── */}
          {screen === 'forgot' && (
            <div>
              <button onClick={() => { setScreen('login'); setForgotSent(false); setResetLink(null) }} className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground transition hover:text-foreground">
                <ArrowRight className="h-3.5 w-3.5 rotate-180" /> Back to sign in
              </button>
              <h2 className="text-xl font-bold text-foreground">Reset your password</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Enter your email and we&apos;ll send you a secure link to reset your password.
              </p>

              {forgotSent ? (
                <div className="mt-6 rounded-xl border border-success/30 bg-success/10 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-success" />
                  <p className="mt-2 text-sm font-semibold text-foreground">Check your email</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    If an account exists for <span className="font-medium text-foreground">{forgotEmail}</span>, a reset link is on its way.
                  </p>
                  {resetLink && (
                    <a
                      href={resetLink}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition hover:bg-primary/90"
                    >
                      <KeyRound className="h-3.5 w-3.5" /> Open reset link (demo)
                    </a>
                  )}
                </div>
              ) : (
                <div className="mt-5 space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="forgot-email" className="text-xs text-muted-foreground">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="forgot-email"
                        type="email"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="bg-background pl-9"
                        onKeyDown={(e) => e.key === 'Enter' && handleForgot()}
                      />
                    </div>
                  </div>
                  <Button onClick={handleForgot} disabled={loading} className="w-full gap-2 bg-primary hover:bg-primary/90">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
                    Send reset link
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* ───── Reset password screen ───── */}
          {screen === 'reset' && (
            <div>
              <button onClick={() => { setScreen('login'); setReset(null) }} className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground transition hover:text-foreground">
                <ArrowRight className="h-3.5 w-3.5 rotate-180" /> Back to sign in
              </button>
              <h2 className="text-xl font-bold text-foreground">Set a new password</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {resetEmail ? `Resetting password for ${resetEmail}` : 'Enter your new password below.'}
              </p>

              {resetDone ? (
                <div className="mt-6 rounded-xl border border-success/30 bg-success/10 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-success" />
                  <p className="mt-2 text-sm font-semibold text-foreground">Password updated</p>
                  <p className="mt-1 text-xs text-muted-foreground">Your password has been reset. You can now sign in with your new password.</p>
                  <Button onClick={() => { setScreen('login'); setReset(null); setResetDone(false); if (resetEmail) setEmail(resetEmail) }} className="mt-4 w-full gap-2 bg-primary hover:bg-primary/90">
                    Continue to sign in
                  </Button>
                </div>
              ) : (
                <div className="mt-5 space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="new-pw" className="text-xs text-muted-foreground">New password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="new-pw"
                        type={showPw ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Min 6 characters"
                        className="bg-background pl-9 pr-9"
                      />
                      <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                        {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="confirm-pw" className="text-xs text-muted-foreground">Confirm password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="confirm-pw"
                        type={showPw ? 'text' : 'password'}
                        value={confirmPw}
                        onChange={(e) => setConfirmPw(e.target.value)}
                        placeholder="Re-enter new password"
                        className="bg-background pl-9"
                        onKeyDown={(e) => e.key === 'Enter' && handleResetConfirm()}
                      />
                    </div>
                    {confirmPw && newPassword !== confirmPw && (
                      <p className="flex items-center gap-1 text-[11px] text-red-400">
                        <XCircle className="h-3 w-3" /> Passwords do not match
                      </p>
                    )}
                  </div>
                  <Button onClick={handleResetConfirm} disabled={loading} className="w-full gap-2 bg-primary hover:bg-primary/90">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
                    Reset password
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* ───── Login / Register screens ───── */}
          {(screen === 'login' || screen === 'register') && (
            <>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-foreground">
                  {screen === 'login' ? 'Welcome back' : 'Create your account'}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {screen === 'login' ? 'Sign in to your SCANARA account.' : 'Start sharing scenarios in minutes.'}
                </p>
              </div>

              <Tabs value={screen} onValueChange={(v) => setScreen(v as any)}>
                <TabsList className="grid w-full grid-cols-2 bg-secondary">
                  <TabsTrigger value="login">Sign in</TabsTrigger>
                  <TabsTrigger value="register">Create account</TabsTrigger>
                </TabsList>

                {/* LOGIN: Email → Password → Forgot? → Sign In → divider → social */}
                <TabsContent value="login" className="mt-5 space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-xs text-muted-foreground">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="bg-background pl-9" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="pw" className="text-xs text-muted-foreground">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="pw"
                        type={showPw ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="bg-background pl-9 pr-9"
                        onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                      />
                      <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                        {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  {/* Forgot password? */}
                  <div className="flex justify-end">
                    <button
                      onClick={() => { setScreen('forgot'); setForgotEmail(email); setForgotSent(false); setResetLink(null) }}
                      className="text-xs font-medium text-primary transition hover:text-primary/80"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <Button onClick={handleLogin} disabled={loading} className="w-full gap-2 bg-primary hover:bg-primary/90">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                    Sign in
                    <ArrowRight className="h-4 w-4" />
                  </Button>

                  {/* Social buttons below the form */}
                  <Divider />
                  <SocialButtons />
                </TabsContent>

                {/* REGISTER */}
                <TabsContent value="register" className="mt-5 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs text-muted-foreground">Full name</Label>
                      <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Chen" className="bg-background" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs text-muted-foreground">Title</Label>
                      <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Principal Architect" className="bg-background" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">Company</Label>
                    <Input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Acme Corp" className="bg-background" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input type="email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} placeholder="you@company.com" className="bg-background pl-9" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input type={showPw ? 'text' : 'password'} value={regPassword} onChange={(e) => setRegPassword(e.target.value)} placeholder="Min 6 characters" className="bg-background pl-9 pr-9" />
                      <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                        {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <Button onClick={handleRegister} disabled={loading} className="w-full gap-2 bg-primary hover:bg-primary/90">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                    Create account
                  </Button>

                  <Divider />
                  <SocialButtons />
                </TabsContent>
              </Tabs>
            </>
          )}

          <p className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
            <Lock className="h-3 w-3" /> By continuing you agree to SCANARA&apos;s Terms & Privacy Policy.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
