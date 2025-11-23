import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { ICreatePositionPayload } from '@/api/members/dto/members-dto';
import { membersApi } from '@/api/members/members-api';
import { generalPositionKeys } from '@/shared/api/queries/shared-query-keys';
import { handleError } from '@/utils/handle-error';

function handleCretePosition(payload: ICreatePositionPayload) {
  return membersApi.createPosition(payload);
}

export function useCreatePosition({ onSuccess }: { onSuccess: VoidFunction }) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: generalPositionKeys.base,
      });
      toast.success('New position added');
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleCretePosition,
  });
}
