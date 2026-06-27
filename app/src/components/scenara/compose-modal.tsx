'use client'

import { useState, useRef } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { useAppStore } from '@/lib/store'
import { useAuth } from '@/hooks/use-auth'
import { TECH_REGISTRY } from '@/lib/tech-registry'
import { SCENARIO_TEMPLATES } from '@/lib/scenario-templates'
import { TechLogo } from './tech-logo'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { computeDNA } from '@/lib/dna'
import { DNAStrip } from './dna'
import {
  X, Upload, FileText, Image as ImageIcon, FileArchive, FileCode, Plus, Loader2,
  Sparkles, Send,
} from 'lucide-react'

const CATEGORIES = ['incident', 'architecture', 'migration', 'optimization', 'security', 'deployment', 'failure', 'recovery']
const DIFFICULTIES = ['beginner', 'intermediate', 'advanced', 'expert']
const INDUSTRIES = ['fintech', 'healthtech', 'ecommerce', 'saas', 'ai', 'media', 'gaming', 'government', 'telco', 'manufacturing', 'other']
const COMPANY_SIZES = ['startup', 'smb', 'enterprise', 'government']

function fileIcon(type: string) {
  if (type.startsWith('image/')) return ImageIcon
  if (type.includes('zip') || type.includes('compressed')) return FileArchive
  if (type.includes('json') || type.includes('yaml') || type.includes('text') || type.includes('code')) return FileCode
  return FileText
}

export function ComposeModal() {
  const { composerOpen, setComposer } = useAppStore()
  const { refresh } = useAuth()
  const fileRef = useRef<HTMLInputElement>(null)

  const [title, setTitle] = useState('')
  const [summary, setSummary] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('incident')
  const [difficulty, setDifficulty] = useState('intermediate')
  const [industry, setIndustry] = useState('')
  const [companySize, setCompanySize] = useState('')
  const [tags, setTags] = useState('')
  const [selectedTech, setSelectedTech] = useState<string[]>([])
  const [techQuery, setTechQuery] = useState('')
  const [attachments, setAttachments] = useState<any[]>([])
  const [uploading, setUploading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const dna = computeDNA({ title, summary, content, category, difficulty })

  const filteredTech = TECH_REGISTRY.filter((t) =>
    t.name.toLowerCase().includes(techQuery.toLowerCase()) && !selectedTech.includes(t.slug),
  ).slice(0, 8)

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    setUploading(true)
    try {
      const fd = new FormData()
      Array.from(files).forEach((f) => fd.append('files', f))
      const res = await fetch('/api/upload', { method: 'POST', body: fd })
      const data = await res.json()
      setAttachments((prev) => [...prev, ...(data.files || [])])
      toast.success(`${data.files?.length || 0} file(s) attached`)
    } catch {
      toast.error('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const submit = async () => {
    if (!title.trim() || !summary.trim() || !content.trim()) {
      toast.error('Title, summary and content are required')
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('/api/scenarios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, summary, content, category, difficulty, industry, companySize, tags, technologies: selectedTech, attachments }),
      })
      const data = await res.json()
      if (!res.ok) {
        toast.error(data.error || 'Failed to publish')
        return
      }
      toast.success('Scenario published! +100 XP')
      await refresh()
      // reset
      setTitle(''); setSummary(''); setContent(''); setTags(''); setSelectedTech([]); setAttachments([])
      setComposer(false)
      window.location.reload()
    } catch {
      toast.error('Failed to publish')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={composerOpen} onOpenChange={setComposer}>
      <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto border-border bg-popover p-0">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-popover/95 px-6 py-3 backdrop-blur">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <DialogTitle className="text-base font-semibold text-foreground">Scenario Creation Engine</DialogTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setComposer(false)}><X className="h-4 w-4" /></Button>
        </div>

        <div className="space-y-5 px-6 py-5">
          {/* Quick-start templates */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 text-primary" /> Quick-start templates
            </Label>
            <div className="flex flex-wrap gap-1.5">
              {SCENARIO_TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTitle(`${t.title}: [Your Title Here]`)
                    setContent(t.content)
                    setCategory(t.category)
                    setDifficulty(t.difficulty)
                    setTags(t.tags)
                    toast.success(`Loaded "${t.title}" template`)
                  }}
                  className="flex items-center gap-1.5 rounded-full border border-border bg-secondary/40 px-2.5 py-1 text-xs transition hover:border-primary/40 hover:bg-secondary"
                  title={t.description}
                >
                  <span>{t.icon}</span>
                  <span className="text-foreground/80">{t.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Title *</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Cascading K8s API Server Failure During Peak Traffic" className="bg-background" />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Summary * (1-2 sentences)</Label>
            <Textarea value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="A concise summary of the scenario..." className="bg-background" rows={2} />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Field label="Category">
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm">
                {CATEGORIES.map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
              </select>
            </Field>
            <Field label="Difficulty">
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm">
                {DIFFICULTIES.map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
              </select>
            </Field>
            <Field label="Industry">
              <select value={industry} onChange={(e) => setIndustry(e.target.value)} className="w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm">
                <option value="">Any</option>
                {INDUSTRIES.map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
              </select>
            </Field>
            <Field label="Company Size">
              <select value={companySize} onChange={(e) => setCompanySize(e.target.value)} className="w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm">
                <option value="">Any</option>
                {COMPANY_SIZES.map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
              </select>
            </Field>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Content * (Markdown supported)</Label>
            <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="## Background&#10;&#10;Describe the scenario in detail..." className="bg-background font-mono text-sm" rows={10} />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Technologies</Label>
            {selectedTech.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {selectedTech.map((sl) => {
                  const t = TECH_REGISTRY.find((x) => x.slug === sl)!
                  return (
                    <button key={sl} onClick={() => setSelectedTech(selectedTech.filter((s) => s !== sl))} className="flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-2 py-1 text-xs">
                      <TechLogo slug={sl} color={t.color} size={14} /> {t.name} <X className="h-3 w-3" />
                    </button>
                  )
                })}
              </div>
            )}
            <div className="relative">
              <Input value={techQuery} onChange={(e) => setTechQuery(e.target.value)} placeholder="Add technologies (AWS, Kubernetes...)" className="bg-background" />
              {techQuery && filteredTech.length > 0 && (
                <div className="absolute z-20 mt-1 w-full rounded-md border border-border bg-popover p-1 shadow-xl">
                  {filteredTech.map((t) => (
                    <button key={t.slug} onClick={() => { setSelectedTech([...selectedTech, t.slug]); setTechQuery('') }} className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-secondary">
                      <TechLogo slug={t.slug} color={t.color} size={18} /> {t.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Attachments */}
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Attachments (images, logs, PDFs, ZIP, code, manifests — up to 25MB each)</Label>
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); handleFiles(e.dataTransfer.files) }}
              onClick={() => fileRef.current?.click()}
              className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-background/40 py-6 transition hover:border-primary/50"
            >
              {uploading ? <Loader2 className="h-6 w-6 animate-spin text-primary" /> : <Upload className="h-6 w-6 text-muted-foreground" />}
              <p className="text-xs text-muted-foreground">Drag & drop or click to upload</p>
              <input ref={fileRef} type="file" multiple className="hidden" onChange={(e) => handleFiles(e.target.files)} />
            </div>
            {attachments.length > 0 && (
              <div className="grid gap-2 sm:grid-cols-2">
                {attachments.map((a, i) => {
                  const Icon = fileIcon(a.type)
                  return (
                    <div key={i} className="flex items-center gap-2 rounded-md border border-border bg-background/40 p-2 text-xs">
                      <Icon className="h-4 w-4 shrink-0 text-primary" />
                      <span className="flex-1 truncate text-foreground/90">{a.name}</span>
                      <span className="text-muted-foreground">{(a.size / 1024).toFixed(0)}KB</span>
                      <button onClick={() => setAttachments(attachments.filter((_, j) => j !== i))} className="text-muted-foreground hover:text-red-400"><X className="h-3.5 w-3.5" /></button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Live DNA preview */}
          <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-xs font-semibold text-foreground">Live Scenario DNA Preview</span>
              <span className="ml-auto text-[10px] text-muted-foreground">Updates as you type</span>
            </div>
            <DNAStrip scenario={dna} compact />
          </div>

          <div className="flex items-center justify-between border-t border-border pt-4">
            <p className="text-xs text-muted-foreground">Publishing awards <span className="font-semibold text-primary">+100 XP</span></p>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setComposer(false)}>Cancel</Button>
              <Button onClick={submit} disabled={submitting} className="gap-1.5 bg-primary hover:bg-primary/90">
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Publish Scenario
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      {children}
    </div>
  )
}
