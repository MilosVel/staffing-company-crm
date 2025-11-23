import { useQuery } from '@tanstack/react-query';

import { managerApi } from '@/api/crm/manager-api';
import { managerKeys } from '@/features/company/api/queries/query-keys';

function getManagerRoles() {
  return managerApi.getManagerRoles();
}

export function useGetManagerRoles() {
  return useQuery({
    queryKey: managerKeys.roles,
    queryFn: getManagerRoles,
  });
}
