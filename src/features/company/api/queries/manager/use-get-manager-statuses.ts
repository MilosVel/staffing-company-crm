import { useQuery } from '@tanstack/react-query';

import { managerApi } from '@/api/crm/manager-api';
import { managerKeys } from '@/features/company/api/queries/query-keys';

function getManagerStatuses() {
  return managerApi.getManagerStatuses();
}

export function useGetManagerStatuses() {
  return useQuery({
    queryKey: managerKeys.statuses,
    queryFn: getManagerStatuses,
  });
}
