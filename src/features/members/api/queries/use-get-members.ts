import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';
import type { GlobalFilters } from '@/types';

function getMembersList(filters: GlobalFilters) {
  return membersApi.getMembersList(filters);
}

export function useGetMembersList({ filters }: { filters: GlobalFilters }) {
  return useQuery({
    queryKey: membersKeys.membersList(JSON.stringify(filters)),
    queryFn: () => getMembersList(filters),
    placeholderData: keepPreviousData,
  });
}
