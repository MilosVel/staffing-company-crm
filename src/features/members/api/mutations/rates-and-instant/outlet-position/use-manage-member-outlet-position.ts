import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { ICreteAndUpdateOutletPositionPayload } from '@/api/members/dto/members-dto';
import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';
import { handleError } from '@/utils/handle-error';

function handleManageMemberOutletPosition(
  payload: ICreteAndUpdateOutletPositionPayload,
) {
  return membersApi.manageMemberOutletPosition(payload);
}

export function useManageMemberOutletPosition({
  onSuccess,
}: {
  onSuccess: VoidFunction;
}) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: membersKeys.base,
      });
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleManageMemberOutletPosition,
  });
}
