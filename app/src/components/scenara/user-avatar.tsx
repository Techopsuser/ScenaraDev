'use client'

import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export function UserAvatar({ name, image, level, size = 32, className }: {
  name?: string | null
  image?: string | null
  level?: number | null
  size?: number
  className?: string
}) {
  const initials = (name || '?').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
  return (
    <div className={cn('relative', className)} style={{ width: size, height: size }}>
      <Avatar style={{ width: size, height: size }} className="border border-border">
        {image && <AvatarImage src={image} alt={name || 'user'} />}
        <AvatarFallback className="bg-gradient-to-br from-primary/30 to-secondary text-xs font-semibold text-foreground">
          {initials}
        </AvatarFallback>
      </Avatar>
      {level != null && level > 0 && (
        <span
          className="absolute -bottom-1 -right-1 grid place-items-center rounded-full bg-primary px-1 text-[9px] font-bold text-foreground ring-2 ring-background"
          style={{ minWidth: size * 0.42, height: size * 0.42 }}
        >
          {level}
        </span>
      )}
    </div>
  )
}
