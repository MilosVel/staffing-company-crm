import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/crm/shifts-api';
import { shiftsKeys } from '@/shared/api/queries/shared-query-keys';
import type { GlobalFilters } from '@/types';

function getShiftsList(filters: GlobalFilters, outletId: number) {
  return shiftsApi.getShiftsList(filters, outletId);
}

export function useGetShiftsList({
  filters,
  outletId,
}: {
  filters: GlobalFilters;
  outletId: number;
}) {
  return useQuery({
    queryKey: shiftsKeys.shiftsList(JSON.stringify({ ...filters, outletId })),
    queryFn: () => getShiftsList(filters, outletId),
    placeholderData: keepPreviousData,
    enabled: !!outletId && !!filters.start_time,
  });
}
