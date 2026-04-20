import { cn } from "@/lib/utils"

type TableSkeletonProps = {
  rows?: number
  columns?: number
  className?: string
}

export function TableSkeleton({ rows = 5, columns = 6, className }: TableSkeletonProps) {
  return (
    <div className={cn("space-y-3", className)} aria-hidden="true">
      <div className="grid grid-cols-6 gap-2">
        {Array.from({ length: columns }).map((_, index) => (
          <div key={`head-${index}`} className="h-6 animate-pulse rounded bg-muted" />
        ))}
      </div>
      <div className="space-y-2">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={`row-${rowIndex}`} className="grid grid-cols-6 gap-2">
            {Array.from({ length: columns }).map((_, colIndex) => (
              <div
                key={`cell-${rowIndex}-${colIndex}`}
                className="h-7 animate-pulse rounded bg-muted/70"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
