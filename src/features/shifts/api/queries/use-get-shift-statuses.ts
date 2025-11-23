import { useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/crm/shifts-api';
import { shiftsKeys } from '@/shared/api/queries/shared-query-keys';

function getShiftsStatuses() {
  return shiftsApi.getShiftStatuses();
}

export function useGetShiftsStatuses() {
  return useQuery({
    queryKey: shiftsKeys.statuses,
    queryFn: getShiftsStatuses,
  });
}
