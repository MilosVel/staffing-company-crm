import { Skeleton } from '@/components/ui/skeleton';

export function RolesListLoader() {
  const skeletonItems = Array.from({ length: 4 }, (_, i) => (
    <div key={i} className="rounded-lg border border-muted p-6 bg-card">
      <div>
        <Skeleton className="h-4 w-[150px]" />
      </div>
      <div className="mt-8 flex items-center gap-2">
        <Skeleton className="h-4 w-full" />
      </div>
    </div>
  ));

  return skeletonItems;
}
