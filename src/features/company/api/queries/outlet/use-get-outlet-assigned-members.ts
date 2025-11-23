import { useQuery } from '@tanstack/react-query';

import { outletApi } from '@/api/crm/outlet-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import type { GlobalFilters } from '@/types';

function handleGetOutletAssignedMembers(
  outletId: string,
  filters: GlobalFilters,
) {
  return outletApi.getOutletAssignedMembers(+outletId, filters);
}

export function useGetOutletAssignedMembers({
  outletId,
  filters,
}: {
  outletId: string;
  filters: GlobalFilters;
}) {
  return useQuery({
    queryKey: outletKeys.outletAssignedMembers(
      JSON.stringify({ ...filters, outletId }),
    ),
    queryFn: () => handleGetOutletAssignedMembers(outletId, filters),
    enabled: !!outletId,
  });
}
