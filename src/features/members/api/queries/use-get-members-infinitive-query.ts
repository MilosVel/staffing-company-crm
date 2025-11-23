import { useInfiniteQuery } from '@tanstack/react-query';

import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';
import type { GlobalFilters } from '@/types';

function getMembersList(filters: GlobalFilters) {
  return membersApi.getMembersList(filters);
}

export function useGetMembersInifinitiveList({
  filters,
}: {
  filters: GlobalFilters;
}) {
  return useInfiniteQuery({
    queryKey: membersKeys.membersList(JSON.stringify(filters)),
    queryFn: ({ pageParam = 1 }) =>
      getMembersList({ ...filters, page: pageParam }),
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });
}
