import { cn } from '../../utils/helpers'

export const Skeleton = ({ className }) => (
  <div
    className={cn(
      'animate-pulse rounded-xl bg-zinc-200/80 dark:bg-zinc-800',
      className,
    )}
  />
)

export const TaskSkeleton = () => (
  <div className="flex items-center gap-4 rounded-2xl border border-zinc-100 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
    <Skeleton className="h-5 w-5 rounded-full" />
    <div className="flex-1 space-y-2">
      <Skeleton className="h-4 w-3/5" />
      <Skeleton className="h-3 w-2/5" />
    </div>
    <Skeleton className="h-6 w-16 rounded-full" />
  </div>
)

export const CardSkeleton = () => (
  <div className="rounded-2xl border border-zinc-100 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
    <Skeleton className="mb-3 h-4 w-24" />
    <Skeleton className="mb-2 h-8 w-16" />
    <Skeleton className="h-3 w-32" />
  </div>
)

export default Skeleton
