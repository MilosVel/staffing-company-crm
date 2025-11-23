import { useQuery } from '@tanstack/react-query';

import { managerApi } from '@/api/crm/manager-api';
import { managerKeys } from '@/features/company/api/queries/query-keys';

function getManagerOutlets(managerId: number) {
  return managerApi.getManagerOutlets(managerId);
}

export function useGetManagerOutlets({ managerId }: { managerId: number }) {
  return useQuery({
    queryKey: managerKeys.managerOutlets(managerId),
    queryFn: () => getManagerOutlets(managerId),
    enabled: !!managerId,
  });
}
