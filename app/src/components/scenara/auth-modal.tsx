'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Logo } from './logo'
import { useAuth } from '@/hooks/use-auth'
import { toast } from 'sonner'
import { Sparkles, ShieldCheck, Zap, Brain, Loader2 } from 'lucide-react'

export function AuthModal({ open, onOpenChange, onSuccess }: {
  open: boolean
  onOpenChange: (o: boolean) => void
  onSuccess?: () => void
}) {
  const { login, refresh } = useAuth()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [loading, setLoading] = useState(false)

  // login fields
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // register fields
  const [name, setName] = useState('')
  const [title, setTitle] = useState('')
  const [company, setCompany] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPassword, setRegPassword] = useState('')

  const fillDemo = () => {
    setEmail('demo@scanara.ai')
    setPassword('demo1234')
    setMode('login')
  }

  const handleLogin = async () => {
    setLoading(true)
    try {
      const res = await login(email, password)
      if (res?.error) {
        toast.error('Invalid credentials')
      } else {
        toast.success('Welcome back to SCANARA')
        await refresh()
        onOpenChange(false)
        onSuccess?.()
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
        toast.error('Account created — please sign in')
        setMode('login')
        setEmail(regEmail)
      } else {
        toast.success('Welcome to SCANARA')
        await refresh()
        onOpenChange(false)
        onSuccess?.()
      }
    } catch {
      toast.error('Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md overflow-hidden border-border bg-popover p-0">
        <div className="relative">
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary/20 to-transparent" />
          <div className="relative p-6">
            <div className="flex items-center justify-between">
              <Logo size="sm" />
              <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">TSIP</span>
            </div>
            <DialogHeader className="mt-4 space-y-1 p-0 text-left">
              <DialogTitle className="text-xl text-foreground">
                {mode === 'login' ? 'Welcome back' : 'Join the network'}
              </DialogTitle>
              <DialogDescription className="text-muted-foreground">
                {mode === 'login' ? 'Sign in to your SCANARA intelligence center.' : 'Create your account and start sharing scenarios.'}
              </DialogDescription>
            </DialogHeader>

            <Tabs value={mode} onValueChange={(v) => setMode(v as any)} className="mt-5">
              <TabsList className="grid w-full grid-cols-2 bg-secondary">
                <TabsTrigger value="login">Sign in</TabsTrigger>
                <TabsTrigger value="register">Create account</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="mt-4 space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-xs text-muted-foreground">Email</Label>
                  <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="bg-background" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="pw" className="text-xs text-muted-foreground">Password</Label>
                  <Input id="pw" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="bg-background" onKeyDown={(e) => e.key === 'Enter' && handleLogin()} />
                </div>
                <Button onClick={handleLogin} disabled={loading} className="w-full gap-2 bg-primary hover:bg-primary/90">
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                  Enter Intelligence Center
                </Button>
                <button onClick={fillDemo} className="w-full text-center text-xs text-muted-foreground underline underline-offset-2 hover:text-primary">
                  Use demo account (demo@scanara.ai)
                </button>
              </TabsContent>

              <TabsContent value="register" className="mt-4 space-y-3">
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
                  <Input type="email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} placeholder="you@company.com" className="bg-background" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Password</Label>
                  <Input type="password" value={regPassword} onChange={(e) => setRegPassword(e.target.value)} placeholder="Min 6 characters" className="bg-background" />
                </div>
                <Button onClick={handleRegister} disabled={loading} className="w-full gap-2 bg-primary hover:bg-primary/90">
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                  Create account
                </Button>
              </TabsContent>
            </Tabs>

            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
              {[
                { icon: Brain, label: 'AI Analysis' },
                { icon: ShieldCheck, label: 'SOC2 Ready' },
                { icon: Zap, label: 'Real-time' },
              ].map((f) => (
                <div key={f.label} className="flex flex-col items-center gap-1 text-muted-foreground">
                  <f.icon className="h-4 w-4 text-primary" />
                  <span className="text-[10px]">{f.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
