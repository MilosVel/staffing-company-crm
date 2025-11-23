import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { ISetSpecialShiftPricePayload } from '@/api/crm/dto/shifts-dto';
import { shiftsApi } from '@/api/crm/shifts-api';
import { shiftsKeys } from '@/shared/api/queries/shared-query-keys';
import { handleError } from '@/utils/handle-error';

function handleSetSpecialShiftPrice(payload: ISetSpecialShiftPricePayload) {
  return shiftsApi.setShiftSpecialPrice(payload);
}

export function useSetSpecialShitPrice() {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: shiftsKeys.base,
      });
      toast.success('Special shift price is added');
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleSetSpecialShiftPrice,
  });
}
