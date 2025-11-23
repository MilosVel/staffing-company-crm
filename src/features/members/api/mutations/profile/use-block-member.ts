import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IBlockMemberPayload } from '@/api/members/dto/members-dto';
import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';
import { handleError } from '@/utils/handle-error';

function handleBlockMember(data: IBlockMemberPayload) {
  return membersApi.blockMember(data);
}

export function useBlockMember({ onSuccess }: { onSuccess: VoidFunction }) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess(blockedMember) {
      queryClient.invalidateQueries({
        queryKey: membersKeys.base,
      });
      toast.success(
        `${blockedMember.first_name} ${blockedMember.middle_name || ''} ${blockedMember.last_name} blocked!`,
      );

      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleBlockMember,
  });
}
