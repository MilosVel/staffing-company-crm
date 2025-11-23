import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IManageOutletPositionPayload } from '@/api/crm/dto/outlet-dto';
import { outletApi } from '@/api/crm/outlet-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import { handleError } from '@/utils/handle-error';

function handleManageOutletPosition({
  outletId,
  payload,
}: {
  outletId: number;
  payload: IManageOutletPositionPayload;
}) {
  return outletApi.manageOutletPosition({ payload, outletId });
}

export function useManageOutletPosition({
  onSuccess,
}: {
  onSuccess: VoidFunction;
}) {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: outletKeys.base,
      });
      queryClient.refetchQueries({
        queryKey: outletKeys.outletMemberPositionGroupBase,
      });
      toast.success('Position updated!');
      onSuccess();
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleManageOutletPosition,
  });
}
