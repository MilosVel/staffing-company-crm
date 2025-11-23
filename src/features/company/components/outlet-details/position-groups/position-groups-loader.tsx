import { Fragment } from 'react';

import { Skeleton } from '@/components/ui/skeleton';
import { TABLE_COLUMNS } from '@/features/company/components/outlet-details/position-groups/position-groups-config';
import { cn } from '@/utils/theme';

const MEMBERS_PER_GROUP = 2;
const TOTAL_GROUPS = 3;

export function PositionGroupsLoader() {
  const skeletonItems = Array.from({ length: TOTAL_GROUPS }, (_, i) => (
    <Fragment key={i}>
      <div className="bg-card rounded-lg p-4 mt-6 shadow">
        <div className="flex justify-between items-center mb-3">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-8 w-24" />
        </div>
        <div className="border rounded-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr>
                  {TABLE_COLUMNS.map((column) => (
                    <th
                      key={column.id}
                      className={cn(
                        'px-4 h-10 text-left text-xs font-medium text-muted-foreground whitespace-nowrap',
                        column.className,
                      )}
                    >
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: MEMBERS_PER_GROUP }, (_, memberIndex) => (
                  <tr key={memberIndex} className="border-t">
                    <td className="px-4 py-3 pr-8">
                      <div className="flex items-center gap-x-4">
                        <Skeleton className="h-10 w-10 rounded-md" />
                        <div>
                          <Skeleton className="h-4 w-40 mb-1" />
                          <Skeleton className="h-3 w-32" />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Skeleton className="h-4 w-16" />
                    </td>
                    <td className="px-4 py-3">
                      <Skeleton className="h-4 w-28" />
                    </td>
                    <td className="px-4 py-3">
                      <Skeleton className="h-4 w-24" />
                    </td>
                    <td className="px-4 py-3">
                      <Skeleton className="h-4 w-16" />
                    </td>
                    <td className="px-4 py-3">
                      <Skeleton className="h-4 w-20" />
                    </td>
                    <td className="px-4 py-3">
                      <Skeleton className="h-5 w-20" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-center">
                        <Skeleton className="h-7 w-7" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Fragment>
  ));

  return (
    <div className="space-y-6 mt-6">
      <div>
        <Skeleton className="h-10 w-2/3" />
      </div>
      {skeletonItems}
    </div>
  );
}
