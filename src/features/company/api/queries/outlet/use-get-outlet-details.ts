import { useQuery } from '@tanstack/react-query';

import { outletApi } from '@/api/crm/outlet-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';

function getOutletDetails(outletId: string) {
  return outletApi.getOutletDetails(+outletId);
}

export function useGetOutletDetails({
  isEnabled = true,
  outletId,
}: {
  isEnabled?: boolean;
  outletId: string;
}) {
  return useQuery({
    queryKey: outletKeys.outletDetails(outletId),
    queryFn: () => getOutletDetails(outletId),
    enabled: !!outletId && isEnabled,
  });
}
