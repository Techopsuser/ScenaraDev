'use client'

// Premium skeleton loaders matching real component shapes.

export function ScenarioCardSkeleton() {
  return (
    <div className="sv-card rounded-xl p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex gap-2">
          <div className="sv-shimmer h-5 w-16 rounded-md" />
          <div className="sv-shimmer h-5 w-20 rounded-md" />
        </div>
        <div className="sv-shimmer h-6 w-12 rounded-md" />
      </div>
      <div className="sv-shimmer mb-2 h-5 w-full rounded" />
      <div className="sv-shimmer mb-4 h-4 w-3/4 rounded" />
      <div className="mb-4 flex gap-1.5">
        <div className="sv-shimmer h-5 w-16 rounded-full" />
        <div className="sv-shimmer h-5 w-20 rounded-full" />
        <div className="sv-shimmer h-5 w-14 rounded-full" />
      </div>
      <div className="flex items-center justify-between border-t border-border/60 pt-3">
        <div className="flex items-center gap-2">
          <div className="sv-shimmer h-6 w-6 rounded-full" />
          <div>
            <div className="sv-shimmer h-3 w-20 rounded" />
            <div className="sv-shimmer mt-1 h-2 w-16 rounded" />
          </div>
        </div>
        <div className="flex gap-3">
          <div className="sv-shimmer h-3 w-8 rounded" />
          <div className="sv-shimmer h-3 w-8 rounded" />
          <div className="sv-shimmer h-3 w-8 rounded" />
        </div>
      </div>
    </div>
  )
}

export function ScenarioGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {Array.from({ length: count }).map((_, i) => (
        <ScenarioCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function KpiSkeleton() {
  return (
    <div className="sv-card rounded-xl p-3">
      <div className="flex items-center justify-between">
        <div className="sv-shimmer h-2.5 w-16 rounded" />
        <div className="sv-shimmer h-3.5 w-3.5 rounded" />
      </div>
      <div className="sv-shimmer mt-2 h-6 w-12 rounded" />
    </div>
  )
}
