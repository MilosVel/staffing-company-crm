import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IUpdateMemberLocationPayload } from '@/api/members/dto/members-dto';
import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';
import { handleError } from '@/utils/handle-error';

function handleEditMemberLocation(payload: IUpdateMemberLocationPayload) {
  return membersApi.editMemberLocation(payload);
}

export function useEditMemberLocation({
  onSuccess,
}: {
  onSuccess: VoidFunction;
}) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess: () => {
      toast.success('Member location updated');
      queryClient.invalidateQueries({
        queryKey: membersKeys.base,
      });
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleEditMemberLocation,
  });
}
