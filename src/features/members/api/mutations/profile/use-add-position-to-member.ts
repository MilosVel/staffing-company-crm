import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IAddPositionToMemberPayload } from '@/api/members/dto/members-dto';
import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';
import { handleError } from '@/utils/handle-error';

function handleAddPositionToMember({
  memberId,
  payload,
}: {
  memberId: number;
  payload: IAddPositionToMemberPayload;
}) {
  return membersApi.addPositionToMember({ memberId, payload });
}

export function useAddPositionToMember() {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: membersKeys.base,
      });
      toast.success('Position is added');
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleAddPositionToMember,
  });
}
