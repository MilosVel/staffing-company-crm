import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';
import type { GlobalFilters } from '@/types';

function getMemberSpecialPricesHistory(
  memberId: number,
  filters: GlobalFilters,
) {
  return membersApi.getMemberSpecialPriceHistory(memberId, filters);
}

export function useGetMemberSpecialPricesHistory({
  memberId,
  filters,
}: {
  memberId: number;
  filters: GlobalFilters;
}) {
  return useQuery({
    queryKey: membersKeys.memberSpecialPricesHistory(
      JSON.stringify({ memberId, filters }),
    ),
    queryFn: () => getMemberSpecialPricesHistory(memberId, filters),
    placeholderData: keepPreviousData,
  });
}
