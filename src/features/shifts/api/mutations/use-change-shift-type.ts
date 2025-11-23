import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IChangeShiftTypePayload } from '@/api/crm/dto/shifts-dto';
import { shiftsApi } from '@/api/crm/shifts-api';
import { shiftsKeys } from '@/shared/api/queries/shared-query-keys';
import { handleError } from '@/utils/handle-error';

function handleChangeShiftType(payload: IChangeShiftTypePayload) {
  return shiftsApi.changeShiftType(payload);
}

export function useChangeShiftType({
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
      toast.success('Shift type is changed');
      onSuccess?.();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleChangeShiftType,
  });
}
