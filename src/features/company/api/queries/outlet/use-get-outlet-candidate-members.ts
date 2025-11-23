import { useInfiniteQuery } from '@tanstack/react-query';

import { outletApi } from '@/api/crm/outlet-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import type { GlobalFilters } from '@/types';

function handleGetOutletCandidateMembers({
  outletId,
  filters,
}: {
  outletId: string;
  filters: GlobalFilters;
}) {
  return outletApi.getOutletCandidateMembers(+outletId, filters);
}

export function useGetOutletCandidateMembers({
  filters,
  outletId,
}: {
  outletId: string;
  filters: GlobalFilters;
}) {
  return useInfiniteQuery({
    queryKey: outletKeys.outletCandidatedMembers(
      JSON.stringify({ ...filters, outletId }),
    ),
    queryFn: ({ pageParam = 1 }) =>
      handleGetOutletCandidateMembers({
        ...{ filters, page: pageParam },
        outletId,
      }),
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });
}
