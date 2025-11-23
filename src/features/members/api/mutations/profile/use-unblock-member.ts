import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IUnblockMemberPayload } from '@/api/members/dto/members-dto';
import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';
import { handleError } from '@/utils/handle-error';

function handleUnblockMember(data: IUnblockMemberPayload) {
  return membersApi.unblockMember(data);
}

export function useUnblockMember({ onSuccess }: { onSuccess: VoidFunction }) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess(unBlockedMember) {
      queryClient.invalidateQueries({
        queryKey: membersKeys.base,
      });
      toast.success(
        `${unBlockedMember.first_name} ${unBlockedMember.middle_name || ''} ${unBlockedMember.last_name} is unblocked!`,
      );

      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleUnblockMember,
  });
}
