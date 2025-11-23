import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { membersApi } from '@/api/members/members-api';
import { generalPositionKeys } from '@/shared/api/queries/shared-query-keys';
import type { GlobalFilters } from '@/types';

function getGeneralPositionList(filters: GlobalFilters) {
  return membersApi.getPositions(filters);
}

export function useGetGeneralPositionList({
  filters,
}: {
  filters: GlobalFilters;
}) {
  return useQuery({
    queryKey: generalPositionKeys.list(JSON.stringify(filters)),
    queryFn: () => getGeneralPositionList(filters),
    placeholderData: keepPreviousData,
  });
}
