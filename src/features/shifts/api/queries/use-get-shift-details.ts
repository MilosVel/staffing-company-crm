import { useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/crm/shifts-api';
import { shiftsKeys } from '@/shared/api/queries/shared-query-keys';

function getShiftDetails(shiftId: string) {
  return shiftsApi.getShiftDetails(+shiftId);
}

export function useGetShiftDetails({ shiftId }: { shiftId: string }) {
  return useQuery({
    queryKey: shiftsKeys.shiftDetails(shiftId),
    queryFn: () => getShiftDetails(shiftId),
    enabled: !!shiftId,
  });
}
