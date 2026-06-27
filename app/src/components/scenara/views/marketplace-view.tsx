'use client'

import { useState } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Store, Download, Star, ShoppingCart, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

const CATS = ['all', 'template', 'architecture', 'playbook', 'guide', 'training', 'pack']
const CAT_ICONS: Record<string, string> = {
  template: '📋', architecture: '🏗️', playbook: '📕', guide: '📘', training: '🎓', pack: '📦',
}

export function MarketplaceView() {
  const [cat, setCat] = useState('all')

  const { data } = useQuery({
    queryKey: ['marketplace', cat],
    queryFn: async () => (await fetch('/api/marketplace').then((r) => r.json())),
  })
  const items: any[] = (data?.items || []).filter((i: any) => cat === 'all' || i.category === cat)

  const purchaseMut = useMutation({
    mutationFn: async (id: string) => fetch(`/api/marketplace/${id}/purchase`, { method: 'POST' }).then((r) => r.json()),
    onSuccess: (d) => d.error ? toast.error(d.error) : toast.success('Purchased! Added to your library'),
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground">
          <Store className="h-6 w-6 text-primary" /> Technology Marketplace
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Buy and sell scenario templates, architectures, playbooks, guides, and premium knowledge assets.</p>
      </div>

      <div className="mb-6 flex flex-wrap gap-1.5">
        {CATS.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={cn('rounded-full border px-3 py-1 text-xs font-medium capitalize transition', cat === c ? 'border-primary/50 bg-primary/10 text-foreground' : 'border-border bg-secondary/30 text-muted-foreground hover:text-foreground')}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <motion.div key={item.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="sv-card sv-card-hover flex flex-col rounded-xl p-5">
            <div className="flex items-start justify-between">
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-primary/15 text-2xl">{CAT_ICONS[item.category] || '📦'}</div>
              <div className="flex items-center gap-1 rounded-md border border-border px-2 py-0.5 text-xs">
                <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                <span className="font-medium text-foreground">{item.rating.toFixed(1)}</span>
              </div>
            </div>
            <h3 className="mt-3 text-base font-semibold text-foreground">{item.title}</h3>
            <p className="mt-1 line-clamp-3 flex-1 text-sm text-muted-foreground">{item.description}</p>
            <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
              <div>
                <span className="text-xs text-muted-foreground">by {item.seller?.name || 'SCANARA'}</span>
                <div className="flex items-center gap-1 text-[11px] text-muted-foreground"><Download className="h-3 w-3" /> {item.downloads} downloads</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-primary">{item.price === 0 ? 'Free' : `${item.price}`}</div>
                {item.price > 0 && <div className="text-[10px] text-muted-foreground">credits</div>}
              </div>
            </div>
            <Button size="sm" onClick={() => purchaseMut.mutate(item.id)} disabled={purchaseMut.isPending} className="mt-3 gap-1.5 bg-primary hover:bg-primary/90">
              <ShoppingCart className="h-3.5 w-3.5" /> {item.price === 0 ? 'Get Free' : 'Purchase'}
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
