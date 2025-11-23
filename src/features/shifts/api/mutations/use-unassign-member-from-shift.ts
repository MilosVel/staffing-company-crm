import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IUnassignMemberFromShiftPayload } from '@/api/crm/dto/shifts-dto';
import { shiftsApi } from '@/api/crm/shifts-api';
import { shiftsKeys } from '@/shared/api/queries/shared-query-keys';
import { handleError } from '@/utils/handle-error';

function handleUnassignMemberFromShift(
  payload: IUnassignMemberFromShiftPayload,
) {
  return shiftsApi.unassignMemberFromShift(payload);
}

export function useUnassignMemberFromShift({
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
      toast.success('Member is unassigned from shift');
      onSuccess?.();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleUnassignMemberFromShift,
  });
}
