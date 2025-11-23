import { useQuery } from '@tanstack/react-query';

import { outletApi } from '@/api/crm/outlet-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';

function getOutletManagers(outletId: string) {
  return outletApi.getOutletManagers(+outletId);
}

export function useGetOutletManagers({ outletId }: { outletId: string }) {
  return useQuery({
    queryKey: outletKeys.outletManagers(outletId),
    queryFn: () => getOutletManagers(outletId),
    enabled: !!outletId,
  });
}
