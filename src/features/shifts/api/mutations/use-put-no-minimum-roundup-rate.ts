import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IUpdateShiftRateChargeAndRoundupPayload } from '@/api/crm/dto/shifts-dto';
import { shiftsApi } from '@/api/crm/shifts-api';
import { shiftsKeys } from '@/shared/api/queries/shared-query-keys';
import { handleError } from '@/utils/handle-error';

function handlePutNoMinimumRoundupRate(data: {
  shiftId: number;
  payload: IUpdateShiftRateChargeAndRoundupPayload;
}) {
  return shiftsApi.putNoMinimumRoundupRate(data.shiftId, data.payload);
}

export function usePutNoMinimumRoundupRate() {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: shiftsKeys.base,
      });
      toast.success('No minimum roundup rate is updated');
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handlePutNoMinimumRoundupRate,
  });
}
