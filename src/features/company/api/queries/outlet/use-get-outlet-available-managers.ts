import { useQuery } from '@tanstack/react-query';

import { outletApi } from '@/api/crm/outlet-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';

function getOutletAvailableManagers(outletId: number) {
  return outletApi.getOutletAvailableManagers(outletId);
}

export function useGetOutletAvailableManagers({
  outletId,
}: {
  outletId: number;
}) {
  return useQuery({
    queryKey: outletKeys.outletAvailableManagers(outletId),
    queryFn: () => getOutletAvailableManagers(outletId),
    enabled: !!outletId,
  });
}
