import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IVerifyMemberPayload } from '@/api/members/dto/members-dto';
import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';
import { handleError } from '@/utils/handle-error';

function handleVerifymember(payload: IVerifyMemberPayload) {
  return membersApi.verifyMember(payload);
}

export function useVerifyMember({ onSuccess }: { onSuccess: VoidFunction }) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess: () => {
      toast.success('Member has been verified!');
      queryClient.invalidateQueries({
        queryKey: membersKeys.base,
      });
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleVerifymember,
  });
}
