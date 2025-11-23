import { useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/crm/shifts-api';
import { shiftsKeys } from '@/shared/api/queries/shared-query-keys';

function getShiftsSettings() {
  return shiftsApi.getShiftSettings();
}

export function useGetShiftsSettings() {
  return useQuery({
    queryKey: shiftsKeys.base,
    queryFn: getShiftsSettings,
  });
}
