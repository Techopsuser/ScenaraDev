'use client'

import { cn } from '@/lib/utils'

export function Logo({ showWord = true, size = 'md', className }: { showWord?: boolean; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const dim = size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-12 w-12' : 'h-9 w-9'
  const text = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl'
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div className={cn('relative grid place-items-center', dim)}>
        <div className="absolute inset-0 sv-glow rounded-lg bg-primary/20 blur-md" />
        <img
          src="/scanara-logo.png"
          alt="SCANARA"
          className="relative h-full w-full rounded-lg object-contain"
        />
      </div>
      {showWord && (
        <span className={cn('font-bold tracking-tight text-foreground', text)}>
          SCANA<span className="text-primary">RA</span>
        </span>
      )}
    </div>
  )
}
