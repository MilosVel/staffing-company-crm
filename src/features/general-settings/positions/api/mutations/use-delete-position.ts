import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { membersApi } from '@/api/members/members-api';
import { generalPositionKeys } from '@/shared/api/queries/shared-query-keys';
import { handleError } from '@/utils/handle-error';

type DeletePositionPayload = {
  positionId: number;
};

function handleDeletePosition(payload: DeletePositionPayload) {
  return membersApi.deletePosition(payload);
}

export function useDeletePosition({ onSuccess }: { onSuccess: VoidFunction }) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: generalPositionKeys.base,
      });
      toast.success('Position deleted successfully');
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleDeletePosition,
  });
}
