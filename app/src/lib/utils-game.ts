export function xpForLevel(level: number): number {
  return 100 + (level - 1) * 75
}

export function levelFromXp(xp: number): number {
  let level = 1
  let need = xpForLevel(level)
  let acc = 0
  while (xp >= acc + need) {
    acc += need
    level++
    need = xpForLevel(level)
  }
  return level
}

export function levelProgress(xp: number): { level: number; current: number; needed: number; pct: number } {
  let level = 1
  let acc = 0
  let need = xpForLevel(level)
  while (xp >= acc + need) {
    acc += need
    level++
    need = xpForLevel(level)
  }
  const current = xp - acc
  return { level, current, needed: need, pct: Math.round((current / need) * 100) }
}

export function timeAgo(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const s = Math.floor((Date.now() - d.getTime()) / 1000)
  if (s < 60) return 'just now'
  const m = Math.floor(s / 60)
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  const days = Math.floor(h / 24)
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  if (months < 12) return `${months}mo ago`
  return `${Math.floor(months / 12)}y ago`
}

export function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K'
  return String(n)
}
