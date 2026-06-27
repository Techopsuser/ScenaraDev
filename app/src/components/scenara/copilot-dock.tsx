'use client'

import { useState, useRef, useEffect } from 'react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useAppStore } from '@/lib/store'
import { Markdown } from './markdown'
import { Logo } from './logo'
import { toast } from 'sonner'
import { Bot, Send, Sparkles, X, Loader2, Trash2, Brain, Zap, BookOpen, ShieldAlert } from 'lucide-react'

interface Msg { role: 'user' | 'assistant'; content: string }

const SUGGESTIONS = [
  { icon: Brain, text: 'Analyze a Kubernetes webhook cascade failure' },
  { icon: ShieldAlert, text: 'What are common S3 bucket security mistakes?' },
  { icon: Zap, text: 'How can I cut my AWS bill by 30%?' },
  { icon: BookOpen, text: 'Create a learning path for Terraform' },
]

export function CopilotDock() {
  const { copilotOpen, setCopilot, view, selectedScenarioId } = useAppStore()
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'assistant', content: "Hi! I'm **SCANARA Copilot** — your always-available AI intelligence assistant. I can analyze scenarios, recommend architectures, teach concepts, predict failures, and generate solutions. What would you like to explore?" },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, loading])

  const context = view === 'scenario-detail' && selectedScenarioId
    ? `User is viewing scenario ${selectedScenarioId}`
    : `User is on the ${view} view`

  const send = async (text?: string) => {
    const content = (text || input).trim()
    if (!content || loading) return
    const newMsgs = [...messages, { role: 'user' as const, content }]
    setMessages(newMsgs)
    setInput('')
    setLoading(true)
    try {
      const res = await fetch('/api/ai/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMsgs.slice(-8).map((m) => ({ role: m.role, content: m.content })), context }),
      })
      const data = await res.json()
      setMessages([...newMsgs, { role: 'assistant', content: data.reply }])
    } catch {
      toast.error('Copilot is unavailable right now')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Sheet open={copilotOpen} onOpenChange={setCopilot}>
      <SheetContent side="right" className="flex w-full flex-col border-border bg-popover p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="relative grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-primary/30 to-transparent sv-glow">
                <Bot className="h-5 w-5 text-primary" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-success ring-2 ring-popover" />
              </div>
              <div>
                <SheetTitle className="text-sm font-semibold text-foreground">SCANARA Copilot</SheetTitle>
                <p className="text-[10px] text-success">● Online · Context-aware</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setMessages([messages[0]])} title="Clear conversation">
              <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
          </div>
        </SheetHeader>

        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-2.5 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`grid h-7 w-7 shrink-0 place-items-center rounded-md ${m.role === 'user' ? 'bg-secondary' : 'bg-primary/15'}`}>
                {m.role === 'user' ? <span className="text-xs font-bold text-foreground">U</span> : <Bot className="h-4 w-4 text-primary" />}
              </div>
              <div className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${m.role === 'user' ? 'bg-primary text-foreground' : 'border border-border bg-secondary/40 text-foreground/90'}`}>
                {m.role === 'assistant' ? <Markdown content={m.content} className="prose-sm" /> : m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-2.5">
              <div className="grid h-7 w-7 place-items-center rounded-md bg-primary/15"><Bot className="h-4 w-4 text-primary" /></div>
              <div className="flex items-center gap-1 rounded-lg border border-border bg-secondary/40 px-3 py-3">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" style={{ animationDelay: '0.15s' }} />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" style={{ animationDelay: '0.3s' }} />
              </div>
            </div>
          )}

          {messages.length <= 1 && (
            <div className="space-y-2 pt-2">
              <p className="px-1 text-[10px] uppercase tracking-wide text-muted-foreground">Try asking</p>
              {SUGGESTIONS.map((s) => (
                <button key={s.text} onClick={() => send(s.text)} className="flex w-full items-center gap-2 rounded-lg border border-border bg-background/40 p-2.5 text-left text-xs text-muted-foreground transition hover:border-primary/40 hover:text-foreground">
                  <s.icon className="h-4 w-4 shrink-0 text-primary" /> {s.text}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-border p-3">
          <div className="relative">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
              placeholder="Ask anything about scenarios, architecture, security..."
              className="min-h-[44px] resize-none bg-background pr-10 text-sm"
              rows={1}
            />
            <button
              onClick={() => send()}
              disabled={!input.trim() || loading}
              className="absolute bottom-2 right-2 grid h-7 w-7 place-items-center rounded-md bg-primary text-foreground transition hover:bg-primary/90 disabled:opacity-40"
            >
              {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
            </button>
          </div>
          <p className="mt-1.5 text-center text-[10px] text-muted-foreground">Powered by SCANARA · Context: {view}</p>
        </div>
      </SheetContent>
    </Sheet>
  )
}
