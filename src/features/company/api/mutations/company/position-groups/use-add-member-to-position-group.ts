import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IManageMemberPositionGroupPayload } from '@/api/members/dto/members-dto';
import { membersApi } from '@/api/members/members-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

function handleAddMemberToPositionGroup({
  member_id,
  outlet_id,
  position_id,
}: IManageMemberPositionGroupPayload) {
  return membersApi.addMemberToPositionGroup({
    member_id,
    outlet_id,
    position_id,
  });
}

export function useAddMemberToPositionGroup({
  onSuccess,
}: {
  onSuccess: (memberId: number) => void;
}) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess({ member_id }) {
      queryClient.invalidateQueries({
        queryKey: outletKeys.outletMemberPositionGroupBase,
      });
      onSuccess(member_id);

      toast.success('Member added to group!');
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleAddMemberToPositionGroup,
  });
}
