import { Skeleton } from "@/components/ui/skeleton";

/**
 * Root loading fallback displayed while route segments stream.
 *
 * Runtime: Server Component.
 */
export default function RootLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-4 w-full max-w-xl" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="aspect-[3/4] w-full rounded-lg" />
        ))}
      </div>
    </div>
  );
}
