import { Skeleton } from '@/components/ui/skeleton';

export const ShiftStatsChartSkeleton = () => {
  return (
    <div className="w-full my-6">
      <div className="block sm:hidden">
        <div className="w-full bg-card rounded-lg">
          <div className="grid grid-cols-3 gap-4 p-4 border-b">
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-4 w-12 ml-auto" />
            <Skeleton className="h-4 w-16 ml-auto" />
          </div>
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className={`grid grid-cols-3 gap-4 p-4 ${index < 4 ? 'border-b' : ''}`}
            >
              <div className="flex items-center gap-2">
                <Skeleton className="w-3 h-3 rounded-full" />
                <Skeleton className="h-4 w-20" />
              </div>
              <Skeleton className="h-4 w-8 ml-auto" />
              <Skeleton className="h-4 w-10 ml-auto" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid-cols-5 items-baseline hidden sm:grid">
        <div className="flex flex-col items-center space-y-2">
          <Skeleton className="h-42 w-22" />
          <Skeleton className="h-4 w-16" />
        </div>
        <div className="flex flex-col items-center space-y-2">
          <Skeleton className="h-24 w-22" />
          <Skeleton className="h-4 w-16" />
        </div>
        <div className="flex flex-col items-center space-y-2">
          <Skeleton className="h-20 w-22" />
          <Skeleton className="h-4 w-16" />
        </div>
        <div className="flex flex-col items-center space-y-2">
          <Skeleton className="h-12 w-22" />
          <Skeleton className="h-4 w-16" />
        </div>
        <div className="flex flex-col items-center space-y-2">
          <Skeleton className="h-32 w-22" />
          <Skeleton className="h-4 w-16" />
        </div>
      </div>
    </div>
  );
};
