import { useQuery } from '@tanstack/react-query';

import { outletApi } from '@/api/crm/outlet-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';

function getOutletSpecialDates(outletId: string) {
  return outletApi.getOutletSpecialDates(outletId);
}

export function useGetOutletSpecialDates({ outletId }: { outletId: string }) {
  return useQuery({
    queryKey: outletKeys.outletSpecialDates(outletId),
    queryFn: () => getOutletSpecialDates(outletId),
    enabled: !!outletId,
  });
}
