import { Skeleton } from "@/components/ui/skeleton"

export function DashboardTaskSkeleton() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4">
      <div className="space-y-2 w-full sm:max-w-[70%]">
        <div className="flex items-center gap-2 mb-2">
          <Skeleton className="h-5 w-32 sm:w-48" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <Skeleton className="h-4 w-full sm:w-80" />
      </div>
      <div className="flex items-center gap-2 mt-2 sm:mt-0">
        <Skeleton className="h-9 w-8 sm:w-24 rounded-pill" />
        <Skeleton className="h-9 w-24 rounded-pill" />
      </div>
    </div>
  )
}

export function DashboardListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="rounded-lg border bg-white divide-y divide-border">
      {Array.from({ length: count }).map((_, i) => (
        <DashboardTaskSkeleton key={i} />
      ))}
    </div>
  )
}
