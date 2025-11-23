import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IManageInstantPaymentPayload } from '@/api/members/dto/members-dto';
import { membersApi } from '@/api/members/members-api';
import { membersKeys } from '@/features/members/api/queries/members-keys';
import { handleError } from '@/utils/handle-error';

function handleManageInstantPayment(payload: IManageInstantPaymentPayload) {
  return membersApi.manageInstantPayment(payload);
}

export function useManageInstantPayment() {
  const queryClient = useQueryClient();
  return useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: membersKeys.base,
      });

      toast.success(`Instant payment updated`);
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleManageInstantPayment,
  });
}
