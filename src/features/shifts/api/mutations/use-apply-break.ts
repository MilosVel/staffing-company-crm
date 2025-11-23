import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IApplyBreakPayload } from '@/api/crm/dto/shifts-dto';
import { shiftsApi } from '@/api/crm/shifts-api';
import { shiftsKeys } from '@/shared/api/queries/shared-query-keys';
import { handleError } from '@/utils/handle-error';

function handleApplyBreak(payload: IApplyBreakPayload) {
  return shiftsApi.applyBreak(payload);
}

export function useApplyBreak() {
  const queryClient = useQueryClient();

  return useMutation({
    onError(error) {
      toast.error(handleError(error));
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: shiftsKeys.base,
      });
    },

    mutationFn: handleApplyBreak,
  });
}
