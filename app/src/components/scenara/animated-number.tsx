'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export function AnimatedNumber({ value, className, duration = 1200, format }: {
  value: number
  className?: string
  duration?: number
  format?: (n: number) => string
}) {
  const [display, setDisplay] = useState(0)
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)
  const rafRef = useRef<number | null>(null)

  // Track visibility
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver((entries) => {
      setVisible(entries[0].isIntersecting)
    }, { threshold: 0.3 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Animate whenever value or visibility changes
  useEffect(() => {
    if (!visible) return
    const from = display
    const to = value
    if (from === to) return
    const start = performance.now()
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(Math.round(from + (to - from) * eased))
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        setDisplay(to)
        rafRef.current = null
      }
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [value, visible, duration])

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {format ? format(display) : display.toLocaleString()}
    </span>
  )
}
