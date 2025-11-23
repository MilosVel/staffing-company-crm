import { useQuery } from '@tanstack/react-query';

import { managerApi } from '@/api/crm/manager-api';
import { managerKeys } from '@/features/company/api/queries/query-keys';

function getManagerContactTypes() {
  return managerApi.getManagerContactTypes();
}

export function useGetManagerContactTypes() {
  return useQuery({
    queryKey: managerKeys.contactTypes,
    queryFn: getManagerContactTypes,
  });
}
