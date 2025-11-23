import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { clientApi } from '@/api/crm/client-api';
import type { IRequestReviewPayload } from '@/api/crm/dto/client-dto';
import { notificationsQueryKeys } from '@/features/notifications/api/queries/notifications-query-keys';
import { handleError } from '@/utils/handle-error';

function handleRequestReview(data: IRequestReviewPayload) {
  return clientApi.requestReview(data);
}

export function useRequestReview() {
  const queryClient = useQueryClient();

  return useMutation({
    onError(error) {
      toast.error(handleError(error));
    },
    onSuccess() {
      toast.success('Request is resolved');

      queryClient.invalidateQueries({
        queryKey: notificationsQueryKeys.base,
      });
    },
    mutationFn: handleRequestReview,
  });
}
