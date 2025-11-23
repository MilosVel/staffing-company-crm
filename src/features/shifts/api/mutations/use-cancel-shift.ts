import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { ICancelOrDeleteShiftPayload } from '@/api/crm/dto/shifts-dto';
import { shiftsApi } from '@/api/crm/shifts-api';
import { shiftsKeys } from '@/shared/api/queries/shared-query-keys';
import { handleError } from '@/utils/handle-error';

function handleCancelShift(payload: ICancelOrDeleteShiftPayload) {
  return shiftsApi.cancelShift(payload);
}

export function useCancelShift({ onSuccess }: { onSuccess?: VoidFunction }) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: shiftsKeys.base,
      });
      toast.success('Shift is cancelled');
      onSuccess?.();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleCancelShift,
  });
}
