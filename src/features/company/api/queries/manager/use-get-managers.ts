import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { managersApi } from '@/api/crm/managers';
import { managerKeys } from '@/features/company/api/queries/query-keys';
import type { GlobalFilters } from '@/types';

function getManagersList(filters: GlobalFilters) {
  return managersApi.getManagers(filters);
}

export function useGetManagersList({ filters }: { filters: GlobalFilters }) {
  return useQuery({
    queryKey: managerKeys.managersList(JSON.stringify(filters)),
    queryFn: () => getManagersList(filters),
    placeholderData: keepPreviousData,
  });
}
