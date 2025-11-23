import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IMarkShiftAsCompletedPayload } from '@/api/crm/dto/shifts-dto';
import { shiftsApi } from '@/api/crm/shifts-api';
import { shiftsKeys } from '@/shared/api/queries/shared-query-keys';
import { handleError } from '@/utils/handle-error';

function handleMarkShiftAsCompleted(payload: IMarkShiftAsCompletedPayload) {
  return shiftsApi.markShiftAsCompleted(payload);
}

export function useMarkShiftAsCompleted({
  onSuccess,
}: {
  onSuccess?: VoidFunction;
}) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: shiftsKeys.base,
      });
      toast.success('Shift is marked as completed');
      onSuccess?.();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleMarkShiftAsCompleted,
  });
}
