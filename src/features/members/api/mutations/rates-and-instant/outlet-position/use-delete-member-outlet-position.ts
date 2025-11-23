import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IDeleteMemberOutletPositionPayload } from '@/api/members/dto/members-dto';
import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';
import { handleError } from '@/utils/handle-error';

function handleDeleteMemberOutletPosition(
  deleteOutletPositionRatePayload: IDeleteMemberOutletPositionPayload,
) {
  return membersApi.deleteMemberOutletPosition(deleteOutletPositionRatePayload);
}

export function useDeleteMemberOutletPosition({
  onSuccess,
}: {
  onSuccess: VoidFunction;
}) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: membersKeys.base,
      });
      toast.success('Member position deleted!');
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleDeleteMemberOutletPosition,
  });
}
