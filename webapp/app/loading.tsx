import { Skeleton } from "@next-hat/ui/components/ui/skeleton"

export default function RegistryLoading() {
  return (
    <div role="status" className="registry-container flex flex-col gap-6 py-12">
      <span className="sr-only">Loading Nanocl Registry…</span>
      <Skeleton className="h-4 w-32 motion-reduce:animate-none" />
      <Skeleton className="h-12 w-full max-w-sm motion-reduce:animate-none" />
      <Skeleton className="h-6 w-full max-w-xl motion-reduce:animate-none" />
      <Skeleton className="mt-8 h-12 w-full motion-reduce:animate-none" />
    </div>
  )
}
