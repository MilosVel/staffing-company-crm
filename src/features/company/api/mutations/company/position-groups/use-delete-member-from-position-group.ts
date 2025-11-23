import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IManageMemberPositionGroupPayload } from '@/api/members/dto/members-dto';
import { membersApi } from '@/api/members/members-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

function handleDeleteMemberFromPositionGroup({
  member_id,
  outlet_id,
  position_id,
}: IManageMemberPositionGroupPayload) {
  return membersApi.deleteMemberFromPositionGroup({
    member_id,
    outlet_id,
    position_id,
  });
}

export function useDeleteMemberFromPositionGroup({
  onSuccess,
}: {
  onSuccess: VoidFunction;
}) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: outletKeys.outletMemberPositionGroupBase,
      });
      toast.success('Member deleted from group!');
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleDeleteMemberFromPositionGroup,
  });
}
