import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';
import { handleError } from '@/utils/handle-error';

function handleDeleteMemberPosition({
  memberId,
  positionId,
}: {
  memberId: number;
  positionId: number;
}) {
  return membersApi.deleteMemberPosition({ memberId, positionId });
}

export function useDeleteMemberPosition({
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

      toast.success('Position is deleted');
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleDeleteMemberPosition,
  });
}
