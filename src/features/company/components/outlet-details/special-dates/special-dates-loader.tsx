import { Skeleton } from '@/components/ui/skeleton';

export function SpecialDatesLoader() {
  return (
    <>
      <div className="mb-6 grid grid-cols-[1fr_auto] gap-4">
        <Skeleton className="min-w-[215px] max-w-md w-full h-[44px] rounded-md" />

        <Skeleton className="h-6 w-20 rounded-md" />
      </div>
      <div className="space-y-2">
        {[...Array(6)].map((_, index) => (
          <div
            key={index}
            className="grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-2"
          >
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-8 w-7" />
          </div>
        ))}
      </div>
    </>
  );
}
