import { useQuery } from '@tanstack/react-query';

import type { IGetAvailableMembersForShiftPayload } from '@/api/crm/dto/shifts-dto';
import { shiftsApi } from '@/api/crm/shifts-api';
import { shiftsKeys } from '@/shared/api/queries/shared-query-keys';

function getAvailableMembersForShift(
  payload: IGetAvailableMembersForShiftPayload,
) {
  return shiftsApi.getAvailableMembersForShift(payload);
}

export function useGetAvailableMembersForShift(
  payload: IGetAvailableMembersForShiftPayload,
) {
  return useQuery({
    queryKey: [...shiftsKeys.base, 'availableMembers', JSON.stringify(payload)],
    queryFn: () => getAvailableMembersForShift(payload),
    enabled: !!payload.shift_id,
  });
}
