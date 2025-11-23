import { Fragment } from 'react';

import { Skeleton } from '@/components/ui/skeleton';

const TOTAL_MEMBERS = 5;

export function MemberListLoader() {
  const skeletonItems = Array.from({ length: TOTAL_MEMBERS }, (_, i) => (
    <Fragment key={i}>
      <div className="flex items-center justify-between p-2 border rounded bg-card">
        <div className="space-y-2">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-4 w-48" />
        </div>
        <Skeleton className="h-9 w-24" />
      </div>
    </Fragment>
  ));

  return (
    <div className="space-y-3 h-full overflow-y-auto mt-4">{skeletonItems}</div>
  );
}
