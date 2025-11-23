import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IAssignMemberToShiftPayload } from '@/api/crm/dto/shifts-dto';
import { shiftsApi } from '@/api/crm/shifts-api';
import { shiftsKeys } from '@/shared/api/queries/shared-query-keys';
import { handleError } from '@/utils/handle-error';

function handleAssignMemberToShift(payload: IAssignMemberToShiftPayload) {
  return shiftsApi.assignMemberToShift(payload);
}

export function useAssignMemberToShift({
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
      toast.success('Member is assigned to the shift');
      onSuccess?.();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleAssignMemberToShift,
  });
}
