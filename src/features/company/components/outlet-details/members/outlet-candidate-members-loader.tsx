import { memo } from 'react';

import { Skeleton } from '@/components/ui/skeleton';

function CandidateMembersLoaderComponent() {
  const skeletonItems = Array.from({ length: 5 }, (_, i) => (
    <div
      key={i}
      className="grid grid-cols-[300px_1fr] md:gap-8 p-2 border rounded bg-card"
    >
      <div className="flex items-center gap-x-4">
        <Skeleton className="h-10 w-10 rounded-md" />
        <Skeleton className="h-5 w-40" />
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        {Array.from({ length: 3 }, (_, j) => (
          <Skeleton key={j} className="h-7 w-24" />
        ))}
      </div>
    </div>
  ));

  return (
    <div className="space-y-3 h-full overflow-y-auto mt-4">{skeletonItems}</div>
  );
}

export const CandidateMembersLoader = memo(CandidateMembersLoaderComponent);
